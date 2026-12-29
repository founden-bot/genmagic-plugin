// Creates n8n's owner account on the first start from N8N_OWNER_EMAIL and N8N_OWNER_PASSWORD, through the same call
// n8n's own sign-up page makes. Without them, or when there is an owner already, it does nothing.
const base = `http://127.0.0.1:${process.env.N8N_PORT || 5678}`;
const email = (process.env.N8N_OWNER_EMAIL || "").trim();
const password = process.env.N8N_OWNER_PASSWORD || "";

const answers = async () => (await fetch(`${base}/healthz/readiness`).catch(() => null))?.ok;
for (let i = 0; i < 100 && !(await answers()); i++) await new Promise((next) => setTimeout(next, 3000));

if (email && password) {
  const res = await fetch(`${base}/rest/owner/setup`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password, firstName: "n8n", lastName: "Owner" }),
  }).catch((error) => ({ ok: false, status: error.message }));
  console.log(res.ok ? "Your n8n account is ready. Sign in with N8N_OWNER_EMAIL and N8N_OWNER_PASSWORD." : `The owner account was not created (${res.status}). Open n8n and create it there.`);
}
