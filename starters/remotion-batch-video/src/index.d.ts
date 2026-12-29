export const DEFAULT_BASE_URL: string;
export const CLIENT_HEADER: string;

export const RECOMMENDED_MODELS: Readonly<{
  videoFast: string;
  videoVeo: string;
  videoBudget: string;
  videoLong: string;
  videoCinema: string;
  imagePro: string;
  imageFast: string;
  removeBackground: string;
  speech: string;
  music: string;
}>;

export interface ClientOptions {
  apiKey?: string;
  baseUrl?: string;
  outDir?: string;
  filename?: string;
  force?: boolean;
  pollIntervalMs?: number;
  timeoutMs?: number;
  fetch?: typeof fetch;
}

export interface VideoAssetParams {
  prompt: string;
  model?: string;
  duration?: number;
  resolution?: string;
  aspect_ratio?: string;
  generate_audio?: boolean;
  image?: string;
  customer?: string;
  webhook_url?: string;
  max_cost_cents?: number;
  fallback_model?: string;
}

export interface ImageAssetParams {
  prompt?: string;
  model?: string;
  size?: string;
  aspect_ratio?: string;
  image?: string;
  customer?: string;
  max_cost_cents?: number;
}

export interface EstimateParams {
  model: string;
  duration?: number;
  resolution?: string;
  generate_audio?: boolean;
  count?: number;
  size?: string;
  quality?: string;
}

export interface JoinClipsParams {
  clips: string[];
  voiceover_url?: string;
  captions?: boolean;
  [key: string]: unknown;
}

export interface VoiceoverAssetParams {
  input?: string;
  text?: string;
  model?: string;
  voice?: string;
  response_format?: "mp3" | "wav";
}

export interface MusicAssetParams {
  prompt: string;
  model?: string;
  instrumental?: boolean;
}

export interface BatchSpec {
  items: Array<Record<string, unknown>>;
  estimate_only?: boolean;
  max_total_cents?: number;
  webhook_url?: string;
  customer?: string;
}

export class GenMagicRemotionError extends Error {
  status: number;
  code: string;
  payUrl: string | null;
  autoTopUpUrl: string | null;
  raw: unknown;
}

export function resolveApiKey(explicitKey?: string): string;
export function assetCacheKey(kind: string, payload: Record<string, unknown>): string;
export function checkUsage(opts?: ClientOptions): Promise<Record<string, unknown>>;
export function estimateCost(params: EstimateParams, opts?: ClientOptions): Promise<Record<string, unknown>>;
export function createStoryboard(params: Record<string, unknown>, opts?: ClientOptions): Promise<Record<string, unknown>>;
export function joinClips(
  params: JoinClipsParams,
  opts?: ClientOptions & { download?: boolean },
): Promise<Record<string, unknown> & { url: string | null; filePath?: string; staticPath?: string }>;
export function listModels(opts?: ClientOptions & { category?: "video" | "image" | "audio" | "text" }): Promise<Array<Record<string, unknown>>>;
export function generateVideoAsset(
  params: VideoAssetParams,
  opts?: ClientOptions,
): Promise<{ cached: boolean; filePath: string; staticPath: string; url: string | null; model: string; jobId: string | null }>;
export function generateImageAsset(
  params: ImageAssetParams,
  opts?: ClientOptions,
): Promise<{ cached: boolean; filePath: string; staticPath: string; url: string | null; model: string }>;
export function generateVoiceoverAsset(
  params: VoiceoverAssetParams,
  opts?: ClientOptions,
): Promise<{ cached: boolean; filePath: string; staticPath: string; model: string }>;
export function generateMusicAsset(
  params: MusicAssetParams,
  opts?: ClientOptions,
): Promise<{ cached: boolean; filePath: string; staticPath: string; url: string | null; model: string }>;
export function renderBatchAssets(batchSpec: BatchSpec, opts?: ClientOptions): Promise<Record<string, unknown>>;
export function syncSceneManifest(manifestPath: string, opts?: ClientOptions): Promise<Record<string, unknown>>;
