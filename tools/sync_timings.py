#!/usr/bin/env python3
"""
Measure exact MP3 durations (via ffprobe) across all voices of a lesson and compute
a guaranteed non-overlapping timeline (subtitles, chapters, durationSec, timing.json).

Usage:
  python tools/sync_timings.py --lesson struttura-atomo
"""
import argparse
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def load_manifest(lesson_slug: str):
    js_path = ROOT / "lessons" / f"{lesson_slug}.js"
    url = f"file://{js_path.resolve().as_posix()}"
    code = f"import('{url}').then(m => console.log(JSON.stringify(m.manifest)))"
    return json.loads(subprocess.check_output(["node", "-e", code], text=True, encoding="utf-8"))


def compute_exact_timing(lesson_slug: str, sentence_gap: float = 0.55, chapter_pad: float = 0.45, intro_pad: float = 0.4, outro_tail: float = 1.2):
    manifest = load_manifest(lesson_slug)
    subtitles = manifest["subtitles"]
    old_chapters = manifest["chapters"]
    tracks = manifest.get("audioTracks", [])

    # Map each subtitle index to its original chapter index
    def orig_ch_idx(start_sec: float) -> int:
        idx = 0
        for ci, ch in enumerate(old_chapters):
            if start_sec >= ch["startSec"]:
                idx = ci
        return idx

    sub_ch = [orig_ch_idx(s["startSec"]) for s in subtitles]

    new_subtitles = []
    new_chapters = []
    ch_start_map = {}

    cursor = intro_pad
    prev_ch = -1
    prev_sub_end = 0.0
    for i, sub in enumerate(subtitles):
        ch_i = sub_ch[i]
        if ch_i != prev_ch:
            if prev_ch != -1:
                cursor += chapter_pad
            # Guarantee every chapter transition happens strictly AFTER the previous voice clip ends (+0.25s silence)
            ch_start_map[ch_i] = (
                0.0
                if ch_i == 0
                else round(max(prev_sub_end + 0.25, cursor - 0.25), 2)
            )
            prev_ch = ch_i

        # Measure max duration across all voice tracks for this cue
        durs = []
        for tr in tracks:
            files = tr.get("files", [])
            if i < len(files):
                p = ROOT / files[i].lstrip("./")
                if p.exists():
                    durs.append(ffprobe_duration(p))
        max_dur = max(durs) if durs else max(3.0, sub["endSec"] - sub["startSec"])

        start_sec = round(cursor, 2)
        end_sec = round(cursor + max_dur + 0.20, 2)
        new_subtitles.append({
            **sub,
            "startSec": start_sec,
            "endSec": end_sec,
            "audioDurationSec": round(max_dur, 2),
        })
        prev_sub_end = end_sec
        custom_pause = float(sub.get("pauseAfterSec", 0.0) or 0.0)
        cursor = end_sec + max(sentence_gap, custom_pause)

    total_duration = round(cursor - sentence_gap + outro_tail, 1)

    for ci, ch in enumerate(old_chapters):
        new_chapters.append({
            **ch,
            "startSec": 0.0 if ci == 0 else ch_start_map.get(ci, round((ci / max(1, len(old_chapters))) * total_duration, 2)),
        })

    # Piecewise-linear mapping function from old timeline -> new exact timeline
    anchors = [(0.0, 0.0)]
    for ci, old_ch in enumerate(old_chapters):
        if ci == 0:
            continue
        anchors.append((float(old_ch["startSec"]), float(new_chapters[ci]["startSec"])))
    anchors.append((float(manifest["durationSec"]), float(total_duration)))

    def map_time(t: float) -> float:
        for k in range(len(anchors) - 1):
            a0, b0 = anchors[k]
            a1, b1 = anchors[k + 1]
            if t <= a1 or k == len(anchors) - 2:
                span = max(0.001, a1 - a0)
                ratio = (t - a0) / span
                return round(b0 + ratio * (b1 - b0), 2)
        return round(total_duration, 2)

    new_sfx = [{**c, "atSec": map_time(c["atSec"])} for c in manifest.get("sfxCues", [])]
    new_kfs = [{**k, "atSec": map_time(k["atSec"])} for k in manifest.get("cameraKeyframes", [])]

    timing = {
        "lessonId": lesson_slug,
        "baseDurationSec": float(manifest["durationSec"]),
        "durationSec": total_duration,
        "timeAnchors": [[round(b, 2), round(a, 2)] for a, b in anchors],
        "chapters": new_chapters,
        "subtitles": new_subtitles,
        "sfxCues": new_sfx,
        "cameraKeyframes": new_kfs,
    }

    out_dir = ROOT / "lessons" / "audio" / lesson_slug
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / "timing.json"
    out_file.write_text(json.dumps(timing, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[SYNC OK] {lesson_slug}: {manifest['durationSec']}s -> {total_duration}s ({len(new_subtitles)} cues, {len(new_chapters)} chapters) -> {out_file.relative_to(ROOT)}")
    for s in new_subtitles:
        print(f"  cue [{s['startSec']:5.2f} - {s['endSec']:5.2f}] win={s['endSec']-s['startSec']:.2f}s (audio={s['audioDurationSec']:.2f}s)")
    return timing


def main():
    parser = argparse.ArgumentParser(description="Sync lesson timeline to exact MP3 durations")
    parser.add_argument("--lesson", required=True)
    args = parser.parse_args()
    compute_exact_timing(args.lesson)


if __name__ == "__main__":
    main()
