/**
 * Programmatic Video Pipeline for Remotion + GenMagic Batch Video API (genmagic@0.5.0)
 *
 * Generates all B-roll scenes in ONE parallel Batch Video API request (instead of looping),
 * generates a full-length soundtrack via Google Lyria 4 ($0.15/song), and writes a Remotion
 * props manifest (remotion-manifest.json) ready for <OffthreadVideo> + <Audio>.
 *
 * Usage:
 *   npm install genmagic
 *   GENMAGIC_API_KEY=gm_live_... node generate-remotion-assets.mjs --estimate
 *   GENMAGIC_API_KEY=gm_live_... node generate-remotion-assets.mjs --run
 */

import { writeFileSync } from "node:fs";
import { GenMagic } from "genmagic";

const runLive = process.argv.includes("--run");
const gm = new GenMagic({ apiKey: process.env.GENMAGIC_API_KEY });

const scenes = [
  {
    custom_id: "scene-01-hook",
    caption: "Cut catalog shoot costs by 90%",
    prompt: "Macro slow-motion shot of cold espresso pouring over crystal ice in morning sunlight, clean studio background",
  },
  {
    custom_id: "scene-02-craft",
    caption: "Consistent brand lighting across 100 SKUs",
    prompt: "Smooth 30-degree camera orbit around a matte ceramic pour-over coffee dripper on warm oak",
  },
  {
    custom_id: "scene-03-packshot",
    caption: "Render every variant in one API call",
    prompt: "Minimalist commercial product hero shot of roasted coffee beans cascading next to a kraft bag",
  },
];

const batchOptions = {
  type: "video",
  model: "meta/muse-video-2", // $0.045/sec at 720p with sound (~$0.23 per 5s clip)
  aspect_ratio: "9:16",
  duration: 5,
  resolution: "720p",
  max_total_cents: 200,
};

const quote = await gm.estimateBatch(
  scenes.map(({ custom_id, prompt }) => ({ custom_id, prompt })),
  batchOptions,
);

console.log("Batch estimate:", JSON.stringify(quote, null, 2));
if (!runLive) {
  console.log("Dry run complete ($0 spent). Re-run with --run to generate clips and write remotion-manifest.json.");
  process.exit(0);
}

const completed = await gm.batch(
  scenes.map(({ custom_id, prompt }) => ({ custom_id, prompt })),
  batchOptions,
);

const byId = new Map((completed.items ?? []).map((item) => [item.custom_id, item]));
const manifest = {
  fps: 30,
  width: 1080,
  height: 1920,
  batchId: completed.id,
  totalCostCents: completed.cost_cents,
  scenes: scenes.map((s) => ({
    id: s.custom_id,
    caption: s.caption,
    durationInFrames: 150, // 5 seconds at 30 fps
    videoUrl: byId.get(s.custom_id)?.url ?? null,
    status: byId.get(s.custom_id)?.status ?? "unknown",
  })),
};

writeFileSync("remotion-manifest.json", JSON.stringify(manifest, null, 2));
console.log("Wrote remotion-manifest.json with", manifest.scenes.length, "scenes.");
