#!/usr/bin/env node
/**
 * Clips or pictures on a schedule, with no packages to install (Node 20 or later).
 *
 *   node scheduled-videos.mjs --price   what one run and a month cost. Starts nothing.
 *   node scheduled-videos.mjs           one run: takes today's prompts, makes them, saves the files in out/
 *
 * A run that fires twice on one day gets the same batch back and is paid once: the day is part of its Idempotency-Key,
 * and each day always takes the same lines of prompts.txt.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const env = process.env;
const API = "https://genmagic.co/api/v1";
const KEY = env.GENMAGIC_API_KEY;
const NAME = env.ROUTINE_NAME || "scheduled-videos";
const PER_RUN = whole("PER_RUN", 2);
const RUNS_PER_WEEK = Number(env.RUNS_PER_WEEK || 7);
/** The most one run may cost, in cents. Above it nothing is started. */
const MAX_CENTS = whole("MAX_CENTS_PER_RUN", 150);
const WAIT_MINUTES = Number(env.WAIT_MINUTES || 30);
const make = {
  type: env.TYPE || "video",
  model: env.MODEL || "google/veo-3.1-lite",
  aspect_ratio: env.ASPECT_RATIO || "9:16",
  ...(env.TYPE === "image" ? {} : { duration: whole("DURATION", 6) }),
  ...(env.RESOLUTION ? { resolution: env.RESOLUTION } : {}),
};

function whole(name, fallback) {
  const n = Number(env[name] || fallback);
  if (!Number.isInteger(n) || n < 1) stop(`${name} must be a whole number above 0.`);
  return n;
}
function stop(why) {
  console.error(why);
  process.exit(1);
}
const usd = (cents) => `$${(cents / 100).toFixed(2)}`;

async function call(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-GenMagic-Client": "scheduled-videos-starter/1.0.0", ...init.headers },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(body.error?.message || `GenMagic answered ${res.status}`), { status: res.status, code: body.error?.code });
  return body;
}

if (!KEY) stop("Set GENMAGIC_API_KEY. A key with free starter credit: https://genmagic.co/get-api-key");
if (!(RUNS_PER_WEEK > 0)) stop("RUNS_PER_WEEK must be above 0.");

const day = new Date().toISOString().slice(0, 10);
const lines = (await readFile(env.PROMPTS_FILE || fileURLToPath(new URL("prompts.txt", import.meta.url)), "utf8")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
if (!lines.length) stop("prompts.txt has no prompts.");
const first = Math.floor(Date.parse(day) / 86_400_000) * PER_RUN;
const items = Array.from({ length: PER_RUN }, (_, i) => ({ custom_id: `${day}-${i + 1}`, prompt: lines[(first + i) % lines.length] }));
const order = { ...make, name: `${NAME} ${day}`, items };

const quote = await call("/batches", { method: "POST", body: JSON.stringify({ ...order, estimate_only: true }) }).catch((e) => stop(e.message));
const run = quote.estimated_total_cents;
console.log(`One run, ${PER_RUN} on ${quote.model}: ${usd(run)}. ${RUNS_PER_WEEK} runs a week: about ${usd((run * RUNS_PER_WEEK * 52) / 12)} a month.`);
if (quote.balance_cents !== undefined) console.log(`Balance ${usd(quote.balance_cents)}: enough for ${Math.floor(quote.balance_cents / run)} more runs.`);
if (process.argv.includes("--price")) process.exit(0);

let batch;
try {
  batch = await call("/batches", { method: "POST", headers: { "Idempotency-Key": `${NAME}-${day}` }, body: JSON.stringify({ ...order, max_total_cents: MAX_CENTS }) });
} catch (e) {
  if (e.code === "idempotency_key_reused") stop("Today's run was already made with other prompts or settings. Nothing was started or charged.");
  if (e.code === "price_above_max") stop(`One run costs more than MAX_CENTS_PER_RUN (${usd(MAX_CENTS)}). Nothing was started.`);
  stop(`${e.message} Add credit or a monthly plan at https://genmagic.co/pricing`);
}
console.log(`Batch ${batch.id} is running.`);

const until = Date.now() + WAIT_MINUTES * 60_000;
while (!["completed", "cancelled"].includes(batch.status)) {
  if (batch.status === "waiting_for_credit") stop("The balance ran out. What is left waits and goes on by itself after a top-up: https://genmagic.co/pricing");
  if (Date.now() > until) stop(`Still running after ${WAIT_MINUTES} minutes. Run this again today to collect it: it is not made or charged twice.`);
  await new Promise((r) => setTimeout(r, 15_000));
  // A read that fails once is not the end of the run.
  batch = await call(`/batches/${batch.id}`).catch((e) => (console.error(e.message), batch));
}

await mkdir("out", { recursive: true });
const rows = [];
for (const item of batch.items) {
  if (!item.url) {
    rows.push(`| ${item.custom_id} | not made: ${item.error?.message ?? item.status} | $0.00 |`);
    continue;
  }
  const res = await fetch(item.url);
  if (!res.ok) stop(`${item.custom_id} is made, but its file answered ${res.status}: ${item.url}`);
  const kind = (res.headers.get("content-type") || "").split(";")[0].split("/")[1] || (make.type === "image" ? "png" : "mp4");
  const file = `out/${item.custom_id}.${kind === "jpeg" ? "jpg" : kind}`;
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  rows.push(`| ${file} | ${items.find((i) => i.custom_id === item.custom_id)?.prompt.replaceAll("|", "/")} | ${usd(item.cost_cents ?? 0)} |`);
}
const table = `| File | Prompt | Cost |\n| --- | --- | --- |\n${rows.join("\n")}\n\nTotal ${usd(batch.cost_cents)}.\n`;
console.log(table);
if (env.GITHUB_STEP_SUMMARY) await writeFile(env.GITHUB_STEP_SUMMARY, table, { flag: "a" });
if (!batch.counts.completed) process.exit(1);
