# Penpot — Platform

Running Penpot itself: SaaS at https://design.penpot.app or self-hosted (Docker Compose / Kubernetes / Elestio). Nothing here was built or run for this index; follow the official technical guide to deploy.

Snapshot `31c139b49f349699cb838968c8504f0f6813a360` (2026-12-11) in `~/workspace/penpot-local/`; index only, no source copied. Back to [../README.md](../README.md).

- **Self-hosting guide** (`self-hosting-docs`) — `~/workspace/penpot-local/docs/technical-guide/getting-started` — 6 files
  Deploy your own instance: Docker Compose (docker/images/docker-compose.yaml in the clone, listens on :9001), Kubernetes/Helm, Elestio, plus configuration and troubleshooting guides.
  <https://help.penpot.app/technical-guide/getting-started/>
- **User guide** (`user-guide`) — `~/workspace/penpot-local/docs/user-guide` — 37 files
  End-user docs: first steps, designing (flex/grid layouts), design systems, prototyping, dev tools, export/import, plugins/integrations, account/teams.
  <https://help.penpot.app/user-guide/>
- **Technical / developer guide** (`technical-guide`) — `~/workspace/penpot-local/docs/technical-guide` — 32 files
  Architecture, developer environment, frontend/backend/common guides, data model and the Penpot file format, integration (webhooks/API access tokens) and configuration.
  <https://help.penpot.app/technical-guide/>
- **Backend, common, exporter, render-wasm** (`backend-common-exporter`) — `~/workspace/penpot-local/backend` — 654 files
  Server side (Clojure backend, PostgreSQL/Redis in deployment), shared common/ model code, exporter/ service and render-wasm/ (WebGL/WASM renderer). Indexed for orientation only.
  <https://github.com/penpot/penpot/tree/develop/backend>
