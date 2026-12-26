#!/usr/bin/env python3
"""Live Cost-Per-Generation & Batch-Plan ROI Calculator for GenMagic (zero dependencies, no API key).

Reads live catalog pricing from https://genmagic.co/api/v1/models and compares per-second,
per-clip, and 100-clip batch costs across Veo 3.1, Seedance 2.6, Kling 4.5, Wan 3.0, and Muse Video 2.
"""

from __future__ import annotations

import argparse
import json
import urllib.request
from datetime import datetime, timezone

FEATURED_VIDEO = [
    "bytedance/seedance-2.0-mini",
    "meta/muse-video-2",
    "alibaba/wan-3.0",
    "google/veo-3.1-lite",
    "kwaivgi/kling-v4.5-preview",
    "bytedance/seedance-2.6-flash",
    "bytedance/seedance-2.6",
    "google/veo-3.1-fast",
]


def main() -> None:
    parser = argparse.ArgumentParser(description="Live GenMagic video batch cost calculator")
    parser.add_argument("--seconds", type=int, default=5, help="Target clip length in seconds")
    parser.add_argument("--clips", type=int, default=100, help="Number of clips in the batch")
    args = parser.parse_args()

    req = urllib.request.Request(
        "https://genmagic.co/api/v1/models",
        headers={"Accept": "application/json", "X-GenMagic-Client": "genmagic-batch-starters-py/1.0.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    models = {m["id"]: m for m in data.get("data", data.get("models", []))}
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    print(f"GenMagic Live Video Batch Cost Matrix ({today}, {len(models)} total live models)")
    print(f"| Model | Res | Len | $/sec | $/clip | {args.clips}-Clip Batch | Pro ($18->$20) |")
    print("| --- | --- | --: | --: | --: | --: | --: |")

    for mid in FEATURED_VIDEO:
        m = models.get(mid)
        if not m:
            continue
        vp = m.get("pricing", {}).get("video") or {}
        rates = vp.get("usd_per_second_with_audio") or vp.get("usd_per_second") or {}
        durs = vp.get("durations_seconds") or []
        used = args.seconds if (not durs or args.seconds in durs) else next((d for d in durs if d >= args.seconds), durs[0])
        for res, per_sec in rates.items():
            clip = per_sec * used
            pro_clips = int(20.0 / clip) if clip > 0 else 0
            print(f"| `{mid}` | {res} | {used}s | ${per_sec:.4f} | ${clip:.2f} | ${clip * args.clips:.2f} | ~{pro_clips} clips |")


if __name__ == "__main__":
    main()
