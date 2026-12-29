#!/bin/sh
# Starts n8n. The first time only, it also adds the GenMagic node, its credential and the workflows in ./workflows.
# After that nothing here touches your n8n again: edit, delete or update any of it inside n8n.
set -e

HERE="$(cd "$(dirname "$0")" && pwd)"
DATA="${N8N_USER_FOLDER:-/home/node}/.n8n"
READY="$DATA/.genmagic-ready"
NODE_VERSION="0.5.2"
NODE_CHECKSUM="sha512-IUXnKh7w0q+Nzd0XwFS5521M12wFJJo8Pa092hGdXPdEhYhf3rJZZeRVH3FvuGE62vrw5yHtrRxhLfLWDeULyw=="

# A mounted volume belongs to root. Give it to "node" and go on as that user.
if [ "$(id -u)" = "0" ]; then
  mkdir -p "$DATA"
  chown -R node:node "$DATA"
  exec su node -s /bin/sh -c "exec '$HERE/start.sh'"
fi

mkdir -p "$DATA"

if [ ! -f "$READY" ]; then
  echo "First start: adding the GenMagic node and the workflows."

  # n8n reads this list at start and installs what is on it. It is set for the first start only, because n8n keeps
  # its Community nodes page read-only while the list is in charge.
  export N8N_COMMUNITY_PACKAGES_MANAGED_BY_ENV=true
  export N8N_COMMUNITY_PACKAGES="[{\"name\":\"n8n-nodes-genmagic\",\"version\":\"$NODE_VERSION\",\"checksum\":\"$NODE_CHECKSUM\"}]"

  # One credential that every step already points to. Without a key it is saved empty: open it in n8n and paste yours.
  # n8n encrypts it, and the file with the plain key is removed at once.
  SEED="$(mktemp -d)"
  node -e 'require("fs").writeFileSync(process.argv[1], JSON.stringify([{ id: "genmagic0000key1", name: "GenMagic", type: "genMagicApi", data: { apiKey: (process.env.GENMAGIC_API_KEY || "").trim() } }]), { mode: 0o600 })' "$SEED/credential.json"
  n8n import:credentials --input="$SEED/credential.json" || echo "The credential was not added. Create it in n8n under Credentials."
  rm -f "$SEED/credential.json"
  rmdir "$SEED"

  n8n import:workflow --separate --input="$HERE/workflows" || echo "The workflows were not added. Import them from https://github.com/founden-bot/genmagic-plugin/tree/main/starters/n8n-ai-video"

  # Once n8n answers and the node is on disk: create the owner account, so nobody else can claim this n8n, and note that
  # the first start is done. If that never happens, the next start tries again.
  (
    until [ -f "$DATA/nodes/node_modules/n8n-nodes-genmagic/package.json" ]; do sleep 3; done
    node "$HERE/owner.mjs"
    touch "$READY"
  ) &
fi

# The key lives in n8n's own encrypted store from here on, and the password only as a hash.
unset GENMAGIC_API_KEY N8N_OWNER_PASSWORD

if [ -x /docker-entrypoint.sh ]; then exec /docker-entrypoint.sh start; fi
exec n8n start
