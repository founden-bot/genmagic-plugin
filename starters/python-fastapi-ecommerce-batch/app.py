"""
FastAPI E-Commerce Catalog -> Batch Video Reels Starter (genmagic>=0.5.1)

Exposes:
  POST /catalog/quote  -> dry-run pricing for up to 100 SKUs (spends $0)
  POST /catalog/render -> starts a server-side Batch Video API job with spend guard + webhook
  GET  /catalog/{id}   -> reads progress counts, cost_cents, and every finished clip URL

Install:
  pip install fastapi uvicorn "genmagic>=0.5.1"
Run:
  GENMAGIC_API_KEY=gm_live_... uvicorn app:app --reload
"""

from __future__ import annotations

import os
from typing import Literal
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from genmagic import GenMagic

app = FastAPI(title="GenMagic E-Commerce Batch Video Service")
gm = GenMagic(api_key=os.environ.get("GENMAGIC_API_KEY"))


class ProductItem(BaseModel):
    custom_id: str = Field(..., examples=["sku-matcha-01"])
    prompt: str
    image: str | None = None
    picture_prompt: str | None = None


class CatalogBatchRequest(BaseModel):
    items: list[ProductItem] = Field(..., min_length=1, max_length=100)
    media_type: Literal["video", "image"] = "video"
    model: str = "alibaba/wan-3.0"
    aspect_ratio: str = "9:16"
    duration: int = 5
    resolution: str = "720p"
    generate_audio: bool = True
    style: str = "Clean tabletop commercial lighting, subtle camera push-in"
    max_total_cents: int = 1000
    webhook_url: str | None = None


@app.post("/catalog/quote")
def quote_catalog(req: CatalogBatchRequest):
    return gm.estimate_batch(
        [item.model_dump(exclude_none=True) for item in req.items],
        type=req.media_type,
        model=req.model,
        aspect_ratio=req.aspect_ratio,
        duration=req.duration,
        resolution=req.resolution,
        generate_audio=req.generate_audio,
        style=req.style,
        max_total_cents=req.max_total_cents,
    )


@app.post("/catalog/render", status_code=202)
def render_catalog(req: CatalogBatchRequest):
    payload = [item.model_dump(exclude_none=True) for item in req.items]
    quote = gm.estimate_batch(
        payload,
        type=req.media_type,
        model=req.model,
        aspect_ratio=req.aspect_ratio,
        duration=req.duration,
        resolution=req.resolution,
        generate_audio=req.generate_audio,
        style=req.style,
        max_total_cents=req.max_total_cents,
    )
    if not quote.get("covered", True):
        raise HTTPException(
            status_code=402,
            detail={
                "message": "Balance does not cover full batch; top up or upgrade to Pro/Studio/Team at https://genmagic.co/pricing",
                "estimate": quote,
            },
        )
    return gm.create_batch(
        payload,
        type=req.media_type,
        model=req.model,
        aspect_ratio=req.aspect_ratio,
        duration=req.duration,
        resolution=req.resolution,
        generate_audio=req.generate_audio,
        style=req.style,
        max_total_cents=req.max_total_cents,
        webhook_url=req.webhook_url,
    )


@app.get("/catalog/{batch_id}")
def batch_status(batch_id: str):
    return gm.get_batch(batch_id)
