# Make.com Automated 9:16 Social Reels Blueprint (HappyWan + Lyria 3)

Automate daily vertical video clips for agency clients inside Make.com using one GenMagic API key and one shared Studio ($49/mo -> $55 credit) or Pro ($18/mo -> $20 credit) balance with optional Auto Top-Up so scheduled scenarios never stall.

## Scenario Steps

1. **Trigger:** Google Sheets / Airtable row with campaign hook and reference product image URL.
2. **HTTP POST `https://genmagic.co/api/v1/videos`:** `model: "alibaba/happywan"` ($0.075/s at 480p, up to 45s) or `"google/veo-3.1-lite"` ($0.045/s at 720p), `aspect_ratio: "9:16"`.
3. **HTTP POST `https://genmagic.co/api/v1/audio/music`:** `model: "google/lyria-3-clip-preview"` ($0.06 per 30s stereo track).
4. **Poll `GET /api/v1/videos/{id}`** until `completed`, then deliver final asset to Slack or Frame.io.

Plans & Auto Top-Up: https://genmagic.co/pricing | API docs: https://genmagic.co/developers
