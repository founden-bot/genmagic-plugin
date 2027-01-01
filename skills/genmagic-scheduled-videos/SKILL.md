---
name: genmagic-scheduled-videos
description: "Set up AI videos or images that make themselves on a schedule with GenMagic: a daily short, product clips every Monday, new ad variants each week. Use when someone wants a routine, an automation, a cron job or a recurring task that makes clips or pictures. Covers the price of a month before anything is saved, a spending ceiling for every run, what pays for it each month, and never paying for one run twice."
---

# Videos and images on a schedule

A scheduled run spends money while nobody is watching. So the person hears the price of a month first, every run has a ceiling, and a run that happens twice is paid once. Use the way that fits where the schedule lives.

## A. Your agent runs on a schedule (routines, automations, scheduled tasks)

Connect GenMagic's MCP server. The person signs in once in the browser, with no API key:

```
https://genmagic.co/api/mcp/connect
```

1. Ask what to make, how often, and how many each time. Settle the model, shape and length. `list_models` has the ids and today's prices.
2. Call `plan_routine`. It is free and starts nothing:

```json
{"runs_per_week": 7, "items_per_run": 2, "type": "video", "model": "google/veo-3.1-lite", "aspect_ratio": "9:16", "duration": 6, "about": "one street food dish a day, close up, natural sound"}
```

   For weekly ad rounds from last week's results, pass `"type": "ads"` (for example `{"runs_per_week": 1, "items_per_run": 8, "type": "ads", "about": "our stoneware coffee mug"}`); each run plans with `plan_next_ads` and waits for a yes before `make_next_ads` spends anything. It answers with the price of one run and of a month on this account, how long the balance lasts, what pays for it every month with a link, and the text to save as the routine.
3. Tell the person the monthly price and give them the link. They pay on that page. Never enter their card.
4. Once they agree, save the returned text as the routine, unchanged. It checks the balance first, calls `create_batch` once with `max_total_cents` set, and sends the finished links.
5. If the app you run in cannot start work on a schedule, say so, and use B.

## B. Your own code runs on a schedule (cron, GitHub Actions, a serverless timer)

Set `GENMAGIC_API_KEY` on the server. A free key with starter credit: https://genmagic.co/get-api-key?utm_source=agent-skill&utm_medium=skill

Price it first, with the same body and `estimate_only`:

```bash
curl -s -X POST https://genmagic.co/api/v1/batches \
  -H "Authorization: Bearer $GENMAGIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"type":"video","model":"google/veo-3.1-lite","aspect_ratio":"9:16","duration":6,"items":[{"prompt":"Hand-pulled noodles, close up"},{"prompt":"Dumplings crisping in a pan"}],"estimate_only":true}'
```

`estimated_total_cents` is one run. Times 30 is about a month of daily runs, times 4.33 a month of weekly ones. Then the run itself:

```bash
curl -s -X POST https://genmagic.co/api/v1/batches \
  -H "Authorization: Bearer $GENMAGIC_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: street-food-$(date -u +%F)" \
  -d '{"type":"video","model":"google/veo-3.1-lite","aspect_ratio":"9:16","duration":6,"items":[{"prompt":"Hand-pulled noodles, close up"},{"prompt":"Dumplings crisping in a pan"}],"max_total_cents":150,"webhook_url":"https://example.com/genmagic"}'
```

- **`Idempotency-Key` with the date in it**: a job that fires twice that day gets the first batch back and is paid once. The same key with other prompts is refused with `409 idempotency_key_reused`, so nothing is made twice then either.
- **`max_total_cents`**: set it about a tenth above the estimate. When a price has gone up past it, nothing starts and you get `400 price_above_max`.
- **`webhook_url`**: called once when the whole batch is over. Without it, read `GET /api/v1/batches/{id}` until `status` is `completed` or `cancelled`. `waiting_for_credit` means the balance ran out and the rest is waiting for a top-up.
- Each item is charged when it is done, and one that fails is not charged.
- Write new prompts for every run. The same prompts make the same kind of clip again.

## What keeps it running

- **Pay-per-result credit packs (no subscription required):** adding credit once (from $5, valid for 12 months) immediately unlocks up to 100 items per batch. Switch on automatic refill with a monthly limit you choose so scheduled runs never stop halfway.
- **When a month costs about as much as a plan or more**, a monthly plan adds bonus credit every month (and recent top-ups count toward month 1). Prices: https://genmagic.co/pricing?utm_source=agent-skill&utm_medium=skill
- When the balance runs out during a batch, the pieces left wait and go on by themselves after a top-up (`get_batch` and `GET /api/v1/batches/{id}` return a signed one-click `pay_url` to resume with no sign-in). Nothing is lost.

Try the numbers without an agent: https://genmagic.co/grok-bot?utm_source=agent-skill&utm_medium=skill
