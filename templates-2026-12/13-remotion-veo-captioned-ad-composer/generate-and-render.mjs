#!/usr/bin/env node
/**
 * Remotion + GenMagic Veo 3.1 Captioned Social Ad Composer.
 * Fetches a Veo 3.1 Lite clip + TTS voiceover via GENMAGIC_API_KEY and writes remotion-props.json
 * ready for: npx remotion render CaptionedAd out/ad.mp4 --props=remotion-props.json
 *
 * Get an instant API key ($0.50 free): https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=13-remotion-veo-captioned-ad-composer
 */
import { writeFileSync } from "node:fs";

const API_KEY = process.env.GENMAGIC_API_KEY;
if (!API_KEY) {
  console.error("Missing GENMAGIC_API_KEY. Create one at https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=13-remotion-veo-captioned-ad-composer");
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
  "X-GenMagic-Client": "remotion-template/1.0",
};

export async function generateAdAssets({ prompt, caption }) {
  const start = await fetch("https://genmagic.co/api/v1/videos", {
    method: "POST",
    headers,
    body: JSON.stringify({ model: "google/veo-3.1-lite", prompt, aspect_ratio: "9:16", duration: 6, sound: true }),
  }).then((r) => r.json());

  let job = start;
  while (job.status && !["completed", "failed"].includes(job.status)) {
    await new Promise((r) => setTimeout(r, 4000));
    job = await fetch(`https://genmagic.co/api/v1/videos/${job.id}`, { headers }).then((r) => r.json());
  }
  const props = { videoUrl: job.output_url, caption, costCents: job.cost_cents ?? null, fps: 30, width: 1080, height: 1920 };
  writeFileSync("remotion-props.json", JSON.stringify(props, null, 2));
  return props;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  generateAdAssets({
    prompt: process.argv[2] || "Vertical 9:16 studio shot of sleek wireless headphones rotating in dramatic rim light",
    caption: process.argv[3] || "Studio sound. Zero cables.",
  }).then((p) => console.log("Wrote remotion-props.json:", p));
}
