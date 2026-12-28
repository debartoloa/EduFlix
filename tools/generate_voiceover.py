#!/usr/bin/env python3
"""
Multi-engine expressive voiceover generator for EduFlix lessons.

Supported engines:
  - gemini : Google AI Studio Gemini TTS API (best teacher tone & style control; requires GEMINI_API_KEY)
  - kokoro : Local CPU Kokoro-82M ONNX (100% offline, free, Apache 2.0)
  - edge   : Microsoft edge-tts neural voices (fallback)

All engines pass through an optional FFmpeg broadcast vocal mastering chain
(high-pass 80 Hz, warmth EQ, presence EQ, gentle compression, -16 LUFS loudnorm).

Usage:
  python tools/generate_voiceover.py --lesson struttura-atomo
  python tools/generate_voiceover.py --lesson eruzione-pompei --engine gemini --persona documentario
  python tools/generate_voiceover.py --lesson discorso-diretto-indiretto --engine kokoro --voices william,isabella --force
"""
import argparse
import asyncio
import base64
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests

ROOT_DIR = Path(__file__).resolve().parent.parent
MODELS_DIR = Path(__file__).resolve().parent / ".models" / "kokoro"

KOKORO_MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx"
KOKORO_VOICES_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"

MASTERING_FILTER = (
    "highpass=f=80,"
    "equalizer=f=180:t=q:w=1.1:g=2.2,"
    "equalizer=f=3200:t=q:w=1.4:g=1.8,"
    "acompressor=threshold=-20dB:ratio=2.8:attack=15:release=140:makeup=2,"
    "loudnorm=I=-16:TP=-1.5:LRA=9"
)

# Age-group teaching personas (auto-selected from catalog.json ageGroup)
TEACHER_PERSONAS: Dict[str, Dict[str, str]] = {
    "primaria": {
        "it": (
            "Parla in italiano standard perfetto come un maestro o una maestra della scuola primaria: "
            "tono caldo, sorridente, espressivo, scandito con chiarezza e brevi pause didattiche per coinvolgere i bambini."
        ),
        "en": (
            "Speak in clear, warm English like an enthusiastic primary school teacher: "
            "friendly, smiling, expressive pacing with gentle didactic pauses to engage young students."
        ),
    },
    "medie": {
        "it": (
            "Parla in italiano standard perfetto come un professore delle scuole medie appassionato e chiaro: "
            "tono curioso, scorrevole ma ordinato, con enfasi naturale sulle parole chiave e brevi pause didattiche."
        ),
        "en": (
            "Speak in clear English like an engaging middle school science teacher: "
            "curious, lively yet structured tone with natural emphasis on key terms and brief teaching pauses."
        ),
    },
    "superiori": {
        "it": (
            "Parla in italiano standard perfetto come un autorevole docente e divulgatore scientifico-culturale (stile documentario): "
            "voce calda, dizione impeccabile, ritmo equilibrato, enfasi chiara sui concetti chiave, nessuna monotonia."
        ),
        "en": (
            "Speak in clear English like an authoritative high school professor and science communicator: "
            "warm voice, crisp diction, balanced pacing, natural emphasis on key concepts, never monotonous."
        ),
    },
    "documentario": {
        "it": (
            "Parla in italiano standard perfetto come un narratore di documentari storici e scientifici: "
            "voce profonda, autorevole, coinvolgente e cinematografica, con pause drammatiche naturali."
        ),
        "en": (
            "Speak in clear English like a cinematic history and science documentary narrator: "
            "deep, authoritative, captivating voice with natural dramatic pauses."
        ),
    },
}

AGE_GROUP_TO_PERSONA = {
    "6-10": "primaria",
    "11-13": "medie",
    "14-18": "superiori",
}

# Engine voice maps preserving existing EduFlix directory slots (lessons/audio/<slug>/<lang>/<voice_key>/cue-XX.mp3)
GEMINI_VOICES: List[Tuple[str, str, str, str]] = [
    ("it", "william", "Sadaltager", "Docente Divulgatore (Gemini Sadaltager)"),
    ("it", "giuseppe", "Charon", "Professore Caldo (Gemini Charon)"),
    ("it", "isabella", "Sulafat", "Docente Accogliente (Gemini Sulafat)"),
    ("it", "brian", "Kore", "Docente Chiara (Gemini Kore)"),
    ("en", "andrew", "Sadaltager", "Teacher EN (Gemini Sadaltager)"),
]

