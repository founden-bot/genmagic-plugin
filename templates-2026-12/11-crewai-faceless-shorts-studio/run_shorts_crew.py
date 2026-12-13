"""Runnable CrewAI Faceless YouTube Shorts Pipeline using GenMagic Python SDK v0.2.1.

Requires:
  pip install genmagic>=0.2.1
  export GENMAGIC_API_KEY=gm_live_...  # Instant key ($0.50 free): https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=11-crewai-faceless-shorts-studio
"""
import os
from genmagic import GenMagic
from genmagic.tools import generate_image, generate_video, text_to_speech, generate_music

def run_faceless_short(topic: str) -> dict:
    api_key = os.environ.get("GENMAGIC_API_KEY")
    if not api_key:
        raise RuntimeError("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=11-crewai-faceless-shorts-studio")
    gm = GenMagic(api_key=api_key, client="template-crewai-shorts/1.0")
    thumb = gm.image(f"High-contrast YouTube Shorts visual for: {topic}", model="google/gemini-nano-banana-2.1", size="1024x1792")
    clip = gm.video(f"Vertical 9:16 cinematic scene for: {topic}", model="google/veo-3.1-lite", aspect_ratio="9:16", duration=6, sound=True)
    voice = gm.speech(f"Here is why {topic} changes everything in 30 seconds.")
    return {
        "thumbnail_url": thumb.url,
        "video_url": clip.url,
        "total_cost_cents": (thumb.cost_cents or 0) + (clip.cost_cents or 0) + (voice.cost_cents or 0),
        "tools_exported": [generate_image.__name__, generate_video.__name__, text_to_speech.__name__, generate_music.__name__],
    }

if __name__ == "__main__":
    print(run_faceless_short("autonomous ecommerce product ads"))
