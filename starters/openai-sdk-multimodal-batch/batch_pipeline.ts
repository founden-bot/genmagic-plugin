/**
 * OpenAI SDK + GenMagic Batch Video & Image Pipeline (TypeScript).
 *
 * Usage:
 *   export GENMAGIC_API_KEY="gm_..."
 *   npx tsx batch_pipeline.ts --dry-run
 */
import crypto from "node:crypto";
import OpenAI from "openai";

const BASE_URL = "https://genmagic.co/api/v1";

async function main() {
  const apiKey = process.env.GENMAGIC_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key");
  }
  const dryRun = process.argv.includes("--dry-run");

  // 1. Standard OpenAI client pointed at GenMagic works for text + images
  const openai = new OpenAI({ apiKey, baseURL: BASE_URL });
  const models = await openai.models.list();
  console.log(`Connected to GenMagic (${models.data.length} live models).`);

  const basePayload = {
    name: "Commercial product hooks",
    type: "video" as const,
    model: "meta/muse-video-2",
    aspect_ratio: "9:16",
    max_total_cents: 200,
    items: [
      { label: "sku-01", prompt: "Sunlit terracotta skincare bottle on travertine stone, subtle water ripples, clean studio ad" },
      { label: "sku-02", prompt: "Matte ceramic pour-over coffee kettle pouring hot water in slow motion, editorial lighting" },
    ],
  };

  // 2. Dry-run quote ($0)
  const quoteRes = await fetch(`${BASE_URL}/batches`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ...basePayload, estimate_only: true }),
  });
  const quote = await quoteRes.json();
  if (!quoteRes.ok) throw new Error(JSON.stringify(quote));
  console.log("Dry-run quote:", quote);
  if (dryRun) return;

  // 3. Submit batch with Idempotency-Key
  const startRes = await fetch(`${BASE_URL}/batches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `ts-batch-${crypto.randomBytes(6).toString("hex")}`,
    },
    body: JSON.stringify({ ...basePayload, estimate_only: false }),
  });
  const started = await startRes.json();
  if (!startRes.ok) throw new Error(JSON.stringify(started));
  console.log("Batch accepted:", started.id, started.status_url);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
