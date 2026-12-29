import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  assetCacheKey,
  checkUsage,
  createStoryboard,
  estimateCost,
  generateImageAsset,
  generateMusicAsset,
  generateVideoAsset,
  generateVoiceoverAsset,
  GenMagicRemotionError,
  joinClips,
  renderBatchAssets,
  syncSceneManifest,
} from "../src/index.mjs";

test("assetCacheKey is deterministic regardless of key order", () => {
  const a = assetCacheKey("video", { prompt: "ocean", model: "meta/muse-video-2", duration: 5 });
  const b = assetCacheKey("video", { duration: 5, model: "meta/muse-video-2", prompt: "ocean" });
  assert.equal(a, b);
  assert.match(a, /^video-[0-9a-f]{16}$/);
});

test("generateVideoAsset submits, polls, downloads, and caches on second run", async () => {
  const tmp = await mkdtemp(path.join(os.tmpdir(), "remotion-gm-"));
  let calls = 0;
  const mockFetch = async (url, init) => {
    calls++;
    if (String(url).endsWith("/videos") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "vid_123", status: "queued" }), { status: 202 });
    }
    if (String(url).endsWith("/videos/vid_123")) {
      return new Response(JSON.stringify({ id: "vid_123", status: "completed", url: "https://cdn.example/clip.mp4" }), { status: 200 });
    }
    if (String(url) === "https://cdn.example/clip.mp4") {
      return new Response(Buffer.from("FAKE_MP4_BYTES"), { status: 200 });
    }
    throw new Error("Unexpected URL: " + url);
  };

  try {
    const first = await generateVideoAsset(
      { prompt: "sunrise over mountains", duration: 5 },
      { apiKey: "gm_test", outDir: tmp, pollIntervalMs: 1, fetch: mockFetch },
    );
    assert.equal(first.cached, false);
    assert.equal(first.jobId, "vid_123");
    assert.equal(calls, 3);
    assert.equal(await readFile(first.filePath, "utf8"), "FAKE_MP4_BYTES");

    const second = await generateVideoAsset(
      { prompt: "sunrise over mountains", duration: 5 },
      { apiKey: "gm_test", outDir: tmp, pollIntervalMs: 1, fetch: mockFetch },
    );
    assert.equal(second.cached, true);
    assert.equal(calls, 3, "second call hits disk cache with zero API requests");
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});