KOKORO_VOICES: List[Tuple[str, str, str, str]] = [
    ("it", "william", "im_nicola", "Nicola IT (Kokoro Locale)"),
    ("it", "isabella", "if_sara", "Sara IT (Kokoro Locale)"),
    ("en", "andrew", "am_michael", "Michael EN (Kokoro Locale)"),
]

EDGE_VOICES: List[Tuple[str, str, str, str]] = [
    ("it", "william", "en-AU-WilliamMultilingualNeural", "William (Edge Multi)"),
    ("it", "giuseppe", "it-IT-GiuseppeMultilingualNeural", "Giuseppe (Edge IT)"),
    ("it", "isabella", "it-IT-IsabellaNeural", "Isabella (Edge IT)"),
    ("it", "brian", "en-US-BrianMultilingualNeural", "Brian (Edge Multi)"),
    ("en", "andrew", "en-US-AndrewNeural", "Andrew (Edge EN)"),
]

_KOKORO_INSTANCE = None


def load_env_file(root: Path = ROOT_DIR) -> None:
    """Load GEMINI_API_KEY / GOOGLE_API_KEY from .env.local or .env without extra dependencies."""
    for filename in (".env.local", ".env"):
        env_path = root / filename
        if not env_path.exists():
            continue
        try:
            for raw_line in env_path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                key = key.strip()
                value = value.strip().strip('"').strip("'")
                if key in ("GEMINI_API_KEY", "GOOGLE_API_KEY") and value and not os.environ.get(key):
                    os.environ[key] = value
        except Exception as err:
            print(f"[WARN] Could not parse {env_path.name}: {err}")


def get_gemini_api_key(override: Optional[str] = None) -> str:
    if override and override.strip():
        return override.strip()
    load_env_file(ROOT_DIR)
    return (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "").strip()


def resolve_persona(lesson_slug: str, requested_persona: str = "auto") -> str:
    if requested_persona and requested_persona != "auto":
        return requested_persona
    catalog_path = ROOT_DIR / "catalog.json"
    if catalog_path.exists():
        try:
            catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
            for item in catalog.get("lessons", []):
                if item.get("id") == lesson_slug:
                    age = item.get("ageGroup", "14-18")
                    return AGE_GROUP_TO_PERSONA.get(age, "superiori")
        except Exception:
            pass
    return "superiori"


def extract_subtitles_from_js(js_path: Path):
    """Extract manifest.subtitles using node so JS syntax is parsed reliably."""
    url = f"file://{js_path.resolve().as_posix()}"
    code = (
        f"import('{url}').then(m => console.log(JSON.stringify("
        f"{{ id: m.manifest.id, durationSec: m.manifest.durationSec, subtitles: m.manifest.subtitles }})))"
    )
    out = subprocess.check_output(["node", "-e", code], text=True, encoding="utf-8")
    return json.loads(out)


def check_ffmpeg() -> str:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("FFmpeg non trovato nel PATH. Installalo per la conversione/mastering MP3.")
    return ffmpeg


def master_audio_to_mp3(
    in_path: Path,
    out_mp3: Path,
    master: bool = True,
    raw_pcm_rate: Optional[int] = None,
) -> Path:
    """Convert any audio input (or raw s16le PCM from Gemini) to normalized 128 kbps MP3 atomically."""
    ffmpeg = check_ffmpeg()
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_mp3 = out_mp3.with_suffix(".tmp.mp3")

    cmd = [ffmpeg, "-y", "-hide_banner", "-loglevel", "error"]
    if raw_pcm_rate:
        cmd.extend(["-f", "s16le", "-ar", str(raw_pcm_rate), "-ac", "1"])
    cmd.extend(["-i", str(in_path)])
    if master:
        cmd.extend(["-af", MASTERING_FILTER])
    cmd.extend(["-c:a", "libmp3lame", "-b:a", "128k", "-ar", "44100", str(tmp_mp3)])

    try:
        subprocess.run(cmd, check=True, capture_output=True, text=True)
        if not tmp_mp3.exists() or tmp_mp3.stat().st_size <= 1000:
            raise RuntimeError(f"FFmpeg ha prodotto un MP3 vuoto per {out_mp3.name}")
        tmp_mp3.replace(out_mp3)
        return out_mp3
    except subprocess.CalledProcessError as err:
        tmp_mp3.unlink(missing_ok=True)
        raise RuntimeError(f"Errore FFmpeg per {out_mp3.name}: {err.stderr or err.stdout}") from err
    except Exception:
        tmp_mp3.unlink(missing_ok=True)
        raise


