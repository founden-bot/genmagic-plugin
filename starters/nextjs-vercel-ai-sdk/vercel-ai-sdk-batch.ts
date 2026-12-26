// Next.js + Vercel AI SDK (genmagic-ai-provider@0.2.1): generate storyboards + batch video clips
// Install: npm install ai genmagic genmagic-ai-provider

import { generateText } from "ai";
import { createGenMagic } from "genmagic-ai-provider";
import { GenMagic } from "genmagic";

const genmagicProvider = createGenMagic({ apiKey: process.env.GENMAGIC_API_KEY });
const gm = new GenMagic({ apiKey: process.env.GENMAGIC_API_KEY });

export async function runCampaignPipeline(productBrief: string, dryRun = true) {
  // 1. Write 4 vertical ad shot prompts using any text model on the same GenMagic balance
  const { text } = await generateText({
    model: genmagicProvider("google/gemini-2.5-flash"),
    prompt: `Write a JSON array of 4 concise 5-second vertical product video prompts for: ${productBrief}. Return JSON only: [{"custom_id":"hook-1","prompt":"..."}]`,
  });

  const items = JSON.parse(text.replace(/```json|```/g, "").trim());

  // 2. Price the entire batch before spending credit
  const quote = await gm.estimateBatch(items, {
    type: "video",
    model: "bytedance/seedance-2.6-flash",
    aspect_ratio: "9:16",
    duration: 5,
    resolution: "720p",
    generate_audio: true,
    max_total_cents: 300,
  });

  if (dryRun || !quote.covered) {
    return { mode: "estimate", quote, items };
  }

  // 3. Submit once; GenMagic renders up to 100 clips in parallel and posts one signed webhook
  const batch = await gm.createBatch(items, {
    type: "video",
    model: "bytedance/seedance-2.6-flash",
    aspect_ratio: "9:16",
    duration: 5,
    resolution: "720p",
    generate_audio: true,
    max_total_cents: 300,
  });

  return { mode: "started", batch, quote };
}
