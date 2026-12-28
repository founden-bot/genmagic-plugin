"""Runnable starter: Estimate ($0) -> Storyboard -> Batch Video -> Voiceover -> Free MP4 Join
pip install genmagic>=0.7.0
Free API key ($0.50 starter credit): https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit
"""
import json
import sys
from genmagic import GenMagic

gm = GenMagic()  # reads GENMAGIC_API_KEY
dry_run = "--run" not in sys.argv

quote = gm.estimate("google/veo-3.1-lite", count=6, duration=5, resolution="720p", generate_audio=False)
print("Upfront quote ($0):", json.dumps(quote, indent=2))

if dry_run:
    print("\nDry run complete. Pass --run with GENMAGIC_API_KEY set to render and join the film.")
    raise SystemExit(0)

board = gm.create_storyboard(
    "A minimalist coffee roaster opens at sunrise in Tokyo: 6 vertical shots following one barista from roasting beans to pouring golden latte art.",
    scenes=6,
    aspect_ratio="9:16",
    video_model="google/veo-3.1-lite",
    duration=5,
    resolution="720p",
)
print("Storyboard ready:", board["id"], "scenes:", len(board.get("scenes", [])))

filmed = gm.batch(
    board["batch"]["items"],
    type="video",
    model=board["batch"]["model"],
    aspect_ratio="9:16",
    duration=5,
    resolution="720p",
    max_total_cents=400,
)
voice = gm.speech(
    "Every morning starts before the street wakes up. One roast, one pour, six moments in warm morning light.",
    model="openai/gpt-audio-mini",
    voice="nova",
)
film = gm.join_videos(batch=filmed["id"], audio_url=voice.url, clip_volume=0.25)
print("Finished MP4 ($0 join):", film.url)
