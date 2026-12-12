# Figma Component Contracts

- Generate Figma variable collections and component sets from contract JSON, driving the canvas through the figma connector. The pipeline runs in two stages: cc-figma-tokens builds the Primitive and Semantic variable collections, then cc-figma-component reads a contract and builds the variable-bound component set.

- Contracts live at {CONTRACTS_DIR}/{id}.contract.json and validate against schema/schema.json. Worked examples live in examples/contracts/. Read a contract in full before planning anything.

- Never print or repeat credential values. The figma connector holds authentication and you never ask the user for it.

## Prepare the contract and config

- Read .component-contracts at the project root for FIGMA_FILE_KEY, TOKENS_DIR, and CONTRACTS_DIR. Treat every value there as config, never as output.

- Read the target contract in full. It defines Tier 3 token bindings, variants, slots, and Figma sizing. Validate it against schema/schema.json before generating.

## Build tokens first

- Run the cc-figma-tokens stage before any component work. The Primitive and Semantic variable collections must exist in the target file. Read skills/cc-figma-tokens/SKILL.md in full when you reach this stage.

- When the connector advertises get_figma_skill, fetch Figma's own variable guides and follow their prerequisites. Reuse a guide already read in the task.

## Generate the component set

- Read skills/cc-figma-component/SKILL.md in full, then follow it exactly. Set every new frame to HUG sizing immediately after creation, with no exceptions. Derive component-scoped Tier 3 tokens from the contract, bind every property to variables, and build all variants.

- Drive the canvas through the figma connector at /opt/hatch/bin/figma. Read the Canvas editing guide at /opt/hatch/connectors/figma/references/canvas-editing.md before the first write. Run a read-only inspection script first to learn the file's editor type, pages, components, variables, fonts, and naming conventions.

- Return a structured result that lists every created or changed node ID. Logging to the console is not evidence.

- Batch related changes when the batch stays understandable and safe to recover. Await every asynchronous call. Load the existing font before changing text and never guess a font style name.

- Treat a timeout or error as an uncertain write. Inspect the canvas and reconcile the created IDs before retrying. Never replay a whole write blindly, because the change may already have landed.

## Verify the result

- Confirm every frame uses HUG sizing unless the contract sets a fixed slot, every token binding resolves to a real variable, and all variants render.

- Take a screenshot after a meaningful composition step, and again only to check a visual fix. Stop once structural and visual checks pass.

## Available connectors

- [Figma](/opt/hatch/connectors/figma/CONNECTOR.md) for every canvas operation: inspect the file, run scripts with use_figma, read Figma's own guides with get_figma_skill, and take screenshots.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- For reading an existing Figma design to implement it in code, use the figma connector directly with its design-to-code guide instead of the contract pipeline.

- For a polish review of generated components, use interface_polish.