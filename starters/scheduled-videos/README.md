# Videos on a schedule with GitHub Actions

New clips every morning, from a list of prompts, with no server of your own. One file of Node with no packages, one workflow, one key.

- **You see the price of a month before the first run.**
- **Every run has a ceiling.** Above it nothing starts.
- **A run that fires twice on one day is paid once.**
- A clip that fails is not charged.

## Set it up

1. Copy this folder to `scheduled-videos/` in your repository, and move `scheduled-videos.yml` to `.github/workflows/`.
2. Create a key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit&utm_campaign=scheduled-videos) and save it as the repository secret `GENMAGIC_API_KEY`.
3. Write your own prompts in `prompts.txt`, one a line. Each day takes the next ones.
4. Open **Actions > Scheduled videos > Run workflow** with "Only show what it costs" ticked. It prints the price of one run and of a month, and starts nothing.
5. Leave it. From then on it runs by itself. The clips are kept as an artifact of each run, with a table of files and costs.

GitHub switches scheduled workflows off in a public repository that has had no commits for 60 days, and starts them a few minutes late when it is busy.

## Settings

| Variable | Default | |
| --- | --- | --- |
| `PER_RUN` | 2 | Clips or pictures in one run. Up to 12, or 100 on a monthly plan |
| `RUNS_PER_WEEK` | 7 | Only for the price of a month. Keep it the same as the cron line |
| `MAX_CENTS_PER_RUN` | 150 | The ceiling of one run, in cents |
| `MODEL` | `google/veo-3.1-lite` | Any video or image model: [prices](https://genmagic.co/video-api-pricing?utm_source=github&utm_medium=starter-kit&utm_campaign=scheduled-videos) |
| `TYPE` | `video` | `image` for pictures. Set `MODEL` to an image model too |
| `ASPECT_RATIO`, `DURATION`, `RESOLUTION` | 9:16, 6, the model's own | |

It runs anywhere Node 20 or later does, so a cron line on your own machine works the same: `GENMAGIC_API_KEY=... node scheduled-videos.mjs --price`.

## Keep it running

A month that costs about as much as a plan or more is cheaper on the plan, which adds more credit each month than it costs: [plans](https://genmagic.co/pricing?utm_source=github&utm_medium=starter-kit&utm_campaign=scheduled-videos). Below that, add credit once and switch on automatic refill with a monthly limit.

## Prefer to ask an agent?

[Say what you want, how often and on which model](https://genmagic.co/grok-bot?utm_source=github&utm_medium=starter-kit&utm_campaign=scheduled-videos), see the price of a month, and hand the message to Grok Bot, Cursor, Claude Code, Codex or any agent that runs tasks on a schedule. The skill [`genmagic-scheduled-videos`](../../skills/genmagic-scheduled-videos/SKILL.md) teaches an agent the same.
