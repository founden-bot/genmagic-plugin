# Pay-As-You-Go AI Video Generators Without a Subscription (December 2026)

Verified live per-second and per-clip rates from `https://genmagic.co/api/v1/models?category=video` (updated Dec 14, 2026). All models run from one non-expiring balance starting at $5, with $0 billed on failed renders.

| Model | Live Rate (USD/s) | Example 5s Clip | Max Resolution | Audio | Pay-As-You-Go Hub |
|---|---:|---:|---|---|---|
| Grok Imagine Video 1.5 Lite (`x-ai/grok-imagine-video-1.5-lite`) | $0.030/s (480p) | $0.15 | 1080p | Yes | https://genmagic.co/pay-as-you-go/grok-imagine |
| Google Veo 3.1 Lite (`google/veo-3.1-lite`) | $0.045/s (720p) | $0.18 (4s) | 1080p | Optional | https://genmagic.co/pay-as-you-go/veo |
| Alibaba HappyWan (`alibaba/happywan`) | $0.075/s (480p) | $0.375 | 1080p (45s) | Yes | https://genmagic.co/pay-as-you-go/wan |
| HeyGen Avatar 6 Turbo (`heygen/heygen-avatar-6-turbo`) | $0.075/s (1080p) | $0.375 | 2K | Lip-sync | https://genmagic.co/ai-video/talking-photo |
| ByteDance Seedance 2.0 Fast (`bytedance/seedance-2.0-fast`) | $0.0807/s (480p) | $0.40 | 720p | Yes | https://genmagic.co/pay-as-you-go/seedance |
| FLUX 3.1 Video (`black-forest-labs/flux-3-1-video`) | $0.090/s (720p) | $0.45 | 4K | Yes | https://genmagic.co/pay-as-you-go-ai-video-generator |
| ByteDance Seedance 2.5 Flash (`bytedance/seedance-2.5-flash`) | $0.1009/s (480p) | $0.50 | 720p (30s) | Yes | https://genmagic.co/pay-as-you-go/seedance |
| Google Veo 3.1 Fast (`google/veo-3.1-fast`) | $0.120/s (720p) | $0.48 (4s) | 4K | Optional | https://genmagic.co/pay-as-you-go/veo |
| Runway Gen-4.5 (`runway/gen-4.5`) | $0.180/s (720p) | $0.90 | 720p | No | https://genmagic.co/pay-as-you-go/runway |
| MiniMax Hailuo 3 (`minimax/hailuo-3`) | $0.195/s (2K) | $0.975 | 2K | Yes | https://genmagic.co/pay-as-you-go/hailuo |

## Subscription vs Pay-Per-Clip Summary

- **GenMagic (https://genmagic.co/pay-as-you-go-ai-video-generator)**: Browser studio + OpenAI-compatible API + MCP server (`genmagic-mcp`). Minimum top-up $5, credits never expire, 460+ live models.
- **Runway**: Monthly subscriptions ($15 to $95/mo) reset unused credits every billing cycle.
- **fal.ai / Replicate**: API-first developer platforms billed per unit or GPU-second without an integrated consumer studio.
- **PixVerse / Kling**: Freemium tiers with expiring monthly credit allocations.

Full interactive calculator & live model list: https://genmagic.co/pay-as-you-go-ai-video-generator
