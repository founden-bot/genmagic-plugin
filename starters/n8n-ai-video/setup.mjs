// The first start's work inside n8n, through the same calls n8n's own pages make: the owner account from
// N8N_OWNER_EMAIL and N8N_OWNER_PASSWORD, one GenMagic credential, and the workflows, each already pointing at it.
// Ends with an error when something is missing, so that the next start tries again. It adds nothing twice.
import { readFile, readdir } from "node:fs/promises";

const base = `http://127.0.0.1:${process.env.N8N_PORT || 5678}`;
const email = (process.env.N8N_OWNER_EMAIL || "").trim();
const password = process.env.N8N_OWNER_PASSWORD || "";
const wait = (ms) => new Promise((next) => setTimeout(next, ms));

let cookie = "";
async function call(method, path, body) {
  const res = await fetch(`${base}/rest${path}`, {
    method,
    headers: { "content-type": "application/json", ...(cookie && { cookie }) },
    ...(body && { body: JSON.stringify(body) }),
  });
  const signedIn = res.headers.getSetCookie().find((line) => line.startsWith("n8n-auth="));
  if (signedIn) cookie = signedIn.split(";")[0];
  const text = await res.text();
  if (!res.ok) throw new Error(`n8n answered ${res.status} to ${method} ${path}: ${text.slice(0, 200)}`);
  return JSON.parse(text).data;
}

async function untilTrue(check, tries = 200) {
  for (let i = 0; i < tries; i++) {
    if (await check().catch(() => false)) return;
    await wait(3000);
  }
  throw new Error("n8n took more than ten minutes to start");
}

await untilTrue(async () => (await fetch(`${base}/healthz/readiness`)).ok);

try {
  await call("POST", "/owner/setup", { email, password, firstName: "n8n", lastName: "Owner" });
} catch {
  // There is an owner already, from an earlier start: sign in instead.
  await call("POST", "/login", { emailOrLdapLoginId: email, password });
}

// n8n installs the node after it starts to answer. A credential of its type can be saved once it is loaded.
await untilTrue(async () => (await fetch(`${base}/types/credentials.json`, { headers: { cookie } })).text().then((all) => all.includes('"genMagicApi"')));

const listed = (await call("GET", "/credentials")).find((one) => one.type === "genMagicApi");
const credential = listed ?? await call("POST", "/credentials", {
  name: "GenMagic",
  type: "genMagicApi",
  data: { apiKey: (process.env.GENMAGIC_API_KEY || "").trim() },
});

const present = new Set((await call("GET", "/workflows")).map((one) => one.name));
const folder = new URL("./workflows/", import.meta.url);
for (const file of (await readdir(folder)).filter((name) => name.endsWith(".json")).sort().reverse()) {
  const { name, nodes, connections, settings } = JSON.parse(await readFile(new URL(file, folder), "utf8"));
  if (present.has(name)) continue;
  for (const node of nodes) if (node.credentials?.genMagicApi) node.credentials.genMagicApi = { id: credential.id, name: credential.name };
  await call("POST", "/workflows", { name, nodes, connections, settings, active: false });
}

console.log('Ready. Sign in with N8N_OWNER_EMAIL and N8N_OWNER_PASSWORD, and open "Start here: a picture, then a clip".');
