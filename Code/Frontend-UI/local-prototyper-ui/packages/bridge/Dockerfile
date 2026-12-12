FROM node:22-slim

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

# Copy workspace root files needed for install
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy package.jsons for bridge, bridge-client (bundled devDep), and typescript-config
COPY packages/bridge/package.json packages/bridge/
COPY packages/bridge-client/package.json packages/bridge-client/
COPY packages/typescript-config/ packages/typescript-config/

# Install dependencies
RUN pnpm install --frozen-lockfile --filter @prototyperco/bridge

# Copy source and build
COPY packages/bridge-client/ packages/bridge-client/
COPY packages/bridge/ packages/bridge/
RUN cd packages/bridge && pnpm build

# Create sessions directory
RUN mkdir -p /data/sessions

ENV PORT=8080
ENV PUBLIC_URL=https://aa-prototyper-bridge.fly.dev

EXPOSE 8080

CMD ["node", "packages/bridge/dist/cli.js"]
