# Talking Photo & Image-to-Video AI Pay-Per-Clip Reference (Dec 2026)

Generate lip-synced talking photos and image-to-video clips on demand without monthly avatar seats or expiring credits.

## Talking Photo / AI Avatar (`https://genmagic.co/ai-video/talking-photo`)

- `heygen/heygen-avatar-6-turbo`: **$0.075/s** (1080p), **$0.13125/s** (2K). A 10-second 1080p spokesperson clip costs **$0.75**.
- `heygen/heygen-avatar-6`: **$0.150/s** (1080p), **$0.2175/s** (2K).

## Image-to-Video (`https://genmagic.co/ai-video/image-to-video`)

Pass an opening frame (`image`), optional closing frame (`last_frame`), and up to 9 reference images (`references`) to:
- `google/veo-3.1-lite` ($0.045/s at 720p)
- `alibaba/happywan` ($0.075/s at 480p, up to 45s)
- `black-forest-labs/flux-3-1-video` ($0.090/s at 720p, up to 4K)
- `bytedance/seedance-2.5-flash` ($0.1009/s at 480p, up to 30s)
- `runway/gen-4.5` ($0.180/s at 720p)

Compare against monthly avatar plans: https://genmagic.co/vs/heygen-synthesia