def ensure_kokoro_models() -> Tuple[Path, Path]:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    model_path = MODELS_DIR / "kokoro-v1.0.onnx"
    voices_path = MODELS_DIR / "voices-v1.0.bin"

    for url, target in ((KOKORO_MODEL_URL, model_path), (KOKORO_VOICES_URL, voices_path)):
        if target.exists() and target.stat().st_size > 1_000_000:
            continue
        print(f"[Kokoro] Downloading {target.name} -> {target} ...")
        tmp_path = target.with_suffix(target.suffix + ".part")
        with requests.get(url, stream=True, timeout=120) as resp:
            resp.raise_for_status()
            total = int(resp.headers.get("content-length", 0))
            downloaded = 0
            last_pct = -1
            with tmp_path.open("wb") as fh:
                for chunk in resp.iter_content(chunk_size=1024 * 256):
                    if not chunk:
                        continue
                    fh.write(chunk)
                    downloaded += len(chunk)
                    if total > 0:
                        pct = int(downloaded * 100 / total)
                        if pct >= last_pct + 10 or pct == 100:
                            last_pct = pct
                            print(f"  {target.name}: {pct}% ({downloaded / (1024 * 1024):.1f} MB)")
        tmp_path.replace(target)
    return model_path, voices_path


def get_kokoro_engine():
    global _KOKORO_INSTANCE
    if _KOKORO_INSTANCE is not None:
        return _KOKORO_INSTANCE
    from kokoro_onnx import Kokoro

    model_path, voices_path = ensure_kokoro_models()
    _KOKORO_INSTANCE = Kokoro(str(model_path), str(voices_path))
    return _KOKORO_INSTANCE


def synth_gemini_one(
    text: str,
    voice_name: str,
    out_mp3: Path,
    api_key: str,
    style_instruction: str,
    lang: str = "it",
    model: str = "gemini-2.5-flash-preview-tts",
    master: bool = True,
    retries: int = 5,
    delay_sec: float = 1.2,
) -> Path:
    if not api_key:
        raise RuntimeError(
            "GEMINI_API_KEY mancante. Imposta la variabile d'ambiente GEMINI_API_KEY "
            "oppure crea un file .env.local nella root con:\n  GEMINI_API_KEY=la_tua_chiave"
        )

    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    if lang == "en":
        prompt_text = f"{style_instruction}\n\nRead the following text verbatim without adding comments:\n{text}"
    else:
        prompt_text = f"{style_instruction}\n\nLeggi esattamente il testo seguente senza aggiungere commenti:\n{text}"

    payload = {
        "contents": [{"parts": [{"text": prompt_text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice_name,
                    }
                }
            },
        },
    }
    headers = {
        "x-goog-api-key": api_key,
        "Content-Type": "application/json",
    }

    last_err = None
    for attempt in range(1, retries + 1):
        try:
            resp = requests.post(endpoint, headers=headers, json=payload, timeout=90)
            if resp.status_code in (429, 500, 502, 503, 504):
                wait_s = min(30.0, (2 ** attempt) * 1.5)
                print(f"    [Gemini HTTP {resp.status_code}] retry {attempt}/{retries} in {wait_s:.1f}s...")
                time.sleep(wait_s)
                last_err = RuntimeError(f"HTTP {resp.status_code}: {resp.text[:240]}")
                continue
            if not resp.ok:
                raise RuntimeError(f"Gemini API HTTP {resp.status_code}: {resp.text[:400]}")

            data = resp.json()
            inline_data = None
            for cand in data.get("candidates", []):
                for part in cand.get("content", {}).get("parts", []):
                    if "inlineData" in part and part["inlineData"].get("data"):
                        inline_data = part["inlineData"]
                        break
                if inline_data:
                    break
            if not inline_data:
                raise RuntimeError(f"Risposta Gemini senza audio inlineData: {json.dumps(data)[:300]}")

            mime = inline_data.get("mimeType", "audio/L16;rate=24000")
            rate_match = re.search(r"rate=(\d+)", mime)
            sample_rate = int(rate_match.group(1)) if rate_match else 24000
            raw_bytes = base64.b64decode(inline_data["data"])

            with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as tf:
                tmp_pcm = Path(tf.name)
                tf.write(raw_bytes)
            try:
                master_audio_to_mp3(tmp_pcm, out_mp3, master=master, raw_pcm_rate=sample_rate)
            finally:
                tmp_pcm.unlink(missing_ok=True)

            if delay_sec > 0:
                time.sleep(delay_sec)
            return out_mp3
        except Exception as err:
            last_err = err
            if attempt < retries:
                time.sleep(1.5 * attempt)
    raise last_err


