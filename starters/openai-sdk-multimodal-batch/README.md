# OpenAI SDK + GenMagic Batch Video & Image Pipeline (Python & TypeScript)

Drop-in starter for teams already using the official `openai` Python or Node SDK who want to add **AI video, product imagery, SVG vectors, and 100-item batch generation** on one API key (`GENMAGIC_API_KEY`) and one balance.

## Why this pattern works in production
- **Zero SDK rewrite for text & images:** point the official `openai` client at `https://genmagic.co/api/v1` for `/v1/chat/completions` and `/v1/images/generations`.
- **Up to 100 videos or images in one request (`POST /api/v1/batches`):** 1-12 items on pay-as-you-go (from $5, credit is valid for 12 months) and up to 100 items on any monthly plan (Pro $18/mo for $20/mo credit + bonus Auto Top-Up refills).
- **Dry-run cost quote before spending $0.01:** send `estimate_only: true` to read exact `estimated_total_cents`, `balance_cents`, and `covered`.
- **Hard server-side budget guard:** send `max_total_cents` and GenMagic refuses the batch with HTTP 400 (`price_above_max`) before starting any clip if the quote exceeds your cap.
- **Zero charge on failed items:** failed clips retry automatically and cost $0 if they still fail.

## Live default per-asset rates (checked Dec 26, 2026 via `GET /api/v1/models`)

| Model ID | Category | Est. price / default asset |
| --- | --- | --- |
| `recraft/remove-background` | image | $0.015 |
| `black-forest-labs/flux-3-1-image` | image | $0.0337 |
| `google/gemini-nano-banana-3` | image | $0.0581 |
| `openai/gpt-image-2.6-sunburst` | image | $0.0592 |
| `bytedance/seedance-2.0-mini` | video | $0.1425 |
| `meta/muse-video-2` | video | $0.225 |
| `alibaba/wan-3.0` | video | $0.225 |
| `google/veo-3.1-lite` | video | $0.30 |
| `kwaivgi/kling-v4.5-preview` | video | $0.336 |
| `alibaba/happywan` | video | $0.375 |
| `bytedance/seedance-2.6-flash` | video | $0.4949 |
| `google/veo-3.1-fast` | video | $0.60 |

## Quickstart

1. Get an API key (includes $0.50 free verified starter credit): https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter&utm_campaign=openai-sdk-batch
2. Set `export GENMAGIC_API_KEY="gm_..."`
3. Run Python dry-run quote:
   ```bash
   pip install openai httpx
   python batch_pipeline.py --dry-run
   ```
4. Or run TypeScript dry-run quote:
   ```bash
   npm install openai
   npx tsx batch_pipeline.ts --dry-run
   ```

Full Batch API reference: https://genmagic.co/batch-video-api?utm_source=github&utm_medium=starter&utm_campaign=openai-sdk-batch
