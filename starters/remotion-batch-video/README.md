# remotion-genmagic

Generate and deterministically cache AI video B-roll, product images, cutouts, voiceovers, music tracks, and 100-item batches directly into your Remotion project's `public/genmagic/` folder using one [GenMagic](https://genmagic.co/batch-video-api?utm_source=npm&utm_medium=package&utm_campaign=remotion-genmagic) API key and one pay-as-you-go balance.

Re-rendering a Remotion composition never double-charges: every asset is hashed by prompt and model parameters and reused from `public/genmagic/` via `staticFile()`.

## Why Remotion teams use GenMagic

- **One API key, all media modalities**: Call `meta/muse-video-2`, `google/veo-3.1-lite`, `alibaba/wan-3.0`, `alibaba/happywan` (up to 45s), `bytedance/seedance-2.6`, `google/gemini-nano-banana-3`, `meta/muse-image-2`, `recraft/remove-background`, `openai/gpt-audio-mini` (TTS), and `google/lyria-4` (music) from one OpenAI-compatible API.
- **Pay per result from $5 (no subscription, credit is valid for 12 months)**: Start with a $5 one-off top-up, and turn on **Auto Top-Up ($0 setup)** in your GenMagic API settings so CI/CD batch renders never stall mid-run on HTTP 402.
- **Spend caps & dry-run estimates**: Run `POST /api/v1/batches` with `estimate_only: true` and `max_total_cents` before rendering 10 to 100 ad or social variants.

## Verified live pricing (per result)

| Modality | Model ID | Live Rate | What $5 covers |
| :--- | :--- | :--- | :--- |
| Video (720p, with audio) | `meta/muse-video-2` | $0.045 / sec ($0.225 / 5s) | ~22 five-second clips |
| Video (720p, audio optional) | `google/veo-3.1-lite` | $0.045/s silent, $0.075/s w/ audio | ~16 four-second clips w/ audio |
| Video (480p/720p fast) | `bytedance/seedance-2.0-mini` | $0.0285/s (480p), $0.0615/s (720p) | ~35 five-second 480p clips |
| Video (up to 45s single pass) | `alibaba/happywan` | $0.075/s (480p), $0.15/s (720p) | ~13 five-second 480p clips |
| Image (commercial product/ad) | `google/gemini-nano-banana-3` | ~$0.058 / image | ~86 images |
| Image (fast drafts / variations) | `meta/muse-image-2` | $0.015 / image | ~333 images |
| Background removal | `recraft/remove-background` | $0.015 / image | ~333 cutouts |
| Voiceover (TTS) | `openai/gpt-audio-mini` | $0.00585 / min | ~854 minutes of speech |
| Original music | `google/lyria-4` | $0.15 / song | ~33 full tracks |

*Verify current rates anytime with `npx remotion-genmagic models video` or `GET https://genmagic.co/api/v1/models`.*

## Install

```bash
npm install remotion-genmagic
export GENMAGIC_API_KEY="gm_..." # Get your key at https://genmagic.co/get-api-key
```

## Quickstart: generate & cache assets for Remotion `staticFile()`

```js
import {
  generateVideoAsset,
  generateImageAsset,
  generateVoiceoverAsset,
  generateMusicAsset,
} from "remotion-genmagic";

const broll = await generateVideoAsset({
  model: "meta/muse-video-2",
  prompt: "Slow overhead shot of freshly roasted espresso pouring into ceramic cup, warm morning light",
  duration: 5,
  resolution: "720p",
});

const hero = await generateImageAsset({
  model: "google/gemini-nano-banana-3",
  prompt: "Minimalist studio packshot of matte black espresso machine on travertine stone, soft key light",
});

const narration = await generateVoiceoverAsset({
  model: "openai/gpt-audio-mini",
  voice: "alloy",
  input: "Brew cafe-grade espresso in thirty seconds every morning.",
});

const soundtrack = await generateMusicAsset({
  model: "google/lyria-4",
  prompt: "Warm acoustic lo-fi guitar groove, 92 bpm, upbeat commercial background",
  instrumental: true,
});

// Pass broll.staticPath, hero.staticPath, narration.staticPath, soundtrack.staticPath
// into your Remotion <OffthreadVideo src={staticFile(broll.staticPath)} /> and <Audio /> layers.
```

## Batch estimate, multi-tenant SaaS metering & free clip joining (v1.1.0)

```js
import { estimateCost, renderBatchAssets, joinClips } from "remotion-genmagic";

// 1. $0 dry-run quote before spending a cent
const perClip = await estimateCost({ model: "meta/muse-video-2", duration: 5, count: 20 });

// 2. Dry-run batch quote, then submit up to 100 items on Studio/Agency plans (12 PAYG)
//    with per-customer spend metering and a hard max_total_cents cap
const batch = await renderBatchAssets({
  customer: "tenant_acme",
  max_total_cents: 500,
  webhook_url: "https://your-saas.example/webhooks/genmagic",
  items: [
    { kind: "video", model: "meta/muse-video-2", prompt: "Hook 1: sunrise city skyline drone", duration: 5 },
    { kind: "video", model: "google/veo-3.1-lite", prompt: "Hook 2: hands unboxing sleek product", duration: 4, generate_audio: true },
    { kind: "image", model: "google/gemini-nano-banana-3", prompt: "Clean thumbnail hero shot" },
  ],
});

// 3. Stitch finished MP4 URLs on GenMagic for $0 and cache locally for staticFile()
const joined = await joinClips(
  { clips: ["https://cdn.example/shot1.mp4", "https://cdn.example/shot2.mp4"] },
  { download: true },
);
```

## CLI commands

```bash
npx remotion-genmagic models video
npx remotion-genmagic usage
npx remotion-genmagic quote meta/muse-video-2 5 20
npx remotion-genmagic estimate batch.json
npx remotion-genmagic storyboard brief.json
npx remotion-genmagic join join.json
npx remotion-genmagic sync scenes.json
```

## Plans & SaaS production scaling

- **Pay-as-you-go from $5** (credit is valid for 12 months, 12 items/batch) or **Pro ($18/mo), Studio ($49/mo), Agency ($149/mo)** for **up to 100 items per batch**, +11% to +12% built-in monthly credit, 25 free team seats, and VAT/tax-ID invoices: [genmagic.co/pricing](https://genmagic.co/pricing?utm_source=npm&utm_medium=package&utm_campaign=remotion-genmagic).
- **SaaS & multi-tenant guide** (`customer` metering, Standard Webhooks, `max_cost_cents`, `fallback_model`): [genmagic.co/ai-video-api-for-saas](https://genmagic.co/ai-video-api-for-saas?utm_source=npm&utm_medium=package&utm_campaign=remotion-genmagic).

## Keep CI/CD renders running without HTTP 402

1. Create an API key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=npm&utm_medium=package&utm_campaign=remotion-genmagic).
2. Add **$5 pay-as-you-go credit** (valid for 12 months, no subscription).
3. Enable **Auto Top-Up ($0 now)** in [API Settings](https://genmagic.co/app/settings#api-keys) so unattended GitHub Actions / Remotion Lambda jobs refill automatically before hitting HTTP 402.
