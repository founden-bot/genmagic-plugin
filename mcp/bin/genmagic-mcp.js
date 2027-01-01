#!/usr/bin/env node
/**
 * genmagic-mcp: zero-dependency stdio bridge to GenMagic's remote Streamable HTTP MCP server.
 *
 * Speaks standard MCP JSON-RPC 2.0 over stdin/stdout (newline-delimited) and forwards every
 * request to https://genmagic.co/api/mcp with Bearer auth (GENMAGIC_API_KEY).
 * Discovery (initialize, ping, tools/list, and the list_models tool) works with no API key;
 * generation tools bill against the caller's pay-as-you-go GenMagic credit balance.
 */
import { createInterface } from "node:readline";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const DEFAULT_ENDPOINT = "https://genmagic.co/api/mcp";
const KEY_URL = "https://genmagic.co/get-api-key?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp";

let PACKAGE_VERSION = "1.0.0";
try {
  const pkgPath = new URL("../package.json", import.meta.url);
  PACKAGE_VERSION = JSON.parse(readFileSync(pkgPath, "utf8")).version || PACKAGE_VERSION;
} catch {
  // Fallback to default version string if package.json is unreadable.
}

function parseArgs(argv) {
  const opts = {
    endpoint: process.env.GENMAGIC_MCP_URL || DEFAULT_ENDPOINT,
    apiKey: process.env.GENMAGIC_API_KEY || "",
    help: false,
    version: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--version" || a === "-v") opts.version = true;
    else if (a === "--url" && argv[i + 1]) opts.endpoint = argv[++i];
    else if (a === "--api-key" && argv[i + 1]) opts.apiKey = argv[++i];
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));

if (opts.version) {
  process.stdout.write(`genmagic-mcp ${PACKAGE_VERSION}\n`);
  process.exit(0);
}

if (opts.help) {
  process.stdout.write(
    [
      `genmagic-mcp ${PACKAGE_VERSION} - GenMagic MCP stdio server`,
      "",
      "Usage:",
      "  GENMAGIC_API_KEY=gm_live_... npx -y genmagic-mcp",
      "",
      "Options:",
      "  --api-key <key>   GenMagic API key (defaults to GENMAGIC_API_KEY env var)",
      "  --url <endpoint>  Remote MCP endpoint (defaults to https://genmagic.co/api/mcp)",
      "  -v, --version     Print version",
      "  -h, --help        Print this help",
      "",
      `Get an API key (includes $0.50 free starter credit): ${KEY_URL}`,
      "",
    ].join("\n"),
  );
  process.exit(0);
}

let writeChain = Promise.resolve();

function writeMessage(msg) {
  const payload = `${JSON.stringify(msg)}\n`;
  writeChain = writeChain.then(
    () =>
      new Promise((resolve) => {
        if (!process.stdout.write(payload)) {
          process.stdout.once("drain", resolve);
        } else {
          resolve();
        }
      }),
  );
  return writeChain;
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

async function forwardMessage(msg) {
  const isNotification = msg.id === undefined || msg.id === null;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "X-GenMagic-Client": `genmagic-mcp/${PACKAGE_VERSION}`,
  };
  if (opts.apiKey) {
    headers.Authorization = `Bearer ${opts.apiKey}`;
  }

  let res;
  try {
    res = await fetch(opts.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
    });
  } catch (err) {
    if (!isNotification) {
      writeMessage(jsonRpcError(msg.id, -32000, `Could not reach ${opts.endpoint}: ${err instanceof Error ? err.message : String(err)}`));
    }
    return;
  }

  if (isNotification || res.status === 202 || res.status === 204) return;

  const text = await res.text();
  if (!text.trim()) {
    writeMessage(jsonRpcError(msg.id, -32000, `Empty response from GenMagic MCP (${res.status}).`));
    return;
  }

  // Handle Streamable HTTP SSE or plain JSON responses cleanly.
  let payloadText = text.trim();
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("text/event-stream") || payloadText.startsWith("data:")) {
    const dataLines = payloadText
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .filter(Boolean);
    payloadText = dataLines[dataLines.length - 1] || payloadText;
  }

  try {
    const parsed = JSON.parse(payloadText);
    if (res.status === 401 && !opts.apiKey) {
      writeMessage(
        jsonRpcError(
          msg.id,
          -32001,
          `GENMAGIC_API_KEY is not set. Create a key with $0.50 free starter credit at ${KEY_URL} and pass it in your MCP server env.`,
        ),
      );
      return;
    }
    if ((res.status === 402 || res.status === 429) && parsed && !parsed.jsonrpc && parsed.error) {
      const base = parsed.error.message || `GenMagic returned HTTP ${res.status}.`;
      const pay = parsed.error.pay_url && !base.includes(parsed.error.pay_url) ? ` Upgrade / Monthly Plan (+12% credit): ${parsed.error.pay_url}` : "";
      const topUp = parsed.error.top_up_url && !base.includes(parsed.error.top_up_url) ? ` Top up: ${parsed.error.top_up_url}` : "";
      writeMessage(jsonRpcError(msg.id, res.status === 402 ? -32002 : -32029, `${base}${pay}${topUp}`));
      return;
    }
    writeMessage(parsed);
  } catch {
    writeMessage(jsonRpcError(msg.id, -32000, `GenMagic MCP returned HTTP ${res.status}: ${payloadText.slice(0, 300)}`));
  }
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain || process.argv[1]?.endsWith("genmagic-mcp")) {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const pending = new Set();

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      writeMessage(jsonRpcError(null, -32700, "Parse error: expected a JSON-RPC 2.0 object per line."));
      return;
    }
    const job = forwardMessage(msg).finally(() => pending.delete(job));
    pending.add(job);
  });

  rl.on("close", async () => {
    await Promise.allSettled([...pending]);
    await writeChain;
    await new Promise((resolve) => process.stdout.write("", resolve));
    process.exitCode = 0;
  });
}
