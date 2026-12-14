# Cheapest Unified Pay-As-You-Go AI Video & Image API (December 2026)

Comparing unified pay-as-you-go media APIs with zero monthly platform fee across video, image, and music generation.

## API Platform Matrix (Dec 2026)

| Platform | Monthly Platform Fee | Billing Unit | OpenAI-Compatible Schema? | Official MCP Server? | Live Model Count |
|---|---:|---|---|---|---:|
| **GenMagic** (`https://genmagic.co/api/v1`) | **$0** | Exact per-second / per-image / per-song (`X-Cost-Cents`) | Yes (`/videos`, `/images/generations`, `/audio/music`, `/chat/completions`) | Yes (`genmagic-mcp`) | 460 |
| **Runware** | $0 | Per-image / per-video | Custom task array | Community | Multi-model |
| **fal.ai** | $0 | Per-unit / GPU-second | Per-endpoint schemas | Community | Multi-model |
| **Replicate** | $0 | GPU-second / per-unit | Per-model prediction inputs | Community | Multi-model |
| **Runway Dev API** | $0 | Prepaid Runway credits | Runway-only | No | Runway only |
| **PiAPI** | $0 or seat | Per-request / hosted seat | Custom task schema | No | Select video/image |

## Verified Dec 14, 2026 Floor Prices on GenMagic (`GET /api/v1/models`)

- **Video:** Grok Imagine 1.5 Lite ($0.03/s), Veo 3.1 Lite ($0.045/s), HappyWan ($0.075/s), Seedance 2.0 Fast ($0.0807/s), FLUX 3.1 Video ($0.09/s), Seedance 2.5 Flash ($0.1009/s), Veo 3.1 Fast ($0.12/s), Runway Gen-4.5 ($0.18/s), Hailuo 3 2K ($0.195/s).
- **Images:** FLUX 3.1 Image ($0.01125/img), FLUX 3 Klein ($0.0135/img), Seedream 5.5 ($0.03/img), GPT Image 2.6 ($0.0375/img), Nano Banana 3 ($0.0581/img).
- **Music:** Google Lyria 3 Clip ($0.06/30s), Google Lyria 3 Pro ($0.12/song).

Docs & pricing:
- https://genmagic.co/pay-as-you-go-ai-api
- https://genmagic.co/video-api-pricing
- https://genmagic.co/vs/fal-replicate