def synth_kokoro_one(
    text: str,
    voice_name: str,
    out_mp3: Path,
    lang: str = "it",
    speed: float = 0.98,
    master: bool = True,
) -> Path:
    import soundfile as sf

    kokoro = get_kokoro_engine()
    kokoro_lang = "en-us" if lang == "en" else lang
    samples, sample_rate = kokoro.create(text, voice=voice_name, speed=speed, lang=kokoro_lang)

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = Path(tf.name)
    try:
        sf.write(str(tmp_wav), samples, sample_rate)
        master_audio_to_mp3(tmp_wav, out_mp3, master=master)
    finally:
        tmp_wav.unlink(missing_ok=True)
    return out_mp3


async def synth_edge_one(
    text: str,
    voice_name: str,
    out_mp3: Path,
    rate: str = "+4%",
    master: bool = True,
    retries: int = 5,
) -> Path:
    import edge_tts

    last_err = None
    for attempt in range(1, retries + 1):
        with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
            tmp_raw = Path(tf.name)
        try:
            communicate = edge_tts.Communicate(text=text, voice=voice_name, rate=rate)
            await asyncio.wait_for(communicate.save(str(tmp_raw)), timeout=30)
            if not tmp_raw.exists() or tmp_raw.stat().st_size <= 1000:
                raise RuntimeError(f"Empty audio generated for {out_mp3.name}")
            if master:
                master_audio_to_mp3(tmp_raw, out_mp3, master=True)
            else:
                out_mp3.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(tmp_raw, out_mp3)
            return out_mp3
        except Exception as err:
            last_err = err
            await asyncio.sleep(1.2 * attempt)
        finally:
            tmp_raw.unlink(missing_ok=True)
    raise last_err


def resolve_engine(requested: str, api_key: str) -> str:
    if requested != "auto":
        return requested
    if api_key:
        return "gemini"
    try:
        import kokoro_onnx  # noqa: F401
        return "kokoro"
    except ImportError:
        return "edge"


def get_voices_for_engine(engine: str) -> List[Tuple[str, str, str, str]]:
    if engine == "gemini":
        return GEMINI_VOICES
    if engine == "kokoro":
        return KOKORO_VOICES
    return EDGE_VOICES


