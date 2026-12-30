# Make three video edits from five shots

[Open in Colab](https://colab.research.google.com/github/founden-bot/genmagic-plugin/blob/main/starters/studio-cuts/studio-cuts.ipynb) · [Download the Claude skill](https://github.com/founden-bot/genmagic-plugin/releases/download/v2026.12.29-studio-cuts/genmagic-video-cuts.zip) · [See the shot list](shots.csv)

A pottery studio needs three teasers for the same cup. One opens on a thumb pressing clay, another on a drop of water and another on a wire cutting the clay. Each one ends with the same spinning wheel and finished cup. The shared footage stays identical across all three edits.

## Try a live estimate without an account

Download [cuts.py](cuts.py) and [shots.csv](shots.csv) into the same folder and run `python3 cuts.py`. It uses the Python standard library. The public quote sends only settings and the shot count. No prompts or key leave your machine at this stage.

The sample uses five silent, vertical, six-second clips at 720p. To compare it with rendering all nine positions separately, multiply the single-shot estimate by nine. Joining the clips is free. Retakes cost extra.

## Make the first shot

[Get an API key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=python&utm_campaign=studio-cuts-python) and set `GENMAGIC_API_KEY` privately in your environment. Choose your own new project label. A signed-in quote sends the requested prompts to GenMagic. Read the amount in US cents and approve it by typing the exact phrase, or press Return to leave without spending.

```sh
python3 cuts.py pilot --label cup01
```

Save the batch ID and watch the opening through the private review link. If it looks right, keep the label and CSV unchanged. Replace the uppercase IDs below with the returned values.

```sh
python3 cuts.py rest --label cup01 --pilot PILOT_BATCH_ID
python3 cuts.py join --label cup01 --pilot PILOT_BATCH_ID --rest REST_BATCH_ID
python3 cuts.py watch --film FILM_ID
```

**rest** quotes the four remaining shots and needs a second approval. Wait for those results before **join**, which returns a film ID for each version. Use **watch** again if a film is still processing. Store the finished videos and IDs privately.

## Pick the strongest opening

Save the three MP4s, then open [Blind video review](https://founden-bot.github.io/ai-video-blind-test/) and choose the files together. Watch the first three seconds of each cut before revealing the filenames. Save the review to keep the winning opening and your notes. The clips play on your device.

## Use your own list next time

Copy the CSV, give every shot a different name and keep prompts in double quotes. Each `open` starts a different edit. Every `shared` row follows each opening in order. Pass `--csv your-shots.csv` at each step. This example accepts up to 100 distinct shots with one to eleven shared shots.

[Pay as you go or compare plans](https://genmagic.co/pricing?utm_source=github&utm_medium=python&utm_campaign=studio-cuts-python). Up to 12 items fit in one pay-as-you-go batch. Larger batches require a monthly plan. The first shot is a separate order. The server checks each order against its approved cap.

If a shot fails or a response is missing, check your [batch history](https://genmagic.co/bulk-ai-video-generator?utm_source=github&utm_medium=python&utm_campaign=studio-cuts-python) first. Each project label and stage sends a stable request ID. The same request can be recognized for 24 hours. A changed label or a later retry can create another charge. Do not resubmit a full batch to replace one failed shot.

For scheduled videos or store listings, use [the n8n templates](https://github.com/founden-bot/genmagic-n8n-video-workflows).
