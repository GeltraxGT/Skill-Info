# Penpot — Templates

There is no folder of starter templates in the monorepo. Templates/libraries are .penpot files: get official ones from PenpotHub, publish your own files as shared libraries, or build .penpot files programmatically with @penpot/library. The only .penpot files in the clone are test fixtures.

Snapshot `31c139b49f349699cb838968c8504f0f6813a360` (2026-12-11) in `~/workspace/penpot-local/`; index only, no source copied. Back to [../README.md](../README.md).

- **Libraries documentation** (`libraries-docs`) — `~/workspace/penpot-local/docs/user-guide/design-systems/libraries.njk` — 1 files
  File libraries and shared libraries: publish a file as a shared library so its components, colors, typographies (and tokens) can be connected into other files in the team.
  <https://help.penpot.app/user-guide/design-systems/libraries/>
- **Components and variants documentation** (`components-variants-docs`) — `~/workspace/penpot-local/docs/user-guide/design-systems/components.njk` — 1 files
  Design-system components and variants inside Penpot files; sibling pages cover assets and variants (variants.njk). These are assets you author in Penpot, not code shipped in this repo.
  <https://help.penpot.app/user-guide/design-systems/components/>
- **PenpotHub libraries & templates** (`penpothub-libraries-templates`) — external resource (not in the clone)
  Official downloadable libraries/templates and plugins hub (https://penpot.app/penpothub/plugins). External resource — no template files are vendored in the monorepo or here; import .penpot files through Penpot itself.
  <https://penpot.app/libraries-templates>
- **@penpot/library (build .penpot files)** (`penpot-library-package`) — `~/workspace/penpot-local/library` — 25 files
  Programmatic library (MPL-2.0, v1.3.0 at snapshot) to build Penpot files in memory and export .penpot archives (ZIP) for import. Indexed only — not installed or run here.
  <https://github.com/penpot/penpot/tree/develop/library>
- **Sample media and .penpot fixtures** (`sample-media-and-fixtures`) — `~/workspace/penpot-local/sample_media` — 998 files
  Sample icons/images shipped with the repo; .penpot files in the tree are test fixtures only (backend/test/.../template.penpot, common/test/cases/*.penpot), not starter templates.
  <https://github.com/penpot/penpot/tree/develop/sample_media>
