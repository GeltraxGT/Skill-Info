# Interface Skill Bundle

- This entry routes interface work to a 13-skill collection kept at ~/workspace/custom-skills/local-skills/skills/. Read the owning sub-skill in full before using it. Never restate its rules from memory.

- The collection has two shapes. Domain skills hold knowledge: better-accessibility, better-layout, better-writing, better-typography, better-colors, better-ui. Verb skills hold procedures: better-interface, interface-review, variant, break, state-machine, explain-interface, build-design.

## Run a cross-discipline review

- Send a whole screen, flow, or feature to better-interface. It routes the interface to every better-* domain skill, collects their evidence, and returns one ranked verdict.

- Read skills/better-interface/SKILL.md in full before starting. It owns orchestration, scope resolution, the severity ladder, the finding cap, and the verdict format.

- Review domains in its order so foundational failures are not hidden by polish: better-accessibility, better-layout, better-writing, better-typography, better-colors, then better-ui. Never duplicate a domain skill's rules in the orchestration layer.

- Press hard on escalation triggers and leave deliberate project choices alone. A trigger is a failure whatever the style guide says. A density, radius, or voice you merely disagree with is not a finding.

## Answer a single-domain question

- Send typography questions to better-typography, color to better-colors, layout to better-layout, copy to better-writing, semantic HTML and keyboard behavior to better-accessibility, and visual polish or motion aesthetics to better-ui.

- Each domain skill carries its principle statements, its severity ladder for standalone output, and a Before-you-finish table of recurring mistakes. Read the owner. Never copy its rules into another skill.

## Follow a verb procedure

- Send a diff, branch, or pull request to interface-review. It is user-invoked, so ask the user to run it and never start it from here.

- Send design exploration to variant, robustness testing of one component to break, state coverage of one component to state-machine, and reading an unfamiliar interface to explain-interface. These are user-invoked because they write throwaway harnesses or ask questions only a person can answer. Never fire them unprompted.

- Send build-this-design to build-design. It reads the Figma file or image at its source, maps design values onto existing tokens and components, builds only what the frames show, and reports fidelity.

## Respect the invocation rules

- Treat better-interface, the better-* domain skills, and build-design as model-invoked. Something must reach them, so route to them directly.

- Treat interface-review, variant, break, state-machine, and explain-interface as user-invoked. Never invoke one on the user's behalf.

- When a concern crosses domains, keep the rule in its owner and name the owner in backticks from the other skill. The ownership table lives in AGENTS.md beside this file.

## Available connectors

- [Figma](/opt/hatch/connectors/figma/CONNECTOR.md) for reading the design source a review or build-design task refers to.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- For a quick interface-polish pass with a verdict instead of the full orchestration, use interface_polish.

- For building an animation from scratch, auditing animation code, or gating motion for reduced-motion preferences, use motion_design.

- For platform-convention review against Apple guidelines, use local-apple-design-skill.