test("generateImageAsset, generateVoiceoverAsset, generateMusicAsset, renderBatchAssets, and 402 error surface payUrl", async () => {
  const tmp = await mkdtemp(path.join(os.tmpdir(), "remotion-gm2-"));
  const mockFetch = async (url) => {
    const u = String(url);
    if (u.endsWith("/images/generations")) {
      return new Response(JSON.stringify({ data: [{ b64_json: Buffer.from("PNG").toString("base64") }] }), { status: 200 });
    }
    if (u.endsWith("/audio/speech")) {
      return new Response(Buffer.from("MP3_VOICE"), { status: 200 });
    }
    if (u.endsWith("/audio/music")) {
      return new Response(JSON.stringify({ url: "https://cdn.example/song.mp3" }), { status: 200 });
    }
    if (u === "https://cdn.example/song.mp3") {
      return new Response(Buffer.from("MP3_MUSIC"), { status: 200 });
    }
    if (u.endsWith("/batches")) {
      return new Response(
        JSON.stringify({
          error: {
            code: "insufficient_credits",
            message: "Add $5 once to run this batch.",
            pay_url: "https://genmagic.co/pay/tok",
            auto_top_up_url: "https://genmagic.co/app/settings#api-keys",
          },
        }),
        { status: 402 },
      );
    }
    if (u.endsWith("/usage")) {
      return new Response(JSON.stringify({ balance_usd: 5.0, auto_top_up: { enabled: true, paused: false } }), { status: 200 });
    }
    throw new Error("Unexpected URL: " + u);
  };

  try {
    const img = await generateImageAsset({ prompt: "product photo" }, { apiKey: "gm_test", outDir: tmp, fetch: mockFetch });
    assert.equal(await readFile(img.filePath, "utf8"), "PNG");

    const voice = await generateVoiceoverAsset({ input: "Hello world" }, { apiKey: "gm_test", outDir: tmp, fetch: mockFetch });
    assert.equal(await readFile(voice.filePath, "utf8"), "MP3_VOICE");

    const music = await generateMusicAsset({ prompt: "lofi" }, { apiKey: "gm_test", outDir: tmp, fetch: mockFetch });
    assert.equal(await readFile(music.filePath, "utf8"), "MP3_MUSIC");

    const usage = await checkUsage({ apiKey: "gm_test", fetch: mockFetch });
    assert.equal(usage.balance_usd, 5.0);

    await assert.rejects(
      () => renderBatchAssets({ items: [{ kind: "image", prompt: "x" }] }, { apiKey: "gm_test", fetch: mockFetch }),
      (err) => {
        assert.ok(err instanceof GenMagicRemotionError);
        assert.equal(err.status, 402);
        assert.equal(err.payUrl, "https://genmagic.co/pay/tok");
        assert.equal(err.autoTopUpUrl, "https://genmagic.co/app/settings#api-keys");
        return true;
      },
    );

    const manifestPath = path.join(tmp, "scenes.json");
    await writeFile(
      manifestPath,
      JSON.stringify({
        assets: {
          hero: { kind: "image", prompt: "product photo" },
          vo: { kind: "voice", input: "Hello world" },
        },
      }),
    );
    const synced = await syncSceneManifest(manifestPath, { apiKey: "gm_test", outDir: tmp, fetch: mockFetch });
    assert.equal(synced.assets.hero.cached, true);
    assert.equal(synced.assets.vo.cached, true);
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});

test("estimateCost, createStoryboard, joinClips, and multi-tenant SaaS fields work cleanly", async () => {
  const tmp = await mkdtemp(path.join(os.tmpdir(), "remotion-gm3-"));
  const seen = [];
  const mockFetch = async (url, init) => {
    const u = String(url);
    const body = init?.body ? JSON.parse(init.body) : null;
    seen.push({ u, method: init?.method || "GET", body });
    if (u.endsWith("/estimate")) {
      return new Response(JSON.stringify({ model: body.model, per_call_cents: 23, total_cents: 230, count: body.count }), { status: 200 });
    }
    if (u.endsWith("/storyboards")) {
      return new Response(JSON.stringify({ id: "sb_1", scenes: [{ index: 1 }, { index: 2 }] }), { status: 200 });
    }
    if (u.endsWith("/videos/join")) {
      return new Response(JSON.stringify({ url: "https://cdn.example/joined.mp4", duration_seconds: 15 }), { status: 200 });
    }
    if (u === "https://cdn.example/joined.mp4") {
      return new Response(Buffer.from("JOINED_MP4"), { status: 200 });
    }
    if (u.endsWith("/videos") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "vid_saas", status: "completed", url: "https://cdn.example/saas.mp4" }), { status: 200 });
    }
    if (u === "https://cdn.example/saas.mp4") {
      return new Response(Buffer.from("SAAS_MP4"), { status: 200 });
    }
    if (u.endsWith("/batches")) {
      return new Response(JSON.stringify({ id: "bat_1", status: "queued", customer: body.customer }), { status: 200 });
    }
    throw new Error("Unexpected URL: " + u);
  };

  try {
    const q = await estimateCost({ model: "meta/muse-video-2", duration: 5, count: 10 }, { apiKey: "gm_test", fetch: mockFetch });
    assert.equal(q.total_cents, 230);

    const sb = await createStoryboard({ brief: "3-scene product launch" }, { apiKey: "gm_test", fetch: mockFetch });
    assert.equal(sb.id, "sb_1");

    const joined = await joinClips(
      { clips: ["https://cdn.example/a.mp4", "https://cdn.example/b.mp4"] },
      { apiKey: "gm_test", outDir: tmp, download: true, fetch: mockFetch },
    );
    assert.equal(await readFile(joined.filePath, "utf8"), "JOINED_MP4");

    const vid = await generateVideoAsset(
      {
        prompt: "product spin",
        duration: 5,
        customer: "tenant_acme",
        webhook_url: "https://app.example/webhooks/genmagic",
        max_cost_cents: 50,
        fallback_model: "bytedance/seedance-2.0-mini",
      },
      { apiKey: "gm_test", outDir: tmp, fetch: mockFetch },
    );
    assert.equal(vid.cached, false);
    const vidCall = seen.find((s) => s.u.endsWith("/videos") && s.method === "POST");
    assert.equal(vidCall.body.customer, "tenant_acme");
    assert.equal(vidCall.body.webhook_url, "https://app.example/webhooks/genmagic");
    assert.equal(vidCall.body.max_cost_cents, 50);
    assert.equal(vidCall.body.fallback_model, "bytedance/seedance-2.0-mini");

    // Re-running with different webhook_url still hits local media cache
    const cached = await generateVideoAsset(
      { prompt: "product spin", duration: 5, webhook_url: "https://other.example/hook" },
      { apiKey: "gm_test", outDir: tmp, fetch: mockFetch },
    );
    assert.equal(cached.cached, true);

    const bat = await renderBatchAssets(
      { items: [{ kind: "video", prompt: "x" }], customer: "tenant_acme", max_total_cents: 500 },
      { apiKey: "gm_test", fetch: mockFetch },
    );
    assert.equal(bat.customer, "tenant_acme");
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});
