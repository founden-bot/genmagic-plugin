#!/bin/sh
# Starts n8n. The first time only, it also adds the GenMagic node, its credential, the workflows in ./workflows and
# your account. After that nothing here touches your n8n again: edit, delete or update any of it inside n8n.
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
  if [ -z "$N8N_OWNER_EMAIL" ] || [ -z "$N8N_OWNER_PASSWORD" ]; then
    echo "Set N8N_OWNER_EMAIL and N8N_OWNER_PASSWORD first. Without them anyone who finds this address could take it over."
    exit 1
  fi
  echo "First start: adding the GenMagic node, the workflows and your account. This takes a minute or two."

  # n8n reads this list at start and installs what is on it. It is set for the first start only, because n8n keeps
  # its Community nodes page read-only while the list is in charge.
  export N8N_COMMUNITY_PACKAGES_MANAGED_BY_ENV=true
  export N8N_COMMUNITY_PACKAGES="[{\"name\":\"n8n-nodes-genmagic\",\"version\":\"$NODE_VERSION\",\"checksum\":\"$NODE_CHECKSUM\"}]"

  # The rest is done in n8n itself once it runs. If it does not get to the end, the next start tries again.
  (
    if node "$HERE/setup.mjs"; then touch "$READY"; else echo "Not everything was added. Restart to try again."; fi
  ) &
fi

# From here on the key is in n8n's own encrypted store, and the password only a hash there.
unset GENMAGIC_API_KEY N8N_OWNER_PASSWORD

if [ -x /docker-entrypoint.sh ]; then exec /docker-entrypoint.sh start; fi
exec n8n start
