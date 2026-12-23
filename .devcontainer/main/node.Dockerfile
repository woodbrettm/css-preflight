# https://github.com/nodejs/docker-node
FROM docker.io/library/node:26

# For cli oauth callbacks to work, e.g. `gh auth login`
# The rm -rf step deletes the cached package index to
# make the image layer leaner
RUN apt update \
    && apt install -y curl gcc g++ make xdg-utils wl-clipboard \
    && rm -rf /var/lib/apt/lists/*

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN npm install --global corepack@latest && corepack enable

USER node

ENV WORKDIR_PATH=/home/node/css-preflight
WORKDIR $WORKDIR_PATH

ENV PNPM_HOME="/home/node/.local/share/pnpm"
ENV PATH="$PNPM_HOME/bin:$PATH"

# Ensures the store stays on the same mount as WORKDIR_PATH
ENV PNPM_CONFIG_STORE_DIR="$WORKDIR_PATH/.pnpm-store"

# Temporarily mounts the package.json file so Corepack can read
# the packageManager field when activating
RUN --mount=type=bind,source=package.json,target=package.json \
    corepack prepare --activate

EXPOSE 5173
