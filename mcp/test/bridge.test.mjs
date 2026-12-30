import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const BIN = fileURLToPath(new URL("../bin/genmagic-mcp.js", import.meta.url));

function runStdio(messages, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [BIN], {
      env: { ...process.env, ...env },
      stdio: ["pipe", "pipe", "pipe"],
    });
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => (out += d.toString("utf8")));
    child.stderr.on("data", (d) => (err += d.toString("utf8")));
    child.on("error", reject);
    child.on("close", (code) => {
      const lines = out
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => JSON.parse(l));
      resolve({ code, lines, err });
    });
    for (const m of messages) child.stdin.write(`${JSON.stringify(m)}\n`);
    child.stdin.end();
  });
}

test("stdio bridge completes initialize, tools/list, and keyless list_models against live genmagic.co/api/mcp", async () => {
  const { code, lines } = await runStdio([
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } } },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "list_models", arguments: { category: "video" } } },
  ]);
  assert.equal(code, 0);
  const byId = new Map(lines.map((l) => [l.id, l]));
  assert.ok(byId.get(1)?.result?.serverInfo?.name, "initialize returns serverInfo");
  const tools = byId.get(2)?.result?.tools || [];
  assert.ok(tools.some((t) => t.name === "create_video"), "tools/list includes create_video");
  assert.ok(tools.some((t) => t.name === "generate_image"), "tools/list includes generate_image");
  const modelsText = JSON.stringify(byId.get(3)?.result || {});
  assert.match(modelsText, /veo|wan|seedance/i, "list_models returns live video models");
});