async def generate_for_lesson(
    lesson_slug: str,
    engine: str = "auto",
    voices_filter: Optional[List[str]] = None,
    persona: str = "auto",
    custom_style: Optional[str] = None,
    gemini_model: str = "gemini-2.5-flash-preview-tts",
    gemini_key: Optional[str] = None,
    speed: float = 0.98,
    rate: str = "+4%",
    delay_sec: float = 1.2,
    force: bool = False,
    master: bool = True,
) -> None:
    js_path = ROOT_DIR / "lessons" / f"{lesson_slug}.js"
    if not js_path.exists():
        raise FileNotFoundError(f"Lesson not found: {js_path}")

    api_key = get_gemini_api_key(gemini_key)
    selected_engine = resolve_engine(engine, api_key)
    resolved_persona = resolve_persona(lesson_slug, persona)

    if selected_engine == "gemini" and not api_key:
        raise RuntimeError(
            "Hai selezionato --engine gemini ma GEMINI_API_KEY non è configurata.\n"
            "Aggiungi GEMINI_API_KEY=... in .env.local oppure passala con --gemini-key."
        )

    data = extract_subtitles_from_js(js_path)
    subtitles = data["subtitles"]
    audio_root = ROOT_DIR / "lessons" / "audio" / lesson_slug

    voice_list = get_voices_for_engine(selected_engine)
    if voices_filter:
        allowed = {v.strip().lower() for v in voices_filter if v.strip()}
        voice_list = [v for v in voice_list if v[1].lower() in allowed]
        if not voice_list:
            raise ValueError(f"Nessuna voce trovata per filtro: {voices_filter} (engine={selected_engine})")

    print(
        f"Generating voiceovers for '{lesson_slug}' ({len(subtitles)} cues) "
        f"| engine={selected_engine} | persona={resolved_persona} | master={'ON' if master else 'OFF'}"
    )

    for lang, voice_key, provider_voice, label in voice_list:
        out_dir = audio_root / lang / voice_key
        out_dir.mkdir(parents=True, exist_ok=True)
        total_bytes = 0
        style_text = custom_style or TEACHER_PERSONAS.get(resolved_persona, TEACHER_PERSONAS["superiori"]).get(
            lang, TEACHER_PERSONAS["superiori"]["it"]
        )

        for idx, cue in enumerate(subtitles):
            text = (cue.get(lang) or cue.get("it") or "").strip()
            if not text:
                continue
            out_file = out_dir / f"cue-{idx:02d}.mp3"
            if not force and out_file.exists() and out_file.stat().st_size > 1000:
                total_bytes += out_file.stat().st_size
                continue

            if selected_engine == "gemini":
                synth_gemini_one(
                    text=text,
                    voice_name=provider_voice,
                    out_mp3=out_file,
                    api_key=api_key,
                    style_instruction=style_text,
                    lang=lang,
                    model=gemini_model,
                    master=master,
                    delay_sec=delay_sec,
                )
            elif selected_engine == "kokoro":
                synth_kokoro_one(
                    text=text,
                    voice_name=provider_voice,
                    out_mp3=out_file,
                    lang=lang,
                    speed=speed,
                    master=master,
                )
            else:
                await synth_edge_one(
                    text=text,
                    voice_name=provider_voice,
                    out_mp3=out_file,
                    rate=rate,
                    master=master,
                )

            total_bytes += out_file.stat().st_size

        print(f"  [OK] {label}: {len(subtitles)} files, {total_bytes / 1024:.1f} KB -> {out_dir.relative_to(ROOT_DIR)}")


def main():
    parser = argparse.ArgumentParser(description="Multi-engine expressive voiceover generator for EduFlix")
    parser.add_argument("--lesson", default="struttura-atomo", help="Lesson slug in lessons/<slug>.js")
    parser.add_argument(
        "--engine",
        choices=("auto", "gemini", "kokoro", "edge"),
        default="auto",
        help="TTS engine (auto prefers gemini if GEMINI_API_KEY is set, else kokoro, else edge)",
    )
    parser.add_argument("--voices", default="", help="Comma-separated voice keys (e.g. william,isabella)")
    parser.add_argument(
        "--persona",
        choices=("auto", "primaria", "medie", "superiori", "documentario"),
        default="auto",
        help="Teaching persona style for Gemini TTS (auto detects from catalog.json ageGroup)",
    )
    parser.add_argument("--style", default="", help="Custom style direction prompt for Gemini TTS")
    parser.add_argument("--gemini-model", default="gemini-2.5-flash-preview-tts", help="Gemini TTS model name")
    parser.add_argument("--gemini-key", default="", help="Optional GEMINI_API_KEY override")
    parser.add_argument("--speed", type=float, default=0.98, help="Kokoro speech speed (default: 0.98)")
    parser.add_argument("--rate", default="+4%", help="Edge-TTS rate adjustment (default: +4%%)")
    parser.add_argument("--delay", type=float, default=1.2, help="Delay seconds between Gemini API calls")
    parser.add_argument("--force", action="store_true", help="Overwrite existing MP3 files")
    parser.add_argument("--no-master", action="store_true", help="Disable FFmpeg broadcast vocal mastering")
    args = parser.parse_args()

    voices_filter = [v.strip() for v in args.voices.split(",") if v.strip()] if args.voices else None
    asyncio.run(
        generate_for_lesson(
            lesson_slug=args.lesson,
            engine=args.engine,
            voices_filter=voices_filter,
            persona=args.persona,
            custom_style=args.style.strip() or None,
            gemini_model=args.gemini_model,
            gemini_key=args.gemini_key.strip() or None,
            speed=args.speed,
            rate=args.rate,
            delay_sec=args.delay,
            force=args.force,
            master=not args.no_master,
        )
    )


if __name__ == "__main__":
    main()
