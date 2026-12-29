# n8n with AI video

n8n, ready to make videos and pictures from the first start. It is n8n's own image with three things added:

- the [GenMagic node](https://www.npmjs.com/package/n8n-nodes-genmagic) (Veo, Seedance, Kling, Wan, Muse Video, Nano Banana, GPT Image, voices and music through one key)
- one credential that every step already points to
- four workflows you can open and run

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/n8n-with-ai-video?utm_medium=integration&utm_source=button&utm_campaign=n8n-with-ai-video)

## The workflows

| Workflow | What goes in | What comes out |
|---|---|---|
| Start here: a picture, then a clip | Nothing, press Execute | A picture and a 4-second clip with sound that opens on it. Fits inside the free credit of a new account |
| A finished short every day | One idea, by hand or on a schedule | A vertical video with a script, a narrator, filmed scenes, captions and music |
| UGC video ad from a product photo | A photo of your product | A presenter who holds it and says one line about it |
| Story to video with the same character | A story and one picture of the character | One clip per scene, the same face in each |

They stay off until you switch them on. Change the text, the model or the schedule like in any other workflow, and send the finished file on to Drive, YouTube, Telegram or whatever n8n connects to.

## What you need

A GenMagic key. [Get one here](https://genmagic.co/get-api-key?utm_source=railway&utm_medium=integration&utm_campaign=n8n-ai-video): a new account has a little free credit and needs no card. After that you pay per result, and nothing for one that fails. You can also deploy first and paste the key into the credential **GenMagic** later.

## Run it on your own computer

```bash
git clone https://github.com/founden-bot/genmagic-plugin && cd genmagic-plugin/starters/n8n-ai-video
docker build -t n8n-ai-video .
docker run -p 5678:5678 -v n8n_data:/home/node/.n8n \
  -e GENMAGIC_API_KEY=your_key \
  -e N8N_OWNER_EMAIL=you@example.com -e N8N_OWNER_PASSWORD='Choose-a-long-1' \
  n8n-ai-video
```

Then open http://localhost:5678.

## Settings

| Variable | What it does |
|---|---|
| `GENMAGIC_API_KEY` | Your key. Read once, on the first start, and kept encrypted inside n8n after that |
| `N8N_OWNER_EMAIL`, `N8N_OWNER_PASSWORD` | Required. Your n8n sign-in, created on the first start so nobody else can claim your n8n. The password needs 8 characters, a number and a capital |
| `N8N_ENCRYPTION_KEY` | Encrypts the credentials stored in n8n. Keep a copy: without it they cannot be read |
| `N8N_WEBHOOK_URL` | The public address, for webhooks |
| `GENERIC_TIMEZONE` | The time zone of your schedules |

Build with `--build-arg N8N_VERSION=3.7.6` to choose another version of n8n.

## What the first start does

`start.sh` has n8n install the node, and `setup.mjs` creates your account, the credential and the workflows through n8n itself. It then writes `.genmagic-ready` into the data folder and never touches your n8n again. Delete or change any of it inside n8n. `N8N_UNVERIFIED_PACKAGES_ENABLED` is on because n8n 3 only loads nodes it has reviewed, and the newest version of the GenMagic node is waiting for that review.

n8n is made by n8n GmbH and has its own [license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md). This starter is made by [GenMagic](https://genmagic.co/n8n?utm_source=github&utm_medium=integration&utm_campaign=n8n-ai-video), which is not affiliated with n8n. The files here are MIT.
