---
name: daily-short
description: "Set up a finished short video that makes itself on a schedule: one a day for a faceless channel, three every Monday, one for every new article. Use when someone wants a routine, an automation or a scheduled task that makes shorts, or asks what a daily video would cost. Covers the price of a month, a limit for every run, new ideas each time and approval before posting."
---

# A short every day

A scheduled run spends money while nobody is watching. So the person hears the price of a month first, and every run has a limit.

1. **Ask what the channel is about, how often, and how long each one is.** One subject with a clear angle works better than a broad one: "strange but true facts about the sea" and not "nature".
2. **Call `plan_routine`.** It is free and starts nothing:

```json
{"runs_per_week": 7, "items_per_run": 1, "type": "short", "seconds": 30, "aspect_ratio": "9:16", "about": "one strange but true fact about the sea"}
```

   It answers with the price of one run and of a month on this account, how long the balance lasts, what pays for it every month with a link, and the text to save as the routine.
3. **Tell the person the monthly price** and give them the link. They pay on that page. Never enter a card for them.
4. **Make one first.** Start one short with `create_short`, so they see what they will get, and change the length, the voice or the language before anything is saved.
5. **Save the text it returned as the routine**, unchanged. It reads the balance before every run, makes one new short, and never pays more than the limit in it.
6. If this app cannot start work on a schedule, say so.

## Make it a channel and not a pile

- **The same narrator every time.** Pass one `voice` to `plan_routine`, and it stands in the text to save.
- **A list of what was made.** Keep the titles in a file or a note, read it before each run, and take an idea that is not on it.
- **The same host or mascot.** Pass a picture of it as `images` in the first short. When it works, add its address to the saved text.
- **Facts.** Check each one in a source before it is told, and keep the source beside the title.

## Posting

The answer is an MP4 with a title and the script. Post it with the app the person connected for that, and let them approve each one until they trust the results. Mark it as made with AI where the platform asks for it.
