#!/usr/bin/env python3
"""
Generate modern neural MP3 voiceover clips for an EduFlix lesson using edge-tts.

Usage:
  python tools/generate_voiceover.py --lesson struttura-atomo
"""
import argparse
import asyncio
import json
import subprocess
from pathlib import Path

import edge_tts

DEFAULT_VOICES = [
    ("it", "william", "en-AU-WilliamMultilingualNeural", "William (Baritono Multi)"),
    ("it", "giuseppe", "it-IT-GiuseppeMultilingualNeural", "Giuseppe (Calda IT)"),
    ("it", "isabella", "it-IT-IsabellaNeural", "Isabella (Donna IT)"),
    ("it", "brian", "en-US-BrianMultilingualNeural", "Brian (Spot Multi)"),
    ("en", "andrew", "en-US-AndrewNeural", "Andrew (EN • Neural)"),
]


def extract_subtitles_from_js(js_path: Path):
    """Extract manifest.subtitles using node so JS syntax is parsed reliably."""
    url = f"file://{js_path.resolve().as_posix()}"
    code = f"import('{url}').then(m => console.log(JSON.stringify({{ id: m.manifest.id, durationSec: m.manifest.durationSec, subtitles: m.manifest.subtitles }})))"
    out = subprocess.check_output(["node", "-e", code], text=True, encoding="utf-8")
    return json.loads(out)


async def synth_one(text: str, voice: str, out_path: Path, rate: str = "+0%", retries: int = 5):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 1000:
        return
    last_err = None
    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await asyncio.wait_for(communicate.save(str(out_path)), timeout=25)
            if out_path.exists() and out_path.stat().st_size > 1000:
                return
            raise RuntimeError(f"Empty audio generated for {out_path.name}")
        except Exception as err:
            last_err = err
            if out_path.exists() and out_path.stat().st_size <= 1000:
                out_path.unlink(missing_ok=True)
            await asyncio.sleep(1.2 * attempt)
    raise last_err


async def generate_for_lesson(lesson_slug: str, rate: str = "+6%"):
    root = Path(__file__).resolve().parent.parent
    js_path = root / "lessons" / f"{lesson_slug}.js"
    if not js_path.exists():
        raise FileNotFoundError(f"Lesson not found: {js_path}")

    data = extract_subtitles_from_js(js_path)
    subtitles = data["subtitles"]
    audio_root = root / "lessons" / "audio" / lesson_slug

    print(f"Generating neural voiceovers for '{lesson_slug}' ({len(subtitles)} cues)...")
    for lang, voice_key, edge_voice, label in DEFAULT_VOICES:
        out_dir = audio_root / lang / voice_key
        out_dir.mkdir(parents=True, exist_ok=True)
        total_bytes = 0
        for idx, cue in enumerate(subtitles):
            text = cue.get(lang) or cue.get("it") or ""
            if not text.strip():
                continue
            out_file = out_dir / f"cue-{idx:02d}.mp3"
            await synth_one(text.strip(), edge_voice, out_file, rate=rate)
            total_bytes += out_file.stat().st_size
        print(f"  [OK] {label}: {len(subtitles)} files, {total_bytes / 1024:.1f} KB -> {out_dir.relative_to(root)}")


def main():
    parser = argparse.ArgumentParser(description="Generate neural EduFlix lesson voiceovers")
    parser.add_argument("--lesson", default="struttura-atomo", help="Lesson slug in lessons/<slug>.js")
    parser.add_argument("--rate", default="+6%", help="Speech rate adjustment (e.g. +0%%, +6%%)")
    args = parser.parse_args()
    asyncio.run(generate_for_lesson(args.lesson, rate=args.rate))


if __name__ == "__main__":
    main()
