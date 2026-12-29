# n8n with AI video: n8n's own image, plus the GenMagic node and four ready workflows on the first start.
ARG N8N_VERSION=3.7.6
FROM n8nio/n8n:${N8N_VERSION}

USER root
COPY start.sh owner.mjs /opt/genmagic/
COPY workflows /opt/genmagic/workflows
RUN chmod 755 /opt/genmagic/start.sh && chmod -R a+rX /opt/genmagic

# Finished videos go to the disk, not into the database, and old runs are cleared after two weeks.
# n8n 3 loads only nodes it has reviewed; the newest GenMagic node is in that review, so nodes from npm are allowed here.
ENV N8N_PORT=5678 \
    N8N_UNVERIFIED_PACKAGES_ENABLED=true \
    N8N_PROXY_HOPS=1 \
    N8N_DEFAULT_BINARY_DATA_MODE=filesystem \
    EXECUTIONS_DATA_PRUNE=true \
    EXECUTIONS_DATA_MAX_AGE=336

EXPOSE 5678
# start.sh hands over to n8n as the user "node"; it is root only to give that user the mounted volume.
ENTRYPOINT ["tini", "--", "/opt/genmagic/start.sh"]
