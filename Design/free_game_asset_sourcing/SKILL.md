# Free Game Asset Sourcing

## Confirm the licence before you download

- Read the licence text in the pack itself or on the author's own page before you download for a public repo.

- Check redistribution rights separately from free use. A pack that is free to use can still forbid redistribution, and that fails a public repo.

- Record the licence, the author, the pack version, and the exact source you downloaded from in the project credits file.

- Prefer a pack whose licence you verified over a pack whose licence you only inferred from a storefront label.

## Exhaust public mirrors before you escalate

- Treat a failed storefront download as a failed route, not as proof that no file exists.

- Search with `browser.search` for the pack name and the author, and use `browser.browse` for a live storefront or asset library page that needs a login or a download flow.

- Search for the pack name across the author's code hosting pages, asset library listings, and the author's own site before you tell the user there is no mirror.

- Try a direct download from a verified author mirror before you ask the user to download or upload anything.

- State the routes you already tried when you do escalate, and name the exact file and size the user would need to fetch.

- Never tell the user that no mirror exists until the author mirror search and the asset library search have both returned nothing.

## Verify the file before you integrate

- Open the downloaded archive and confirm the format you need is present, such as GLB or FBX, and whether textures are embedded or separate.

- List the animation clip names in the file and map each game state to a real clip, such as patrol to Walking and defeat to Death, before you wire the model in.

- Check the model scale against the existing hitbox and confirm its feet sit on the ground in a test load.

- Run a build and a basic browser check after the swap and confirm zero page errors before you mark the integration done.

- Keep the previous procedural model as a fallback that loads if the downloaded model fails to load.

## Present the result and keep a fallback

- Report the licence, source, version, clip mapping, scale check, and build check in one short result.

- Update the credits file and the requirement record only after the gameplay checks pass, not after the download alone.

- If a later version of the same pack appears, compare its licence and clip names with the version you shipped before you swap it in.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use a procedural placeholder while the asset search runs, so gameplay work does not wait for a download.

- Choose a pack with embedded textures and a single model file when two packs are otherwise equal, because it keeps the repo smaller and the load path simpler.

- Ask the user to choose between two verified packs when the choice changes the look of the game, and do not ask the user to fetch a file you have not yet searched for.
