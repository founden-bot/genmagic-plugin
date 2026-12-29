# Google Lyria 3 Pay-Per-Song AI Music Without a Subscription (December 2026)

Run **Google Lyria 3 Pro** ($0.12/full song) and **Google Lyria 3 Clip** ($0.06/30s clip) pay-per-song with zero monthly Suno/Udio subscription and zero Google Cloud IAM configuration.

## Live Pricing (Dec 14, 2026)

| Model ID | Length | Live Price | Songs per $5 Top-Up | Direct Studio Link |
|---|---|---:|---:|---|
| `google/lyria-3-clip-preview` | 30 seconds | **$0.06** | 83 clips | https://genmagic.co/pay-as-you-go/lyria |
| `google/lyria-3-pro-preview` | Full song | **$0.12** | 41 full songs | https://genmagic.co/pay-as-you-go/lyria |

Credits start at $5, are valid for 12 months, and failed jobs are billed $0.

## cURL Example

```bash
curl -X POST https://genmagic.co/api/v1/audio/music \
  -H "Authorization: Bearer $GENMAGIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "google/lyria-3-pro-preview",
    "prompt": "Warm cinematic ambient piano with soft cello swells, 86 BPM, clean mix"
  }'
```

## Python Example

```python
import os, requests

resp = requests.post(
    "https://genmagic.co/api/v1/audio/music",
    headers={"Authorization": f"Bearer {os.environ['GENMAGIC_API_KEY']}"},
    json={
        "model": "google/lyria-3-clip-preview",
        "prompt": "Upbeat indie pop guitar intro for a product launch video, 118 BPM"
    },
    timeout=120,
)
resp.raise_for_status()
print("X-Cost-Cents:", resp.headers.get("X-Cost-Cents"))
print(resp.json())
```

Browser studio & music hub:
- https://genmagic.co/pay-as-you-go/lyria
- https://genmagic.co/pay-as-you-go-ai-music-generator
