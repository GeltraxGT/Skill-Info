# Generated Sprite Verification

## Anchor one reference before you generate

- Pick one canonical sprite and write down its costume, palette, footwear, silhouette, and facing angle before you generate any new direction or pose.

- Generate every new direction or pose from that canonical image when the generator allows an image reference, and keep the text prompt identical except for the direction or pose change.

- Record the reference file path and the prompt variant for each generated file, so a later drift check compares against the same source.

## Check transparency and framing before you use a sprite

- Inspect the alpha channel directly instead of trusting the file name or the preview background.

- Reject a file with no alpha channel, and reject a painted checkerboard pattern that only looks transparent in a preview.

- Remove only background connected to the image border when you clean a sprite, and fail loudly instead of silently keeping a background that is not border connected.

- Count connected components in the cleaned sprite and reject a frame that splits into edge fragments or extra figures.

- Confirm the figure is fully inside the frame with its feet on the ground line before you slice or animate it.

## Check costume and palette across every direction

- Compare each direction against the canonical sprite for tunic style, footwear, skin tone, and accent colours.

- List every drift you find by direction, such as a different wrap, bare feet where the reference wears boots, or a changed colour.

- Reject a direction that changes costume or palette, and regenerate it from the reference before you integrate the set.

- Ship a partial direction set only when you name the missing or drifted directions in the result, and never claim the set is consistent.

## Measure pose angles instead of eyeballing them

- Measure the weapon or body angle in the idle pose and in the matching action pose from the same pivot point.

- Report the measured angle for each pose and the gap between them in degrees.

- Keep the previous action clip when a new clip changes the angle enough to snap the figure between poses, and regenerate the new clip from the canonical pose.

- Check the figure position at the first and last frame of a clip, and reject a clip that jumps position between frames.

## Present the result and keep the old sprite

- Report the alpha check, the component count, the per direction drift list, and the measured pose angles in one short result.

- Keep the previous sprite or clip as the fallback until the new file passes every check in this skill.

- Update credits or requirement records only after the checks pass, not after generation alone.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Switch to a sourced asset pack through `free_game_asset_sourcing` when repeated generations keep drifting, because a verified pack gives one consistent set.

- Use a procedural placeholder while a drifted sprite regenerates, so gameplay work does not wait for art.

- Generate a single direction first and verify it fully before you generate the full direction set, because an early drift check saves a full set of rejects.
