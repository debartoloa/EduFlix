#!/usr/bin/env python3
"""
Side-by-side voice audition generator for EduFlix.
Generates comparison MP3 clips (Kokoro local, Edge + FFmpeg mastering, and Gemini TTS if GEMINI_API_KEY is set)
plus a self-contained HTML comparison page in tools/audition_output/index.html.

Usage:
  python tools/voice_audition.py --lesson eruzione-pompei --cue 0
  python tools/voice_audition.py --text "Buongiorno ragazzi, oggi scopriamo come nasce un vulcano." --persona documentario
"""
import argparse
import asyncio
import html
import json
import subprocess
from pathlib import Path
from typing import Dict, List

from generate_voiceover import (
    ROOT_DIR,
    TEACHER_PERSONAS,
    extract_subtitles_from_js,
    get_gemini_api_key,
    resolve_persona,
    synth_edge_one,
    synth_gemini_one,
    synth_kokoro_one,
)

AUDITION_ROOT = Path(__file__).resolve().parent / "audition_output"


def probe_duration(mp3_path: Path) -> float:
    try:
        out = subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(mp3_path),
            ],
            text=True,
            encoding="utf-8",
        ).strip()
        return float(out)
    except Exception:
        return 0.0


def build_html_report(out_dir: Path, spoken_text: str, lesson_label: str, persona: str, clips: List[Dict], gemini_missing: bool) -> Path:
    cards_html = []
    for clip in clips:
        rel_src = f"{out_dir.name}/{clip['filename']}"
        badge_cls = clip["engine"].lower()
        cards_html.append(
            f"""
            <article class="card">
              <div class="card-head">
                <div>
                  <h3>{html.escape(clip['title'])}</h3>
                  <p class="desc">{html.escape(clip['desc'])}</p>
                </div>
                <span class="badge {badge_cls}">{html.escape(clip['engine'])}</span>
              </div>
              <audio controls preload="metadata" src="{html.escape(rel_src)}"></audio>
              <div class="meta">
                <span>Durata: {clip['duration']:.2f}s</span>
                <span>Dimensione: {clip['size_kb']:.1f} KB</span>
                <span>File: <code>{html.escape(clip['filename'])}</code></span>
              </div>
            </article>
            """
        )

    gemini_note = ""
    if gemini_missing:
        gemini_note = """
        <div class="notice">
          <strong>Vuoi confrontare anche Gemini TTS (voce da docente con regia)?</strong><br>
          Crea un file <code>.env.local</code> nella root di EduFlix con:<br>
          <code>GEMINI_API_KEY=la_tua_chiave_google_ai_studio</code><br>
          poi rilancia: <code>python tools/voice_audition.py --lesson eruzione-pompei --cue 0</code>
        </div>
        """

    page = f"""<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EduFlix — Confronto Voci Docente</title>
  <style>
    :root {{ color-scheme: dark; }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0; padding: 32px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0E0E10; color: #FFFFFF;
    }}
    main {{ max-width: 920px; margin: 0 auto; }}
    h1 {{ margin: 0 0 8px; font-size: 1.7rem; }}
    .sub {{ color: #A1A1AA; margin: 0 0 18px; font-size: 0.95rem; }}
    blockquote {{
      margin: 0 0 24px; padding: 14px 18px;
      background: #1A1A1D; border-left: 4px solid #E50914; border-radius: 10px;
      color: #F4F4F5; font-size: 1.02rem; line-height: 1.5;
    }}
    .notice {{
      margin: 0 0 22px; padding: 14px 18px;
      background: rgba(245, 158, 11, 0.14); border: 1px solid rgba(245, 158, 11, 0.45);
      border-radius: 12px; color: #FDE68A; line-height: 1.6; font-size: 0.92rem;
    }}
    code {{ background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 6px; font-size: 0.86em; }}
    .grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }}
    .card {{
      background: #1A1A1D; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 12px;
    }}
    .card-head {{ display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }}
    h3 {{ margin: 0 0 4px; font-size: 1rem; }}
    .desc {{ margin: 0; font-size: 0.82rem; color: #A1A1AA; }}
    audio {{ width: 100%; height: 40px; }}
    .meta {{ display: flex; flex-wrap: wrap; gap: 10px; font-size: 0.78rem; color: #9CA3AF; }}
    .badge {{
      padding: 3px 9px; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.04em; white-space: nowrap;
    }}
    .badge.gemini {{ background: rgba(16,185,129,0.2); color: #6EE7B7; border: 1px solid rgba(16,185,129,0.5); }}
    .badge.kokoro {{ background: rgba(56,189,248,0.2); color: #7DD3FC; border: 1px solid rgba(56,189,248,0.5); }}
    .badge.edge {{ background: rgba(255,255,255,0.1); color: #D4D4D8; border: 1px solid rgba(255,255,255,0.2); }}
  </style>
</head>
<body>
  <main>
    <h1>EduFlix — Confronto Voci Docente</h1>
    <p class="sub">Origine: <strong>{html.escape(lesson_label)}</strong> &bull; Persona: <strong>{html.escape(persona)}</strong></p>
    <blockquote>“{html.escape(spoken_text)}”</blockquote>
    {gemini_note}
    <section class="grid">
      {''.join(cards_html)}
    </section>
  </main>
</body>
</html>
"""
    report_path = AUDITION_ROOT / "index.html"
    report_path.write_text(page, encoding="utf-8")
    return report_path


