#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  checkUsage,
  createStoryboard,
  estimateCost,
  joinClips,
  listModels,
  renderBatchAssets,
  syncSceneManifest,
} from "../src/index.mjs";

const [cmd, arg, arg2, arg3] = process.argv.slice(2);

function printHelp() {
  console.log(`remotion-genmagic CLI

Usage:
  remotion-genmagic models [video|image|audio|text]       List live models and USD pricing
  remotion-genmagic usage                                 Check credit balance & Auto Top-Up status
  remotion-genmagic quote <model> [seconds] [count]       $0 dry-run quote via POST /api/v1/estimate
  remotion-genmagic estimate <batch.json>                 Dry-run cost estimate for a batch (estimate_only: true)
  remotion-genmagic storyboard <brief.json>               Plan consistent multi-scene storyboard (/api/v1/storyboards)
  remotion-genmagic join <join.json>                      Free MP4 clip join + optional voiceover (/api/v1/videos/join)
  remotion-genmagic sync <scenes.json>                    Generate & cache missing assets into public/genmagic/

Environment:
  GENMAGIC_API_KEY   Create a key at https://genmagic.co/get-api-key ($5 pay-as-you-go, no subscription)
`);
}

async function main() {
  if (!cmd || cmd === "-h" || cmd === "--help") {
    printHelp();
    return;
  }
  if (cmd === "models") {
    const models = await listModels({ category: arg });
    for (const m of models.slice(0, 25)) {
      const est = m.pricing?.est_per_generation_usd ?? m.pricing?.usd_per_unit ?? "";
      console.log(`${m.id}\t${m.category || ""}\t$${est}`);
    }
    console.log(`\nTotal returned: ${models.length}`);
    return;
  }
  if (cmd === "usage") {
    const u = await checkUsage();
    console.log(JSON.stringify(u, null, 2));
    return;
  }
  if (cmd === "quote") {
    if (!arg) throw new Error("Pass a model id: remotion-genmagic quote meta/muse-video-2 5 10");
    const res = await estimateCost({
      model: arg,
      ...(arg2 ? { duration: Number(arg2) } : {}),
      ...(arg3 ? { count: Number(arg3) } : {}),
    });
    console.log(JSON.stringify(res, null, 2));
    return;
  }
  if (cmd === "estimate") {
    if (!arg) throw new Error("Pass a JSON batch file: remotion-genmagic estimate batch.json");
    const spec = JSON.parse(await readFile(path.resolve(arg), "utf8"));
    const res = await renderBatchAssets({ ...spec, estimate_only: true });
    console.log(JSON.stringify(res, null, 2));
    return;
  }
  if (cmd === "storyboard") {
    if (!arg) throw new Error("Pass a storyboard JSON file: remotion-genmagic storyboard brief.json");
    const spec = JSON.parse(await readFile(path.resolve(arg), "utf8"));
    const res = await createStoryboard(spec);
    console.log(JSON.stringify(res, null, 2));
    return;
  }
  if (cmd === "join") {
    if (!arg) throw new Error("Pass a join JSON file: remotion-genmagic join join.json");
    const spec = JSON.parse(await readFile(path.resolve(arg), "utf8"));
    const res = await joinClips(spec);
    console.log(JSON.stringify(res, null, 2));
    return;
  }
  if (cmd === "sync") {
    if (!arg) throw new Error("Pass a scene manifest JSON: remotion-genmagic sync scenes.json");
    const resolved = await syncSceneManifest(path.resolve(arg));
    const outPath = path.resolve(arg).replace(/\.json$/i, ".resolved.json");
    await writeFile(outPath, JSON.stringify(resolved, null, 2));
    console.log(`Synced assets and wrote ${outPath}`);
    return;
  }
  throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error(err?.message || String(err));
  if (err?.payUrl) console.error(`Top up ($5 pay-as-you-go, no subscription): ${err.payUrl}`);
  if (err?.autoTopUpUrl) console.error(`Enable Auto Top-Up ($0 now): ${err.autoTopUpUrl}`);
  process.exit(1);
});
