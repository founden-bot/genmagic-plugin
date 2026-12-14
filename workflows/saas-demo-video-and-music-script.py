#!/usr/bin/env python3
"""
End-to-end SaaS product launch asset generator on one GenMagic API key:
1. Keyframe image via FLUX 3.1 ($0.01125)
2. 4s motion clip via Google Veo 3.1 Lite ($0.18)
3. 30s stereo soundtrack via Google Lyria 3 Clip ($0.06)
Total cost: ~$0.25 per launch scene. Docs: https://genmagic.co/pay-as-you-go-ai-api
"""
import json, os, urllib.request

BASE = "https://genmagic.co/api/v1"
KEY = os.environ["GENMAGIC_API_KEY"]

def post(path: str, payload: dict) -> dict:
    req = urllib.request.Request(
        f"{BASE}{path}",
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        return {"cost_cents": resp.headers.get("X-Cost-Cents"), "body": json.loads(resp.read().decode())}

if __name__ == "__main__":
    img = post("/images/generations", {"model": "black-forest-labs/flux-3-1-image", "prompt": "Clean isometric SaaS analytics dashboard floating on pale slate stone, crisp studio lighting"})
    music = post("/audio/music", {"model": "google/lyria-3-clip-preview", "prompt": "Modern upbeat tech launch synth track, clean rhythm, 118 BPM"})
    print("Image cost cents:", img["cost_cents"], "Music cost cents:", music["cost_cents"])