async def run_audition(lesson_slug: str, cue_idx: int, custom_text: str, persona_arg: str, gemini_model: str):
    if custom_text.strip():
        text = custom_text.strip()
        folder_name = "custom-audition"
        lesson_label = "Testo personalizzato"
    else:
        js_path = ROOT_DIR / "lessons" / f"{lesson_slug}.js"
        data = extract_subtitles_from_js(js_path)
        subs = data["subtitles"]
        cue_idx = max(0, min(cue_idx, len(subs) - 1))
        text = subs[cue_idx]["it"].strip()
        folder_name = f"{lesson_slug}-cue-{cue_idx:02d}"
        lesson_label = f"{lesson_slug} (cue {cue_idx})"

    persona = resolve_persona(lesson_slug, persona_arg)
    style_text = TEACHER_PERSONAS.get(persona, TEACHER_PERSONAS["superiori"])["it"]
    out_dir = AUDITION_ROOT / folder_name
    out_dir.mkdir(parents=True, exist_ok=True)

    print(f"Audition text ({lesson_label}, persona={persona}):\n  \"{text}\"\n")
    clips: List[Dict] = []

    def record(title: str, engine: str, desc: str, path: Path):
        clips.append(
            {
                "title": title,
                "engine": engine,
                "desc": desc,
                "filename": path.name,
                "duration": probe_duration(path),
                "size_kb": path.stat().st_size / 1024,
            }
        )
        print(f"  [OK] {title} -> {path.name} ({path.stat().st_size / 1024:.1f} KB)")

    # 1. Kokoro Local ONNX (with & without FFmpeg broadcast mastering)
    kokoro_jobs = [
        ("Kokoro Nicola (Mastered)", "im_nicola", "kokoro-nicola-master.mp3", True, "Voce maschile locale + EQ/compressore/-16 LUFS"),
        ("Kokoro Nicola (Raw)", "im_nicola", "kokoro-nicola-raw.mp3", False, "Voce maschile locale senza mastering (confronto)"),
        ("Kokoro Sara (Mastered)", "if_sara", "kokoro-sara-master.mp3", True, "Voce femminile locale + EQ/compressore/-16 LUFS"),
    ]
    for title, voice_name, fname, do_master, desc in kokoro_jobs:
        out_path = out_dir / fname
        synth_kokoro_one(text, voice_name, out_path, lang="it", speed=0.98, master=do_master)
        record(title, "Kokoro", desc, out_path)

    # 2. Edge-TTS + FFmpeg mastering
    edge_jobs = [
        ("Edge William (Mastered)", "en-AU-WilliamMultilingualNeural", "edge-william-master.mp3", "Attuale default William + mastering broadcast"),
        ("Edge Giuseppe (Mastered)", "it-IT-GiuseppeMultilingualNeural", "edge-giuseppe-master.mp3", "Edge nativo IT Giuseppe + mastering broadcast"),
    ]
    for title, voice_name, fname, desc in edge_jobs:
        out_path = out_dir / fname
        await synth_edge_one(text, voice_name, out_path, rate="+4%", master=True)
        record(title, "Edge", desc, out_path)

    # 3. Gemini TTS API (optional if GEMINI_API_KEY is configured)
    api_key = get_gemini_api_key()
    gemini_missing = not bool(api_key)
    if api_key:
        gemini_jobs = [
            ("Gemini Sadaltager (Docente)", "Sadaltager", "gemini-sadaltager-docente.mp3", "Profilo Knowledgeable / divulgatore con prompt docente"),
            ("Gemini Charon (Professore)", "Charon", "gemini-charon-docente.mp3", "Profilo Informative / voce profonda da documentario"),
            ("Gemini Sulafat (Accogliente)", "Sulafat", "gemini-sulafat-docente.mp3", "Profilo Warm / voce femminile calda e didattica"),
        ]
        for title, voice_name, fname, desc in gemini_jobs:
            out_path = out_dir / fname
            synth_gemini_one(
                text=text,
                voice_name=voice_name,
                out_mp3=out_path,
                api_key=api_key,
                style_instruction=style_text,
                lang="it",
                model=gemini_model,
                master=True,
                delay_sec=1.0,
            )
            record(title, "Gemini", desc, out_path)
    else:
        print("\n[INFO] GEMINI_API_KEY non trovata: clip Gemini saltate.")
        print("       Per includerle, aggiungi GEMINI_API_KEY=... in .env.local e rilancia lo script.")

    report_path = build_html_report(out_dir, text, lesson_label, persona, clips, gemini_missing)
    print(f"\n[DONE] Confronto HTML pronto: {report_path}")


def main():
    parser = argparse.ArgumentParser(description="Generate side-by-side teacher voice audition samples")
    parser.add_argument("--lesson", default="eruzione-pompei", help="Lesson slug")
    parser.add_argument("--cue", type=int, default=0, help="Subtitle cue index")
    parser.add_argument("--text", default="", help="Custom sentence override")
    parser.add_argument(
        "--persona",
        choices=("auto", "primaria", "medie", "superiori", "documentario"),
        default="auto",
        help="Teaching persona for Gemini TTS",
    )
    parser.add_argument("--gemini-model", default="gemini-2.5-flash-preview-tts", help="Gemini TTS model")
    args = parser.parse_args()
    asyncio.run(run_audition(args.lesson, args.cue, args.text, args.persona, args.gemini_model))


if __name__ == "__main__":
    main()
