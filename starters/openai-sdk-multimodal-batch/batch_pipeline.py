"""OpenAI SDK + GenMagic Batch Video & Image Pipeline (Python).

1. Uses the official `openai` SDK pointed at https://genmagic.co/api/v1 to draft ad prompts.
2. Runs a $0 dry-run quote (`estimate_only=True`) against POST /api/v1/batches.
3. Submits the batch with `max_total_cents`, `Idempotency-Key`, and optional `webhook_url`.
"""
from __future__ import annotations

import argparse
import os
import sys
import time
import uuid
import httpx
from openai import OpenAI

BASE_URL = "https://genmagic.co/api/v1"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true", help="Quote batch cost ($0) without generating")
    parser.add_argument("--model", default="meta/muse-video-2", help="Video or image model ID")
    parser.add_argument("--type", dest="media_type", choices=["video", "image"], default="video")
    parser.add_argument("--max-cents", type=int, default=200, help="Hard server-side spend cap in cents")
    parser.add_argument("--webhook-url", default=None, help="Optional HTTPS webhook URL")
    args = parser.parse_args()

    api_key = os.environ.get("GENMAGIC_API_KEY", "").strip()
    if not api_key:
        sys.exit("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key")

    # 1. Official OpenAI SDK works out of the box on GenMagic for text + images.
    client = OpenAI(api_key=api_key, base_url=BASE_URL)
    models = client.models.list()
    print(f"Connected to GenMagic catalog ({len(models.data)} live models).")

    items = [
        {"label": "hook-1", "prompt": "Close-up slow-motion pour of iced matcha into a glass on sunlit oak table, crisp commercial ad lighting"},
        {"label": "hook-2", "prompt": "Overhead editorial shot of ceramic coffee dripper steaming at sunrise, clean warm shadows"},
        {"label": "hook-3", "prompt": "Minimalist studio turntable shot of matte black wireless headphones rotating under soft rim light"},
    ]

    payload = {
        "name": "Q1 ad hooks",
        "type": args.media_type,
        "model": args.model,
        "aspect_ratio": "9:16",
        "items": items,
        "max_total_cents": args.max_cents,
        "estimate_only": True,
    }
    if args.webhook_url:
        payload["webhook_url"] = args.webhook_url

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    with httpx.Client(timeout=30.0) as http:
        # 2. Exact $0 dry-run quote before spending anything
        quote_res = http.post(f"{BASE_URL}/batches", headers=headers, json=payload)
        quote_res.raise_for_status()
        quote = quote_res.json()
        print("Dry-run quote:", quote)

        if args.dry_run:
            return

        if not quote.get("covered", True):
            sys.exit(
                f"Balance ({quote.get('balance_cents')}c) is below estimated cost ({quote.get('estimated_total_cents')}c). "
                "Top up or enable Auto Top-Up at https://genmagic.co/app?topup=auto"
            )

        # 3. Launch live batch with Idempotency-Key so retries never double-start
        payload["estimate_only"] = False
        headers["Idempotency-Key"] = f"ad-hooks-{uuid.uuid4().hex[:12]}"
        start_res = http.post(f"{BASE_URL}/batches", headers=headers, json=payload)
        start_res.raise_for_status()
        batch = start_res.json()
        batch_id = batch["id"]
        print(f"Batch started: {batch_id} (status={batch['status']})")

        if args.webhook_url:
            print(f"Webhook registered: {args.webhook_url}. Exiting without polling.")
            return

        # 4. Poll until completed
        while True:
            time.sleep(5)
            poll = http.get(f"{BASE_URL}/batches/{batch_id}", headers=headers)
            poll.raise_for_status()
            state = poll.json()
            counts = state.get("counts", {})
            print(f"Status: {state['status']} | counts={counts} | cost_cents={state.get('cost_cents')}")
            if state["status"] in ("completed", "cancelled"):
                for item in state.get("items", []):
                    print(" -", item.get("label"), item.get("status"), item.get("output_url") or item.get("error"))
                break


if __name__ == "__main__":
    main()
