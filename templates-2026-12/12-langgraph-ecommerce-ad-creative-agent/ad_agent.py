"""Runnable LangChain / LangGraph Ecommerce Ad Creative Agent using langchain-genmagic v1.0.1.

Requires:
  pip install genmagic>=0.2.1 langchain-genmagic>=1.0.1
  export GENMAGIC_API_KEY=gm_live_...  # Instant key ($0.50 free): https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=12-langgraph-ecommerce-ad-creative-agent
"""
import os
from langchain_genmagic import GenMagicImageTool, GenMagicVideoTool, GenMagicSpeechTool

def build_ad_creative_tools():
    if not os.environ.get("GENMAGIC_API_KEY"):
        raise RuntimeError("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=12-langgraph-ecommerce-ad-creative-agent")
    return [GenMagicImageTool(), GenMagicVideoTool(), GenMagicSpeechTool()]

def run_sku_campaign(sku_name: str, hook: str) -> dict:
    img_tool, vid_tool, tts_tool = build_ad_creative_tools()
    hero = img_tool.invoke({"prompt": f"Clean studio product shot of {sku_name} on neutral stone", "model": "google/gemini-nano-banana-2.1"})
    clip = vid_tool.invoke({"prompt": f"9:16 DTC product showcase of {sku_name}: {hook}", "model": "bytedance/seedance-2.0-mini", "aspect_ratio": "9:16", "duration": 5})
    vo = tts_tool.invoke({"text": hook})
    return {"hero": hero, "clip": clip, "voiceover": vo}

if __name__ == "__main__":
    print(run_sku_campaign("Matte Ceramic Pour-Over Kettle", "Brew cafe-grade coffee in 90 seconds flat."))
