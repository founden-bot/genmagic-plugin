#!/usr/bin/env node
/**
 * Live Cost-Per-Generation & Batch-Plan ROI Calculator for GenMagic (zero API key required).
 * Reads live model pricing directly from https://genmagic.co/api/v1/models and compares
 * per-second, per-5s-clip, per-100-clip batch cost, and Monthly Plan capacity.
 *
 * Usage:
 *   node scripts/live-cost-matrix.mjs
 *   node scripts/live-cost-matrix.mjs --seconds 6 --clips 100 --json
 */

const args = process.argv.slice(2);
const numFlag = (flag, fallback) => {
  const idx = args.indexOf(flag);
  const val = idx >= 0 ? Number(args[idx + 1]) : NaN;
  return Number.isFinite(val) && val > 0 ? val : fallback;
};
const seconds = numFlag("--seconds", 5);
const clips = numFlag("--clips", 100);
const asJson = args.includes("--json");

const FEATURED_VIDEO = [
  "bytedance/seedance-2.0-mini",
  "meta/muse-video-2",
  "alibaba/wan-3.0",
  "google/veo-3.1-lite",
  "kwaivgi/kling-v4.5-preview",
  "bytedance/seedance-2.6-flash",
  "bytedance/seedance-2.6",
  "google/veo-3.1-fast",
  "google/veo-3.1",
];

const FEATURED_IMAGE = [
  "recraft/recraft-v4.1-flash",
  "black-forest-labs/flux-3-image-klein",
  "meta/muse-image-2",
  "recraft/remove-background",
  "black-forest-labs/flux-3-1-image",
  "google/gemini-nano-banana-3",
  "openai/gpt-image-2.6-sunburst",
  "recraft/recraft-v4.1-vector",
  "google/gemini-3-pro-image",
];

const PLANS = [
  { name: "Pro", monthlyUsd: 18, creditUsd: 20, batchLimit: 100 },
  { name: "Studio", monthlyUsd: 49, creditUsd: 55, batchLimit: 100 },
  { name: "Team & Agency", monthlyUsd: 149, creditUsd: 167, batchLimit: 100 },
];

const res = await fetch("https://genmagic.co/api/v1/models", {
  headers: { Accept: "application/json", "X-GenMagic-Client": "genmagic-batch-starters/1.0.0" },
});
if (!res.ok) throw new Error(`Catalog fetch failed with HTTP ${res.status}`);
const payload = await res.json();
const all = payload.data ?? payload.models ?? [];
const byId = new Map(all.map((m) => [m.id, m]));

const videoRows = [];
for (const id of FEATURED_VIDEO) {
  const m = byId.get(id);
  const video = m?.pricing?.video;
  if (!m || !video) continue;
  const rates = video.usd_per_second_with_audio ?? video.usd_per_second ?? {};
  const durs = video.durations_seconds ?? [];
  const usedSeconds = durs.length && !durs.includes(seconds) ? durs.find((d) => d >= seconds) ?? durs[0] : seconds;
  for (const [resolution, perSec] of Object.entries(rates)) {
    const clipUsd = perSec * usedSeconds;
    videoRows.push({
      id,
      name: m.name,
      resolution,
      seconds: usedSeconds,
      usdPerSecond: Number(perSec.toFixed(4)),
      usdPerClip: Number(clipUsd.toFixed(3)),
      batchUsd: Number((clipUsd * clips).toFixed(2)),
      proClipsPerMonth: Math.floor(PLANS[0].creditUsd / clipUsd),
      studioClipsPerMonth: Math.floor(PLANS[1].creditUsd / clipUsd),
    });
  }
}

const imageRows = [];
for (const id of FEATURED_IMAGE) {
  const m = byId.get(id);
  const usd = m?.pricing?.usd_per_unit ?? m?.pricing?.est_per_generation_usd;
  if (!m || typeof usd !== "number") continue;
  imageRows.push({
    id,
    name: m.name,
    usdPerImage: Number(usd.toFixed(4)),
    batchUsd: Number((usd * clips).toFixed(2)),
    proImagesPerMonth: Math.floor(PLANS[0].creditUsd / usd),
  });
}

const lyria = byId.get("google/lyria-4");
const lyriaUsd = lyria?.pricing?.usd_per_unit ?? 0.15;

if (asJson) {
  console.log(
    JSON.stringify(
      {
        fetchedAt: new Date().toISOString(),
        catalogModels: all.length,
        assumptions: { seconds, clips },
        plans: PLANS,
        video: videoRows,
        image: imageRows,
        music: { id: "google/lyria-4", usdPerSong: lyriaUsd },
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

console.log(`GenMagic Live Catalog Cost Matrix (${new Date().toISOString().slice(0, 10)}, ${all.length} models)`);
console.log(`Batch size: ${clips} assets | Target clip length: ${seconds}s (snapped to model-supported duration)\n`);
console.log(`| Video Model | Res | Len | $/sec | $/clip | ${clips}-Clip Batch | Pro ($18->$20) | Studio ($49->$55) |`);
console.log("| --- | --- | --: | --: | --: | --: | --: | --: |");
for (const r of videoRows) {
  console.log(
    `| \`${r.id}\` | ${r.resolution} | ${r.seconds}s | $${r.usdPerSecond.toFixed(4)} | $${r.usdPerClip.toFixed(2)} | $${r.batchUsd.toFixed(2)} | ~${r.proClipsPerMonth} clips | ~${r.studioClipsPerMonth} clips |`,
  );
}

console.log(`\n| Image / Vector / Cutout Model | $/asset | ${clips}-Item Batch | Pro ($18->$20) |`);
console.log("| --- | --: | --: | --: |");
for (const r of imageRows) {
  console.log(
    `| \`${r.id}\` | $${r.usdPerImage.toFixed(4)} | $${r.batchUsd.toFixed(2)} | ~${r.proImagesPerMonth} assets |`,
  );
}

console.log(`\nFull-length vocal song (google/lyria-4): $${lyriaUsd.toFixed(2)}/song.`);
console.log("Get an API key ($0.50 free verified starter credit, top-ups from $5, 100-item batches on Monthly Plans):");
console.log("https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit&utm_campaign=live-cost-matrix");
