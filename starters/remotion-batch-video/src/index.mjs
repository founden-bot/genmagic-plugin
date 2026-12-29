import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export const DEFAULT_BASE_URL = "https://genmagic.co/api/v1";
export const CLIENT_HEADER = "remotion-genmagic/1.1.0";

export const RECOMMENDED_MODELS = Object.freeze({
  videoFast: "meta/muse-video-2",
  videoVeo: "google/veo-3.1-lite",
  videoBudget: "bytedance/seedance-2.0-mini",
  videoLong: "alibaba/happywan",
  videoCinema: "bytedance/seedance-2.6",
  imagePro: "google/gemini-nano-banana-3",
  imageFast: "meta/muse-image-2",
  removeBackground: "recraft/remove-background",
  speech: "openai/gpt-audio-mini",
  music: "google/lyria-4",
});

export class GenMagicRemotionError extends Error {
  constructor(message, { status = 0, code = "genmagic_error", payUrl = null, autoTopUpUrl = null, raw = null } = {}) {
    super(message);
    this.name = "GenMagicRemotionError";
    this.status = status;
    this.code = code;
    this.payUrl = payUrl;
    this.autoTopUpUrl = autoTopUpUrl;
    this.raw = raw;
  }
}

export function resolveApiKey(explicitKey) {
  const key = (explicitKey || process.env.GENMAGIC_API_KEY || "").trim();
  if (!key) {
    throw new GenMagicRemotionError(
      "Missing GENMAGIC_API_KEY. Create one at https://genmagic.co/get-api-key (starts with $5 pay-as-you-go credit, no subscription, optional Auto Top-Up).",
      { status: 401, code: "missing_api_key" },
    );
  }
  return key;
}

export function assetCacheKey(kind, payload) {
  const stable = JSON.stringify(payload, Object.keys(payload).sort());
  const hash = createHash("sha256").update(`${kind}:${stable}`).digest("hex").slice(0, 16);
  return `${kind}-${hash}`;
}

async function fileExists(filePath) {
  try {
    const info = await stat(filePath);
    return info.size > 0;
  } catch {
    return false;
  }
}

function buildHeaders(apiKey, extra = {}) {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "X-GenMagic-Client": CLIENT_HEADER,
    ...extra,
  };
}

