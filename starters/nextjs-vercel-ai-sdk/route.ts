// Next.js App Router route: POST /api/batch-video
// Uses genmagic@0.5.0 + genmagic-ai-provider@0.2.1 with pre-flight cost quoting (estimate_only)
// and a server-side spend cap (max_total_cents) so indie AI apps never burn runaway GPU bills.

import { GenMagic } from "genmagic";

const gm = new GenMagic({ apiKey: process.env.GENMAGIC_API_KEY });

export interface BatchJobPayload {
  items: Array<{ custom_id: string; prompt: string; image?: string }>;
  model?: string;
  aspectRatio?: "9:16" | "16:9" | "1:1";
  duration?: number;
  resolution?: "480p" | "720p" | "1080p";
  generateAudio?: boolean;
  maxTotalCents?: number;
  estimateOnly?: boolean;
  webhookUrl?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as BatchJobPayload;
  const options = {
    type: "video" as const,
    model: body.model ?? "alibaba/wan-3.0",
    aspect_ratio: body.aspectRatio ?? "9:16",
    duration: body.duration ?? 5,
    resolution: body.resolution ?? "720p",
    generate_audio: body.generateAudio ?? true,
    max_total_cents: body.maxTotalCents ?? 500,
    ...(body.webhookUrl ? { webhook_url: body.webhookUrl } : {}),
  };

  if (body.estimateOnly) {
    const estimate = await gm.estimateBatch(body.items, options);
    return Response.json(estimate);
  }

  // Up to 12 items per batch on pay-as-you-go, or up to 100 items on any monthly plan (Pro/Studio/Team).
  // Failed clips are retried once automatically and billed $0 if they still fail.
  const batch = await gm.createBatch(body.items, options);
  return Response.json(batch, { status: 202 });
}