async function apiJson(baseUrl, apiKey, route, init = {}, fetchImpl = fetch) {
  const url = `${baseUrl.replace(/\/$/, "")}${route}`;
  const res = await fetchImpl(url, {
    ...init,
    headers: buildHeaders(apiKey, init.headers),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  if (!res.ok) {
    const err = json?.error || {};
    const msg = err.message || `GenMagic API returned HTTP ${res.status}`;
    throw new GenMagicRemotionError(msg, {
      status: res.status,
      code: err.code || `http_${res.status}`,
      payUrl: err.pay_url || null,
      autoTopUpUrl: err.auto_top_up_url || null,
      raw: json || text,
    });
  }
  return json;
}

async function downloadToFile(url, destPath, fetchImpl = fetch) {
  await mkdir(path.dirname(destPath), { recursive: true });
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new GenMagicRemotionError(`Failed to download generated asset (HTTP ${res.status})`, {
      status: res.status,
      code: "asset_download_failed",
    });
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buf);
  return destPath;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check remaining credit balance, 24h spend, Auto Top-Up status, and instant $5 top-up URL.
 */
export async function checkUsage(opts = {}) {
  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  return apiJson(baseUrl, apiKey, "/usage", { method: "GET" }, opts.fetch);
}

/**
 * Quote exact USD / cent cost before spending ($0 dry-run via POST /api/v1/estimate).
 */
export async function estimateCost(params, opts = {}) {
  if (!params?.model) {
    throw new GenMagicRemotionError("estimateCost requires a model id.", { code: "invalid_model" });
  }
  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const body = {
    model: params.model,
    ...(params.duration !== undefined ? { duration: params.duration } : {}),
    ...(params.resolution ? { resolution: params.resolution } : {}),
    ...(params.generate_audio !== undefined ? { generate_audio: params.generate_audio } : {}),
    ...(params.count !== undefined ? { count: params.count } : {}),
    ...(params.size ? { size: params.size } : {}),
    ...(params.quality ? { quality: params.quality } : {}),
  };
  return apiJson(baseUrl, apiKey, "/estimate", { method: "POST", body: JSON.stringify(body) }, opts.fetch);
}

/**
 * Plan a consistent-character multi-scene storyboard (POST /api/v1/storyboards).
 */
export async function createStoryboard(params, opts = {}) {
  if (!params?.brief && !params?.prompt) {
    throw new GenMagicRemotionError("createStoryboard requires a brief or prompt.", { code: "invalid_prompt" });
  }
  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  return apiJson(baseUrl, apiKey, "/storyboards", { method: "POST", body: JSON.stringify(params) }, opts.fetch);
}

/**
 * Stitch finished MP4 clip URLs into one video with optional voiceover and captions (POST /api/v1/videos/join, $0).
 * If `opts.outDir` or `opts.download` is set, saves the joined MP4 locally for Remotion `staticFile()`.
 */
export async function joinClips(params, opts = {}) {
  if (!Array.isArray(params?.clips) || params.clips.length < 2) {
    throw new GenMagicRemotionError("joinClips requires at least 2 clip URLs in params.clips.", { code: "invalid_clips" });
  }
  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const result = await apiJson(
    baseUrl,
    apiKey,
    "/videos/join",
    { method: "POST", body: JSON.stringify(params) },
    fetchImpl,
  );
  const outputUrl = result?.url || result?.output_url || null;
  if (outputUrl && (opts.download || opts.outDir || opts.filename)) {
    const outDir = opts.outDir || path.resolve(process.cwd(), "public/genmagic");
    const filename = opts.filename || `${assetCacheKey("joined", { clips: params.clips, voiceover: params.voiceover_url || null })}.mp4`;
    const filePath = path.join(outDir, filename);
    await downloadToFile(outputUrl, filePath, fetchImpl);
    return { ...result, url: outputUrl, filePath, staticPath: `genmagic/${filename}` };
  }
  return { ...result, url: outputUrl };
}

/**
 * List live GenMagic models (video, image, audio, text) with real-time per-second/per-asset pricing.
 */
export async function listModels(opts = {}) {
  const baseUrl = (opts.baseUrl || DEFAULT_BASE_URL).replace(/\/$/, "");
  const query = opts.category ? `?category=${encodeURIComponent(opts.category)}` : "";
  const fetchImpl = opts.fetch || fetch;
  const res = await fetchImpl(`${baseUrl}/models${query}`, {
    headers: { "X-GenMagic-Client": CLIENT_HEADER },
  });
  if (!res.ok) {
    throw new GenMagicRemotionError(`Failed to fetch models (HTTP ${res.status})`, {
      status: res.status,
      code: "models_fetch_failed",
    });
  }
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

/**
 * Generate an AI video clip (Muse Video 2, Veo 3.1 Lite, Wan 3.0, HappyWan, Seedance 2.6)
 * and cache the resulting MP4 in `public/genmagic/` so Remotion re-renders never double-charge.
 */
export async function generateVideoAsset(params, opts = {}) {
  if (!params?.prompt) {
    throw new GenMagicRemotionError("generateVideoAsset requires a non-empty prompt.", { code: "invalid_prompt" });
  }
  const cachePayload = {
    model: params.model || RECOMMENDED_MODELS.videoFast,
    prompt: params.prompt,
    duration: params.duration ?? 5,
    resolution: params.resolution || "720p",
    ...(params.aspect_ratio ? { aspect_ratio: params.aspect_ratio } : {}),
    ...(params.generate_audio !== undefined ? { generate_audio: params.generate_audio } : {}),
    ...(params.image ? { image: params.image } : {}),
  };
  const payload = {
    ...cachePayload,
    ...(params.customer ? { customer: params.customer } : {}),
    ...(params.webhook_url ? { webhook_url: params.webhook_url } : {}),
    ...(params.max_cost_cents !== undefined ? { max_cost_cents: params.max_cost_cents } : {}),
    ...(params.fallback_model ? { fallback_model: params.fallback_model } : {}),
  };

  const outDir = opts.outDir || path.resolve(process.cwd(), "public/genmagic");
  const filename = opts.filename || `${assetCacheKey("video", cachePayload)}.mp4`;
  const filePath = path.join(outDir, filename);
  const staticPath = `genmagic/${filename}`;

  if (!opts.force && (await fileExists(filePath))) {
    return { cached: true, filePath, staticPath, url: null, model: payload.model, jobId: null };
  }

  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const submitted = await apiJson(
    baseUrl,
    apiKey,
    "/videos",
    { method: "POST", body: JSON.stringify(payload) },
    fetchImpl,
  );

  const jobId = submitted?.id;
  if (!jobId) {
    throw new GenMagicRemotionError("Video API did not return a job id.", { raw: submitted });
  }

  const pollIntervalMs = opts.pollIntervalMs ?? 5000;
  const timeoutMs = opts.timeoutMs ?? 6 * 60_000;
  const deadline = Date.now() + timeoutMs;

  let current = submitted;
  while (current.status !== "completed") {
    if (current.status === "failed" || current.status === "cancelled" || current.status === "expired") {
      throw new GenMagicRemotionError(current.error || `Video job ${jobId} ${current.status}.`, {
        code: "video_failed",
        raw: current,
      });
    }
    if (Date.now() >= deadline) {
      throw new GenMagicRemotionError(`Timed out waiting for video job ${jobId}.`, {
        code: "video_timeout",
        raw: current,
      });
    }
    await sleep(pollIntervalMs);
    current = await apiJson(baseUrl, apiKey, `/videos/${encodeURIComponent(jobId)}`, { method: "GET" }, fetchImpl);
  }

  const assetUrl = current.url || current.output_url;
  if (!assetUrl) {
    throw new GenMagicRemotionError(`Video job ${jobId} completed without a download URL.`, { raw: current });
  }

  await downloadToFile(assetUrl, filePath, fetchImpl);
  return { cached: false, filePath, staticPath, url: assetUrl, model: payload.model, jobId };
}

/**
 * Generate an AI image (Nano Banana 3, Muse Image 2, Recraft Remove Background) and cache it in `public/genmagic/`.
 */
export async function generateImageAsset(params, opts = {}) {
  if (!params?.prompt && params?.model !== RECOMMENDED_MODELS.removeBackground) {
    throw new GenMagicRemotionError("generateImageAsset requires a prompt.", { code: "invalid_prompt" });
  }
  const cachePayload = {
    model: params.model || RECOMMENDED_MODELS.imagePro,
    ...(params.prompt ? { prompt: params.prompt } : {}),
    ...(params.size ? { size: params.size } : {}),
    ...(params.aspect_ratio ? { aspect_ratio: params.aspect_ratio } : {}),
    ...(params.image ? { image: params.image } : {}),
  };
  const payload = {
    ...cachePayload,
    ...(params.customer ? { customer: params.customer } : {}),
    ...(params.max_cost_cents !== undefined ? { max_cost_cents: params.max_cost_cents } : {}),
  };

  const outDir = opts.outDir || path.resolve(process.cwd(), "public/genmagic");
  const filename = opts.filename || `${assetCacheKey("image", cachePayload)}.png`;
  const filePath = path.join(outDir, filename);
  const staticPath = `genmagic/${filename}`;

  if (!opts.force && (await fileExists(filePath))) {
    return { cached: true, filePath, staticPath, url: null, model: payload.model };
  }

  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const result = await apiJson(
    baseUrl,
    apiKey,
    "/images/generations",
    { method: "POST", body: JSON.stringify(payload) },
    fetchImpl,
  );
  const first = Array.isArray(result?.data) ? result.data[0] : null;
  if (first?.url) {
    await downloadToFile(first.url, filePath, fetchImpl);
    return { cached: false, filePath, staticPath, url: first.url, model: payload.model };
  }
  if (first?.b64_json) {
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, Buffer.from(first.b64_json, "base64"));
    return { cached: false, filePath, staticPath, url: null, model: payload.model };
  }
  throw new GenMagicRemotionError("Image API returned no image URL or base64 payload.", { raw: result });
}

/**
 * Generate AI narration/voiceover (`openai/gpt-audio-mini` at ~$0.00585/min) into `public/genmagic/`.
 */
export async function generateVoiceoverAsset(params, opts = {}) {
  const input = (params?.input || params?.text || "").trim();
  if (!input) {
    throw new GenMagicRemotionError("generateVoiceoverAsset requires input text.", { code: "invalid_input" });
  }
  const payload = {
    model: params.model || RECOMMENDED_MODELS.speech,
    input,
    voice: params.voice || "alloy",
    response_format: params.response_format || "mp3",
  };

  const ext = payload.response_format === "wav" ? "wav" : "mp3";
  const outDir = opts.outDir || path.resolve(process.cwd(), "public/genmagic");
  const filename = opts.filename || `${assetCacheKey("voice", payload)}.${ext}`;
  const filePath = path.join(outDir, filename);
  const staticPath = `genmagic/${filename}`;

  if (!opts.force && (await fileExists(filePath))) {
    return { cached: true, filePath, staticPath, model: payload.model };
  }

  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const res = await fetchImpl(`${baseUrl.replace(/\/$/, "")}/audio/speech`, {
    method: "POST",
    headers: buildHeaders(apiKey),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const rawText = await res.text();
    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }
    throw new GenMagicRemotionError(parsed?.error?.message || `Speech API returned HTTP ${res.status}`, {
      status: res.status,
      code: parsed?.error?.code || `http_${res.status}`,
      payUrl: parsed?.error?.pay_url || null,
      raw: parsed || rawText,
    });
  }
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, Buffer.from(await res.arrayBuffer()));
  return { cached: false, filePath, staticPath, model: payload.model };
}

/**
 * Generate an original background music track (`google/lyria-4` at $0.15/song) into `public/genmagic/`.
 */
export async function generateMusicAsset(params, opts = {}) {
  if (!params?.prompt) {
    throw new GenMagicRemotionError("generateMusicAsset requires a prompt.", { code: "invalid_prompt" });
  }
  const payload = {
    model: params.model || RECOMMENDED_MODELS.music,
    prompt: params.prompt,
    ...(params.instrumental !== undefined ? { instrumental: params.instrumental } : {}),
  };

  const outDir = opts.outDir || path.resolve(process.cwd(), "public/genmagic");
  const filename = opts.filename || `${assetCacheKey("music", payload)}.mp3`;
  const filePath = path.join(outDir, filename);
  const staticPath = `genmagic/${filename}`;

  if (!opts.force && (await fileExists(filePath))) {
    return { cached: true, filePath, staticPath, url: null, model: payload.model };
  }

  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const result = await apiJson(
    baseUrl,
    apiKey,
    "/audio/music",
    { method: "POST", body: JSON.stringify(payload) },
    fetchImpl,
  );
  const assetUrl = result?.url || result?.data?.[0]?.url;
  if (!assetUrl) {
    throw new GenMagicRemotionError("Music API did not return an audio URL.", { raw: result });
  }
  await downloadToFile(assetUrl, filePath, fetchImpl);
  return { cached: false, filePath, staticPath, url: assetUrl, model: payload.model };
}

/**
 * Submit or dry-run estimate a Batch Video & Image job (`POST /api/v1/batches`, up to 100 items)
 * with optional `estimate_only` and `max_total_cents` spend cap.
 */
export async function renderBatchAssets(batchSpec, opts = {}) {
  if (!Array.isArray(batchSpec?.items) || batchSpec.items.length === 0) {
    throw new GenMagicRemotionError("renderBatchAssets requires a non-empty items array.", { code: "invalid_items" });
  }
  const apiKey = resolveApiKey(opts.apiKey);
  const baseUrl = opts.baseUrl || DEFAULT_BASE_URL;
  const fetchImpl = opts.fetch || fetch;
  const body = {
    items: batchSpec.items,
    ...(batchSpec.estimate_only !== undefined ? { estimate_only: batchSpec.estimate_only } : {}),
    ...(batchSpec.max_total_cents !== undefined ? { max_total_cents: batchSpec.max_total_cents } : {}),
    ...(batchSpec.webhook_url ? { webhook_url: batchSpec.webhook_url } : {}),
    ...(batchSpec.customer ? { customer: batchSpec.customer } : {}),
  };
  return apiJson(baseUrl, apiKey, "/batches", { method: "POST", body: JSON.stringify(body) }, fetchImpl);
}

/**
 * Read a Remotion scene manifest JSON and sync all missing B-roll videos, images, voiceovers,
 * and music tracks into `public/genmagic/`, writing `manifest.resolved.json` for Remotion inputProps.
 */
export async function syncSceneManifest(manifestPath, opts = {}) {
  const raw = JSON.parse(await readFile(manifestPath, "utf8"));
  const outDir = opts.outDir || path.resolve(path.dirname(manifestPath), "public/genmagic");
  const resolved = { ...raw, assets: {} };

  for (const [id, item] of Object.entries(raw.assets || {})) {
    const kind = item.kind || "video";
    if (kind === "video") {
      resolved.assets[id] = await generateVideoAsset(item, { ...opts, outDir });
    } else if (kind === "image") {
      resolved.assets[id] = await generateImageAsset(item, { ...opts, outDir });
    } else if (kind === "voice" || kind === "speech") {
      resolved.assets[id] = await generateVoiceoverAsset(item, { ...opts, outDir });
    } else if (kind === "music") {
      resolved.assets[id] = await generateMusicAsset(item, { ...opts, outDir });
    } else {
      throw new GenMagicRemotionError(`Unknown asset kind "${kind}" for "${id}".`, { code: "invalid_kind" });
    }
  }
  return resolved;
}
