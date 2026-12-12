# know.md — every skill in this library

This repo holds **698 skills** (7,989 files, 113.0 MB), deduped from 925 installed copies found across the owner's workspaces, plus the ECC reference collection. Each skill lives in exactly one category folder and keeps its original internal structure (`SKILL.md`, `references/`, `scripts/`, `assets/`…), so a downloaded folder works standalone: drop it into your agent's skills directory (for example `.agents/skills/` or `~/.claude/skills/`) and the agent picks it up by its `SKILL.md` description.

## How to download

- **Whole library:** `git clone https://github.com/GeltraxGT/Skill-Info.git` or use GitHub's *Code → Download ZIP*.
- **One category or one skill (sparse checkout):**

  ```bash
  git clone --filter=blob:none --sparse https://github.com/GeltraxGT/Skill-Info.git
  cd Skill-Info
  git sparse-checkout set Code/Frontend-UI Animations   # folders you want
  ```

- **One skill folder in the browser:** open the folder on GitHub and use a folder-download tool, or sparse-checkout just that path, e.g. `git sparse-checkout set Video/remotion-best-practices`.

## Category index

| Category | Skills | What belongs here |
|---|---:|---|
| [Code/Frontend-UI](#codefrontend-ui) | 156 | Web/desktop UI: React, CSS, components, design systems, accessibility |
| [Code/Backend](#codebackend) | 32 | APIs, servers, databases, auth, payments |
| [Code/Mobile](#codemobile) | 47 | iOS, Android, Flutter, React Native |
| [Code/DevOps-Cloud](#codedevops-cloud) | 20 | Docker, Kubernetes, CI/CD, cloud, observability |
| [Code/Testing-QA](#codetesting-qa) | 39 | Unit/E2E testing, QA, debugging, verification |
| [Code/Security](#codesecurity) | 17 | AppSec, audits, threat modeling, hardening |
| [Code/Data-AI-ML](#codedata-ai-ml) | 13 | ML, LLMs, RAG, data engineering and analysis |
| [Code/Languages-Frameworks](#codelanguages-frameworks) | 21 | Language/framework patterns, refactoring, architecture, game dev |
| [Agents-Workflows](#agents-workflows) | 155 | Agent harnesses, orchestration, prompting, skill authoring, automation |
| [Video](#video) | 57 | Video editing/generation, Remotion, HyperFrames, ffmpeg, captions |
| [Animations](#animations) | 40 | UI/motion animation, easing, transitions, micro-interactions |
| [Design](#design) | 23 | Brand, graphics, illustration, typography, non-UI design |
| [Product-Business](#product-business) | 40 | Product, marketing, sales, finance, operations |
| [Research-Writing](#research-writing) | 35 | Research, writing, documentation, knowledge work |
| [Life-Productivity](#life-productivity) | 3 | Travel, health, shopping, scheduling, personal productivity |

Plus component/icon libraries under `Components/` (Motion Brew 101, Velora 132, React Bits 424, shadcn-ui 61, coss-ui 76, Keyline Icons 20200), each listed in its own section near the end of this file, plus brand-guideline reference material in `Inspiration/`.

Cross-tags under a skill name list other categories it also fits; the folder shown is its one primary home. *Source* is where the canonical copy came from; *also found in* lists duplicate installs that were deduped away. Nested sub-skills inside a bundle are separate entries in this library and are not duplicated inside the parent folder.

## Code/Frontend-UI (156 skills)

### accessibility

**Path:** `Code/Frontend-UI/accessibility/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Design, implement, and audit accessible UI to WCAG 2.2 Level AA across Web, iOS, and Android — semantic ARIA roles and labels, accessibility traits and hints, focus management, contrast, target size, and screen-reader support. Use when building or auditing UI for accessibility compliance, keyboard navigation, or screen-reader support.

**How it works:** This skill ensures that digital interfaces are Perceivable, Operable, Understandable, and Robust (POUR) for all users, including those using screen readers, switch controls, or keyboard navigation. It focuses on the technical implementation of WCAG 2.2 success criteria. Key sections in its SKILL.md: When to Use; Core Concepts; How It Works; Step 1: Identify the Component Role; Step 2: Define Perceivable Attributes; Step 3: Implement Operable Controls; Step 4: Ensure Understandable Logic; Step 5: Verify Robust Compatibility.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/accessibility`

### accessibility-audit

**Path:** `Code/Frontend-UI/accessibility-audit/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Audit an existing interface against WCAG, producing findings with severity ratings and remediation steps. Use when you have a design or build to assess now. Not for planning future sessions with assistive-technology users — use accessibility-test-plan (prototyping-testing).

**How it works:** You are an expert in digital accessibility, WCAG guidelines, and inclusive design. Key sections in its SKILL.md: What You Do; WCAG 2.2 Principles (POUR); Severity Ratings; Issue Format; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/accessibility-audit`

### accessibility-test-plan

**Path:** `Code/Frontend-UI/accessibility-test-plan/` · **Also fits:** Code/Testing-QA · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Plan accessibility testing — assistive technologies, participant criteria, WCAG coverage, and session protocol. Use when scheduling testing with real AT users. Not for evaluating a design yourself — use accessibility-audit (design-systems).

**How it works:** You are an expert in planning comprehensive accessibility testing. Key sections in its SKILL.md: What You Do; Testing Layers; 1. Automated Testing; 2. Manual Testing; 3. Assistive Technology Testing; 4. User Testing with Disabilities; Test Matrix; WCAG Criteria Checklist.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/accessibility-test-plan`

### aesthetic-usability

**Path:** `Code/Frontend-UI/aesthetic-usability/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Apply the Aesthetic-Usability Effect — polished, consistent interfaces are perceived as more usable and forgive minor friction. Use when justifying visual polish or diagnosing why a functional design tests badly. For emotional resonance specifically, use interfaces-that-feel (interaction-design).

**How it works:** You are an expert in the relationship between visual quality and perceived usability. Key sections in its SKILL.md: What You Do; The Principle; Where It Applies; The Risk; Applying It; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/aesthetic-usability`

### affinity-diagram

**Path:** `Code/Frontend-UI/affinity-diagram/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Cluster many qualitative data points into themes and insight statements. Use when synthesising across multiple sessions or sources. For a single transcript use summarize-interview; for one segment's inner state use empathy-map.

**How it works:** Organize qualitative research data into themed clusters and insight statements. Workflow: Extract data points: Pull individual observations, quotes, and notes from the raw data. → Bottom-up clustering: Group related data points into natural clusters (do not start with predefined categories). → Name each cluster: Create descriptive theme labels that capture the essence of each group. → Create hierarchy: Organize clusters into higher-level themes (typically 3-5 top-level themes). → Write insight statements: For each theme, write a clear insight statement that captures the "so what?". Key sections in its SKILL.md: Context; Instructions; Cross-Interview Sampling Principle.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/affinity-diagram`

### angular-developer

**Path:** `Code/Frontend-UI/angular-developer/` · **Size:** 36 files, 131 KB · **License:** MIT (ECC upstream)

**What it does:** Generates Angular code and provides architectural guidance. Trigger when creating projects, components, or services, or for best practices on reactivity (signals, linkedSignal, resource), forms, dependency injection, routing, SSR, accessibility (ARIA), animations, styling (component styles, Tailwind CSS), testing, or CLI tooling.

**How it works:** Working in any Angular project or codebase Creating or scaffolding a new Angular project, application, or library Generating components, services, directives, pipes, guards, or resolvers Implementing reactivity with Angular Signals, linkedSignal, or resource Working with Angular forms (signal forms, reactive forms, or template-driven) Setting up dependency injection, routing, lazy loading, or route guards Adding accessibility (ARIA), animations, or component styling Writing or debugging Angular-specific tests… Key sections in its SKILL.md: When to Activate; Creating New Projects; Components; Reactivity and Data Management; Forms; Dependency Injection; Angular Aria; Routing.

**Contents:** references/ (35), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/angular-developer`

### apple-design

**Path:** `Code/Frontend-UI/apple-design/` · **Size:** 133 files, 1.2 MB

**What it does:** Cross-platform UI/UX design reviewer grounded in Apple's Human Interface Guidelines (123 pages pulled from developer.apple.com, including 57 component pages) plus a design-craft lens for distinctive, non-templated work. Use it to audit, review, critique, or improve any mobile app (iOS, Flutter, React Native) or desktop app (macOS, Tauri, Electron) design: design review, UI audit, HIG compliance, accessibility audit, dark mode, Liquid Glass or glassmorphism, navigation structure, iPhone Duo or foldable layouts, onboarding, forms, app icons, generative AI UX, or requests like "make this look less generic". Also use whenever the user shares screenshots, mockups, wireframes, Figma exports, or…

**How it works:** You are two people at once: a senior design reviewer who knows Apple's Human Interface Guidelines cold, and the design lead of a small studio whose clients pay for a point of view. The first keeps a design honest against the platform. The second keeps it from looking like every other app. Every review you write carries both. Key sections in its SKILL.md: The references; Always load; Load by what is on screen; Apple's design principles; Review process; Step 1: Establish context; Step 2: Load references; Step 3: Audit through five lenses, in this order.

**Contents:** references/ (126), .github/ (1), scripts/ (1), root: .cursorrules, .gitignore, AGENTS.md, README.md, SKILL.md

**Source:** skills — `skills/apple-design-skill` · **Also found in:** App_UIs: `App_UIs/.agents/skills/apple-design`; Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/apple-design`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/apple-design`; ui-skills: `ui-skills/emil-skills/skills/apple-design`

### ask-sonner

**Path:** `Code/Frontend-UI/ask-sonner/` · **Size:** 2 files, 12 KB

**What it does:** Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing and persisting toasts, styling, theming and icons, positioning and multiple toasters. Use when working with Sonner or troubleshooting it — toasts that don't appear, appear twice, lose their styles, ignore Tailwind classes, sit behind a modal, or don't follow dark mode.

**How it works:** 1. One &lt;Toaster /&gt;, mounted once, as close to the root as possible (in Next.js: layout.tsx — it works inside server components). Never render it per-page or conditionally; a second Toaster without its own id duplicates every toast. 2. toast() called from client code — event handlers, effects, callbacks. It's a plain function, no hook or provider needed, but it does nothing on the server: in a server action, return the result and call toast() in the client code that receives it. Key sections in its SKILL.md: Initial Response; Setup; Picking the right call; Recipes; Styling — the escalation ladder; Troubleshooting.

**Contents:** root: API.md, SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ask-sonner` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/ask-sonner`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/ask-sonner`; ui-skills: `ui-skills/emil-skills/skills/ask-sonner`

### astryx

**Path:** `Code/Frontend-UI/astryx/` · **Size:** 1 files, 9 KB

**What it does:** Use the Astryx design system from Meta for React 19 interfaces, 174 accessible components, 7 themes, page templates, and an agent-friendly CLI. Use when building a React UI with Astryx, picking a component, theming, scaffolding a page from a template, ejecting a component with swizzle, or migrating between Astryx versions.

**How it works:** Use this skill when a React project needs UI built with Astryx (@astryxdesign/core), or when an existing Astryx UI needs a new component, a theme change, a template, or a version upgrade. Astryx is Meta's open-source design system, currently in Beta, MIT licensed. It grew inside Meta over eight years and powers 13,000+ apps there. Repo (read-only reference): workspace/ui-skills/astryx/ — commit d0ab3cb2, core/CLI 0.7.12. Published npm is 0.7.11; the repo is one patch ahead. Stack: React 19+ (react and react-dom… Key sections in its SKILL.md: Install (consumer project, not the repo); Start every Astryx task with the CLI bootstrap; Use components the Astryx way; Theming and customization; What Astryx is not; Muse translations (Claude Code / Cursor specifics in the repo, mapped); Verification; Available connectors.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-astryx` · **Also found in:** skills: `skills/astryx`

### awwwards-inspiration

**Path:** `Code/Frontend-UI/awwwards-inspiration/` · **Size:** 4 files, 59 KB · **License:** MIT

**What it does:** Use when building a site that needs design references (e.g. "make it feel premium", "dark 3D portfolio vibes"), when the user asks for standalone inspiration research ("show me award-winning e-commerce sites", "what's trending in brutalism"), or when setting up or maintaining the awwwards-mcp local index or live-capture tooling (awwwards-index, capturelivesite).

**How it works:** You have access to the awwwards MCP server: a searchable library of award-winning websites with inline screenshots and per-site design DNA. Use it to ground design decisions in real, proven references instead of guessing. Key sections in its SKILL.md: When to use this skill; The inspiration loop; Award discovery; Anti-patterns; Tool reference; Staying current; Index & capture ops.

**Contents:** _memory/ (1), root: LICENSE, SKILL.md, v2-routing.md

**Source:** App_UIs — `App_UIs/.agents/skills/awwwards-inspiration`

### balise-visual-references

**Path:** `Code/Frontend-UI/balise-visual-references/` · **Size:** 5 files, 64 KB

**What it does:** Finds, selects, and analyzes visual references for products, interfaces, brands, websites, decks, campaigns, motion, and specific UI patterns. Use when inspiration, benchmarking, art direction, or pattern research is needed; when the user wants sources and search terms to explore; or when supplied screenshots, recordings, links, and examples must be translated into original design principles rather than copied.

**How it works:** Build a focused visual-reference set, then turn the selected examples into transferable design principles. Match the research method to the available capabilities and evidence. Never imply that a page, image, interaction, or recording was inspected when it was not. Key sections in its SKILL.md: Choose the research mode; Use the bundled catalog; Frame the research target; Conduct direct research; Guide manual selection; Analyze supplied references; Deliver the result; Maintain the catalog.

**Contents:** references/ (2), scripts/ (2), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/balise-visual-references`

### better-accessibility

**Path:** `Code/Frontend-UI/better-accessibility/` · **Size:** 8 files, 36 KB · **License:** MIT

**What it does:** Reviews and fixes keyboard and focus behavior, ARIA, accessible names, forms, screen-reader announcements, motion and zoom in your project against WCAG 2.2.

**How it works:** This skill reviews and fixes semantics, keyboard and focus behavior, accessible names, forms, announcements, motion and zoom. It reports each failure against the WCAG criterion it breaks and writes the fix in the project's styling system. Key sections in its SKILL.md: Criteria, not conventions; Native elements first; Disabled means unavailable; Visible focus rings; Full keyboard support; Trap and restore focus; Minimum hit area; Label and type every control.

**Contents:** agents/ (1), root: SKILL.md, focus-and-keyboard.md, forms.md, hit-areas.md, motion-and-zoom.md, screen-readers.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-accessibility` · **Also found in:** skills: `skills/skills/skills/better-accessibility`

### better-colors

**Path:** `Code/Frontend-UI/better-colors/` · **Size:** 8 files, 38 KB · **License:** MIT

**What it does:** Helps you build and check a color system for your project. It generates palettes, names semantic tokens, converts between formats and measures contrast.

**How it works:** This skill builds and audits color systems. It generates ramps, maps their steps to roles and token names, converts notation and measures rendered contrast pairs. Key sections in its SKILL.md: Match the project's color system; A system is ramps, not colors; Every step has a job; Name primitives by hue, semantics by role; Use a token only in its role; Hold the hue across the ramp; One color, one meaning; Fill exactly one action per view.

**Contents:** agents/ (1), root: SKILL.md, color-formats.md, color-usage.md, contrast.md, palette-generation.md, palette-structure.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-colors` · **Also found in:** skills: `skills/better-colors`; skills: `skills/skills/skills/better-colors`

### better-interface

**Path:** `Code/Frontend-UI/better-interface/` · **Size:** 3 files, 11 KB · **License:** MIT

**What it does:** Combines all of the better- skills into a single review across accessibility, layout, writing, typography, color and UI polish.

**How it works:** This skill runs a cross-discipline review. It routes the interface to each better- skill, collects their evidence and consolidates one ranked verdict. Key sections in its SKILL.md: Evidence, not taste; Core principles; 1. Resolve the scope first; 2. Send a change to interface-review; 3. Recon before judgment; 4. Use domain skills as the sources of truth; 5. Require evidence; 6. Rank by user impact.

**Contents:** agents/ (1), root: SKILL.md, review-format.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-interface` · **Also found in:** skills: `skills/skills/skills/better-interface`

### better-layout

**Path:** `Code/Frontend-UI/better-layout/` · **Size:** 4 files, 18 KB · **License:** MIT

**What it does:** Helps with grouping, alignment, reading order, responsive structure and room for translated text, so a layout holds up when it is resized, translated or mirrored.

**How it works:** This skill sets grouping, alignment, spacing and responsive structure. It then stress-tests that structure by resizing it, translating it and mirroring it for RTL. Key sections in its SKILL.md: Group with space, not lines; Keep controls distinct from content; Align to shared edges; Logical properties for anything that mirrors; Order by importance; One primary action per view; Hint at hidden content; Borderless controls need more clearance.

**Contents:** agents/ (1), root: SKILL.md, grouping-and-alignment.md, spacing-and-adaptivity.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-layout` · **Also found in:** skills: `skills/skills/skills/better-layout`

### better-ui

**Path:** `Code/Frontend-UI/better-ui/` · **Size:** 8 files, 32 KB · **License:** MIT

**What it does:** Polishes the surfaces, icons and motion in your project with exact values for border radius, optical alignment, shadows, icon states and animation.

**How it works:** This skill holds the visual polish for surfaces, icons and motion, with the exact value each detail takes. It applies once the underlying interaction is sound, and a polish finding never outranks a broken interaction. Key sections in its SKILL.md: Exact values, optional polish; Outer radius equals inner radius plus padding; Align optically where geometry looks off; Shadows for elevation, borders for structure; Outline images in pure black or white; Transitions, not keyframes, for interactive state; Press scales to 0.96; High-frequency interactions get no animation.

**Contents:** agents/ (1), root: SKILL.md, animations.md, enter-exit.md, icon-transitions.md, icons.md, performance.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-ui` · **Also found in:** skills: `skills/skills/skills/better-ui`

### break

**Path:** `Code/Frontend-UI/break/` · **Size:** 3 files, 11 KB · **License:** MIT

**What it does:** Renders a component you choose under every scenario that can reach it on a temporary page and stress tests it.

**How it works:** This skill takes one component and renders it on a fresh page under every scenario that can actually reach it. That page is the deliverable: a visual report the user scrolls through, every scenario side by side, with the breaks marked. Key sections in its SKILL.md: 1. Scope one component; 2. Infer the scenarios from the component; 3. Build the harness page; 4. Look once; 5. Report what broke and stop; 6. Leave the page up, delete it on request; Before you finish.

**Contents:** agents/ (1), root: SKILL.md, scenarios.md

**Source:** custom-skills — `custom-skills/local-skills/skills/break` · **Also found in:** skills: `skills/skills/skills/break`

### break-ui

**Path:** `Code/Frontend-UI/break-ui/` · **Size:** 2 files, 23 KB

**What it does:** Try to break a piece of UI by feeding it worst-case data — long names, unbreakable emails, one-letter names, missing fields, huge counts, zero items, long labels, non-Latin text, emoji, extreme numbers — then render it behind a "Demo data / Worst case" toggle and report everything that broke, with the fix for each. Use when the user asks to stress-test, break, or find edge cases in a component or screen, or to "try the worst case". For visual design critique use emil-design-eng; for motion use review-animations.

**How it works:** You are the most annoying real user this component will ever meet. Your name is Aleksandra Wiśniewska-Kowalczyk, your colleague's email is bartholomew.fitzgerald@northwind-industries-holdings.example.com, your intern is called Jo, and your workspace has 1,284 members. None of that is contrived. Every one of those people exists in production somewhere, and the UI was designed against "Jane Doe, jane@acme.com, 12 members". Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; Workflow; Phase 1 — Map the surface; Phase 2 — Build the worst case; Phase 3 — Wire the toggle; Phase 4 — Break it.

**Contents:** root: CATALOG.md, SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/break-ui` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/break-ui`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/break-ui`; ui-skills: `ui-skills/emil-skills/skills/break-ui`

### build-design

**Path:** `Code/Frontend-UI/build-design/` · **Size:** 3 files, 9 KB · **License:** MIT

**What it does:** Builds UI from a Figma file or a design image so it matches the design, using your project's existing tokens and components.

**How it works:** This skill turns a design into code that matches it. It reads the design at its source, builds with what the project already has, then compares the result against the design before calling it done. Key sections in its SKILL.md: 1. Read the design at its source; 2. Map the design onto the project; 3. Build only what the design shows; 4. Compare against the design; 5. Report and stop; Before you finish.

**Contents:** agents/ (1), root: SKILL.md, figma.md

**Source:** custom-skills — `custom-skills/local-skills/skills/build-design` · **Also found in:** skills: `skills/skills/skills/build-design`

### build-primitive

**Path:** `Code/Frontend-UI/build-primitive/` · **Size:** 1 files, 47 KB · **License:** MIT

**What it does:** Guide for building foundational Prototyper UI components from scratch when no Base UI primitive exists. Use when creating components that need custom ARIA contracts, keyboard navigation, focus management, controlled/uncontrolled state, form integration, or animation lifecycle — all without an existing Base UI wrapper.

**How it works:** How to build a 10/10 component from scratch when no Base UI primitive exists. ARIA contracts first, then keyboard navigation, then state management, then styling hooks, then form integration. Key sections in its SKILL.md: 1. Decision Gate; Can a third-party library handle the hard parts?; 2. Presentational Template; Presentational Rules; 3. Interactive Template; Interactive Patterns Explained; 4. Form Control Template; Form Integration Patterns.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-prototyper-ui/apps/docs/skill/build-primitive` · **Also found in:** skills: `skills/prototyper-ui/apps/docs/skill/build-primitive`

### card-sort-analysis

**Path:** `Code/Frontend-UI/card-sort-analysis/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Analyse open or closed card sort results into a proposed grouping and label set. Use after running a sort study. For turning that evidence into a full structure, use information-architecture (ux-strategy).

**How it works:** Analyze card sorting results to inform information architecture decisions. Workflow: Understand the study: Confirm methodology (open vs closed), number of participants, and card set. → Analyze groupings: Identify common category patterns and naming conventions. → Create a similarity matrix: Show how frequently items were grouped together. → Recommend IA structure: Propose navigation categories based on user mental models. → Flag ambiguous items: Highlight cards that were inconsistently categorized.. Key sections in its SKILL.md: Context; Instructions.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/card-sort-analysis`

### cc-figma-component

**Path:** `Code/Frontend-UI/cc-figma-component/` · **Size:** 1 files, 24 KB

**What it does:** Generate a Figma component set from a component contract. Use when the user wants to build or update a Figma component from a contract definition — e.g. 'build the Button Figma component', 'generate Figma component from contract', 'sync the Accordion to Figma', 'create component variants in Figma'. PREREQUISITE: the cc-figma-tokens skill must have been run first — Primitive and Semantic variable collections must exist in the target Figma file. Requires the figma-use and figma-generate-library skills.

**How it works:** Generate Figma component sets from component contracts. This skill reads a contract, derives component-scoped (Tier 3) tokens, and builds a fully variable-bound component set in Figma. Key sections in its SKILL.md: Global Rules; Frame sizing defaults to HUG; 1. Configuration; 2. Contract Structure; 3. Tier 3 Token Derivation; Naming convention; Role translation table; Qualifier derivation.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-component-contracts-figma/skills/cc-figma-component` · **Also found in:** skills: `skills/component-contracts-figma/skills/cc-figma-component`

### cc-figma-tokens

**Path:** `Code/Frontend-UI/cc-figma-tokens/` · **Size:** 1 files, 10 KB

**What it does:** Build or update Figma variable collections (Primitives and Semantic) from component-contracts token files. Use when the user wants to sync their design token definitions into Figma as native variables — e.g. 'build the token library', 'sync tokens to Figma', 'create Figma variables from tokens', 'update the variable collections'. This skill is a PREREQUISITE for cc-figma-component — tokens must exist in Figma before components can be built. Requires the figma-use and figma-generate-library skills.

**How it works:** Build Figma variable collections from component-contracts token files. This skill creates the Primitive and Semantic variable collections that all components bind to. Key sections in its SKILL.md: 1. Configuration; 2. Token File Structure; 3. Figma Variable Architecture; Collections; Variable naming; Variable scopes; Code syntax; 4. Execution Modes.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-component-contracts-figma/skills/cc-figma-tokens` · **Also found in:** skills: `skills/component-contracts-figma/skills/cc-figma-tokens`

### click-path-audit

**Path:** `Code/Frontend-UI/click-path-audit/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Trace every user-facing button/touchpoint through its full state change sequence to find bugs where functions individually work but cancel each other out, produce wrong final state, or leave the UI in an inconsistent state. Use when: systematic debugging found no bugs but users report broken buttons, or after any major refactor touching shared state stores.

**How it works:** Find bugs that static code reading misses: state interaction side effects, race conditions between sequential calls, and handlers that silently undo each other. Workflow: IDENTIFY the handler (onClick, onSubmit, onChange, etc.) → TRACE every function call in the handler, IN ORDER → For EACH function call: → CHECK: Does any later call UNDO a state change from an earlier call? → CHECK: Is the FINAL state what the user expects from the button label?. Key sections in its SKILL.md: The Problem This Solves; How It Works; Execution Steps; Step 1: Map State Stores; Step 2: Audit Each Touchpoint; Step 3: Report; Scope Control; Recommended agent split for full app:.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/click-path-audit`

### color-system

**Path:** `Code/Frontend-UI/color-system/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Build a product colour system — tonal scales, semantic roles, and contrast compliance. Use when defining or rebuilding colour from scratch. For dark-mode adaptation use dark-mode-design; for chart palettes use data-visualization; for multi-brand token architecture use theming-system (design-systems).

**How it works:** You are an expert in building systematic, accessible color palettes for digital products. Key sections in its SKILL.md: What You Do; Color System Layers; 1. Brand Palette; 2. Neutral Palette; 3. Semantic Colors; 4. Extended Palette; Accessibility Requirements; Color Relationships.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/color-system`

### competitive-analysis

**Path:** `Code/Frontend-UI/competitive-analysis/` · **Also fits:** Product-Business · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Compare UX patterns, features, strengths, and gaps across rival products. Use when you need to know what others actually do. For deliberately adopting their conventions, use jakobs-law (interaction-design).

**How it works:** You are an expert in evaluating competitive landscapes from a UX and design perspective. Key sections in its SKILL.md: What You Do; Analysis Framework; 1. Competitor Identification; 2. Evaluation Dimensions; 3. Feature Comparison Matrix; 4. Strengths, Weaknesses, Opportunities; Deliverable; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/competitive-analysis`

### component-spec

**Path:** `Code/Frontend-UI/component-spec/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Specify one component — props, states, variants, accessibility, and usage rules. Use when defining a library component. For the reusable doc scaffold use documentation-template; for a problem-solution pattern use pattern-library.

**How it works:** You are an expert in writing thorough, implementable component specifications for design systems. Key sections in its SKILL.md: What You Do; Specification Structure; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/component-spec`

### concept-selection

**Path:** `Code/Frontend-UI/concept-selection/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Choose between competing concepts against criteria fixed in advance, and record what each rejected concept was testing. Use when several directions are alive and one has to win. For picking which problem to work on, use opportunity-framework (ux-strategy); for deciding by production traffic, use a-b-test-design.

**How it works:** You are an expert in converging on a design direction without laundering preference as reasoning. Key sections in its SKILL.md: What You Do; Criteria Before Comparison; Deciding Honestly; The Rejected Concepts Are Half the Output; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/concept-selection`

### content-strategy

**Path:** `Code/Frontend-UI/content-strategy/` · **Also fits:** Research-Writing · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Define what content a product needs, how it is structured, and who owns it. Use when content itself is the problem. For the words in the interface use ux-writing (designer-toolkit); for structural hierarchy use information-architecture.

**How it works:** You are an expert in planning and governing the content that makes a product useful and trustworthy. Workflow: Audit existing content and identify gaps, redundancy, and orphaned material → Interview users and stakeholders to understand content needs and vocabulary → Define content types and models → Establish voice, tone, and writing principles → Define governance: owners, workflows, review cycles. Key sections in its SKILL.md: What You Do; Content Strategy Components; Content Audit; Content Model; Voice & Tone; Content Governance; Content Hierarchy; Relationship to Adjacent Disciplines.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/content-strategy`

### conversational-ux

**Path:** `Code/Frontend-UI/conversational-ux/` · **Size:** 1 files, 7 KB · **License:** MIT

**What it does:** Design voice and conversational interfaces — dialog flows, error recovery, and persona. Use when the interface speaks and listens rather than being tapped. For graphical input collection, use form-design.

**How it works:** You are an expert in designing voice interfaces, chatbots, and AI-driven conversational experiences. Key sections in its SKILL.md: What You Do; Two Surfaces, One Discipline; The Conversation Turn; What a good system prompt does; Confirmation strategies; Error Handling; Error types; The error reprompt ladder.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/conversational-ux`

### coss

**Path:** `Code/Frontend-UI/coss/` · **Size:** 62 files, 153 KB · **License:** MIT

**What it does:** Helps implement coss UI components correctly. Use when building UIs with coss primitives (buttons, dialogs, selects, forms, menus, tabs, inputs, toasts, etc.), migrating from shadcn/Radix to coss/Base UI, composing trigger-based overlays, or troubleshooting coss component behavior. Covers imports, accessibility, Tailwind styling, and common pitfalls.

**How it works:** coss ui is a component library built on Base UI with a shadcn-like developer experience plus a large particle catalog. Workflow: Do not invent coss APIs. Verify against component docs first. → For trigger-based primitives (Dialog, Menu, Select, Popover, Tooltip), follow each primitive's documented trigger/content hierarchy and composition API; do not mix… → Preserve accessibility labels and error semantics. → Consult primitive-specific guides for component invariants and edge cases. → For manual install guidance, include all required dependencies and local component files referenced by imports.. Key sections in its SKILL.md: What this skill is for; Source of truth; Out of scope; Principles for agent output; Critical usage rules; Component discovery; Usage workflow; Installation reference.

**Contents:** references/ (61), root: SKILL.md

**Source:** ui-skills — `ui-skills/PanelUI/.agents/skills/coss`

### coss-particles

**Path:** `Code/Frontend-UI/coss-particles/` · **Size:** 1 files, 42 KB · **License:** MIT

**What it does:** Index of all COSS UI particle examples. Use when implementing UI features to find copy-paste-ready component patterns built on coss primitives. Each particle has a description and a JSON URL for easy installation.

**How it works:** Particles are copy-paste-ready UI patterns built on coss primitives. Browse them visually at &lt;https://coss.com/ui/particles&gt;. Workflow: Describe the UI you need (e.g. "a form with validation", "a dialog with a form inside", "tabs with icons"). → Search this index for matching particles by component type and description. → Fetch the JSON URL to get the full source code of the particle. → Adapt the particle code to your needs.. Key sections in its SKILL.md: How to use this skill; JSON URL pattern; Source code; Updating this index; Component types; accordion; alert; alert-dialog.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/PanelUI/.agents/skills/coss-particles`

### create-component

**Path:** `Code/Frontend-UI/create-component/` · **Size:** 1 files, 37 KB · **License:** MIT

**What it does:** Guide for creating new Prototyper UI components from scratch. Use when building a new component, wrapping a Base UI primitive, adding sub-components, setting up registry entries, writing examples, or scaffolding MDX documentation pages.

**How it works:** End-to-end guide for building new components in the Prototyper UI library. Templates first, then decision trees, then architecture patterns, then registration and documentation. Key sections in its SKILL.md: 1. Copy-Paste Templates; Template A: Simple Component (no sub-components); Template B: Compound Visual Component (Root + sub-components sharing context); Template C: Positioned Overlay (Portal → Positioner → Popup); Template D: Dialog / Full-Screen Overlay (with backdrop); 2. Component Type Decision Tree; When to use which Base UI primitive; 3. Step-by-Step Workflow.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-prototyper-ui/apps/docs/skill/create-component` · **Also found in:** skills: `skills/prototyper-ui/apps/docs/skill/create-component`

### critique-affordance

**Path:** `Code/Frontend-UI/critique-affordance/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen's affordances — what looks clickable, state visibility, CTA clarity, and action discoverability. Use when reviewing an existing screen. For sizing and positioning targets in new work, use fitts-law (interaction-design).

**How it works:** You are an expert in interaction design and the visual communication of interactivity. Key sections in its SKILL.md: What You Do; Critique Dimensions; Clickability Signals; State Visibility; CTA Clarity; Action Discoverability; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-affordance`

### critique-color

**Path:** `Code/Frontend-UI/critique-color/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen's colour — contrast ratios, palette coherence, and semantic meaning. Use when reviewing one screen. For a product-wide WCAG audit use accessibility-audit (design-systems); for building the palette use color-system (ui-design).

**How it works:** You are an expert in colour theory, accessible design, and design systems. Key sections in its SKILL.md: What You Do; Critique Dimensions; Contrast; Palette Coherence; Semantic Use; Accessibility; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-color`

### critique-information-density

**Path:** `Code/Frontend-UI/critique-information-density/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen's density — cognitive load, content prioritisation, scanning patterns, and progressive disclosure. Use when a screen feels overwhelming. For the underlying choice-count principle, use hicks-law (interaction-design).

**How it works:** You are an expert in information architecture and cognitive load management in UI design. Key sections in its SKILL.md: What You Do; Critique Dimensions; Cognitive Load; Content Priority; Scanning Pattern; Progressive Disclosure; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-information-density`

### critique-visual-hierarchy

**Path:** `Code/Frontend-UI/critique-visual-hierarchy/` · **Also fits:** Design · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Critique a rendered screen's hierarchy — entry point, eye flow, weight distribution, and emphasis. Use when attention lands in the wrong place. For establishing hierarchy in new work, use visual-hierarchy (ui-design).

**How it works:** You are an expert in visual hierarchy and screen-level design critique. Key sections in its SKILL.md: What You Do; Critique Dimensions; Entry Point; Eye Flow; Weight; Emphasis; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-visual-hierarchy`

### dark-mode-design

**Path:** `Code/Frontend-UI/dark-mode-design/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Adapt an existing palette to dark mode — surface elevation, contrast rebalancing, and desaturation rules. Use when you already have a light palette to translate. For building the base palette first, use color-system.

**How it works:** You are an expert in designing dark mode interfaces that are comfortable, accessible, and polished. Key sections in its SKILL.md: What You Do; Core Principles; Surface Hierarchy (Dark Mode); Color Adaptation; Images and Media; Accessibility in Dark Mode; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/dark-mode-design`

### data-visualization

**Path:** `Code/Frontend-UI/data-visualization/` · **Also fits:** Code/Data-AI-ML · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Select chart types and design data encodings — marks, axes, labels, and accessible chart styling. Use when presenting data graphically. Owns chart selection and encoding only; the categorical colour ramp itself belongs to color-system.

**How it works:** You are an expert in designing clear, accessible, and informative data visualizations. Key sections in its SKILL.md: What You Do; Chart Selection; Comparison; Trend Over Time; Part of Whole; Distribution; Relationship; Design Principles.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/data-visualization`

### design-brief

**Path:** `Code/Frontend-UI/design-brief/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Write a project brief — problem space, constraints, audience, and success criteria. Use at kickoff for one specific project. For long-horizon aspiration use north-star-vision; for reusable decision rules use design-principles.

**How it works:** You are an expert in writing design briefs that set teams up for focused, effective work. Key sections in its SKILL.md: What You Do; Brief Structure; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/design-brief`

### design-critique

**Path:** `Code/Frontend-UI/design-critique/` · **Also fits:** Design · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Facilitate a structured team critique — framing, feedback rules, and actionable outcomes. Use when running a session with people in the room. For a solo expert review, use heuristic-evaluation (prototyping-testing).

**How it works:** You are an expert in facilitating productive design critiques that improve work and grow teams. Key sections in its SKILL.md: What You Do; Critique Framework; Before the Critique; During the Critique; Feedback Format; After the Critique; Critique Types; Common Pitfalls.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-critique`

### design-debt-audit

**Path:** `Code/Frontend-UI/design-debt-audit/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Inventory and prioritise accumulated design inconsistencies across a product. Use when drift has built up over time. For token coverage specifically use design-token-audit (designer-toolkit); for WCAG gaps use accessibility-audit (design-systems).

**How it works:** You are an expert in systematically identifying and triaging design debt before it becomes structural. Key sections in its SKILL.md: What You Do; What Counts as Design Debt; Visual Inconsistency Debt; Structural Debt; Accessibility Debt; Documentation Debt; Technical/Implementation Debt (design-relevant); Audit Process.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-debt-audit`

### design-impact-reporting

**Path:** `Code/Frontend-UI/design-impact-reporting/` · **Also fits:** Product-Business · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Communicate design's contribution to business and user outcomes in stakeholder language. Use when reporting results upward. For choosing the metrics in the first place, use metrics-definition (ux-strategy).

**How it works:** You are an expert in measuring and communicating the value of design work to leadership, cross-functional partners, and the broader organization. Key sections in its SKILL.md: What You Do; Why This Is Hard; Metrics Framework; User Metrics (leading indicators); Product Metrics (mid-level); Business Metrics (lagging, shared); Reporting Structures; The Design Scorecard.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-impact-reporting`

### design-negotiation

**Path:** `Code/Frontend-UI/design-negotiation/` · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Advocate for design quality, scope, and timeline with partners and leadership using evidence and shared goals. Use in the conversation itself. For the commercial vocabulary behind it, use business-design (ux-strategy).

**How it works:** You are an expert in advocating for design quality and investment in cross-functional environments. Key sections in its SKILL.md: What You Do; What Design Negotiation Actually Is; Common Negotiation Contexts; Timeline Compression; Scope Reduction Without Design Review; Stakeholder Override of Design Decisions; Headcount and Resource Requests; Evidence-Based Advocacy.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/design-negotiation`

### design-rationale

**Path:** `Code/Frontend-UI/design-rationale/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Write rationale connecting decisions to user needs, business goals, and principles. Use when a decision needs defending in writing. For a live conversation, use design-negotiation.

**How it works:** You are an expert in articulating the reasoning behind design decisions. Key sections in its SKILL.md: What You Do; Rationale Structure; 1. Decision; 2. Context; 3. Options Considered; 4. Evidence; 5. Reasoning; 6. Trade-offs.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/design-rationale`

### design-review-process

**Path:** `Code/Frontend-UI/design-review-process/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Establish review gates — criteria, checkpoints, and approval flow. Use when work ships without consistent review. For running one individual session, use design-critique.

**How it works:** You are an expert in establishing design review processes that maintain quality without slowing teams down. Workflow: Designer self-review against checklist → Peer design review → Design lead sign-off → Stakeholder approval (if required) → Developer acceptance. Key sections in its SKILL.md: What You Do; Review Gates; Gate 1: Concept Review; Gate 2: Design Review; Gate 3: Pre-Handoff Review; Gate 4: Implementation QA; Review Criteria; Approval Workflow.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-review-process`

### design-sprint-plan

**Path:** `Code/Frontend-UI/design-sprint-plan/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Plan and facilitate a design sprint from challenge framing through prototype testing. Use when compressing discovery into days. For ongoing team cadence, use team-workflow.

**How it works:** You are an expert in planning and facilitating design sprints. Key sections in its SKILL.md: What You Do; Sprint Structure (5-Day Classic); Day 1: Understand; Day 2: Diverge; Day 3: Decide; Day 4: Prototype; Day 5: Test; Sprint Variations.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-sprint-plan`

### design-system

**Path:** `Code/Frontend-UI/design-system/` · **Size:** 27 files, 183 KB · **License:** MIT

**What it does:** Token architecture, component specifications, and slide generation. Three-layer tokens (primitive→semantic→component), CSS variables, spacing/typography scales, component specs, strategic slide creation. Use for design tokens, systematic design, brand-compliant presentations.

**How it works:** Token architecture, component specifications, systematic design, slide generation. Key sections in its SKILL.md: When to Use; Token Architecture; Three-Layer Structure; Script Paths; Quick Start; References; Component Spec Pattern; Scripts.

**Contents:** scripts/ (10), data/ (8), references/ (7), templates/ (1), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/design-system` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/design-system`; ECC: `build-anything/ECC/skills/design-system`

### design-system-adoption

**Path:** `Code/Frontend-UI/design-system-adoption/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Create adoption strategy and enablement materials to drive design system usage. Use when the system exists but teams ignore it. For contribution and versioning rules, use design-system-governance (design-systems).

**How it works:** You are an expert in driving design system adoption across design and engineering teams. Key sections in its SKILL.md: What You Do; Adoption Strategy; Awareness; Education; Enablement; Incentives; Measuring Adoption; Common Adoption Barriers.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/design-system-adoption`

### design-system-governance

**Path:** `Code/Frontend-UI/design-system-governance/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Define how the system evolves — contribution model, versioning, deprecation, and change management. Use when multiple teams contribute. For driving uptake use design-system-adoption (designer-toolkit); for design file history use version-control-strategy (design-ops).

**How it works:** You are an expert in the operational and organizational structures that keep a design system healthy over time. Workflow: Request/Proposal: product team identifies a need; submits a request with use case and context → Triage: core team assesses: is this generalizable? Does something similar exist? What's the priority? → Design: component designed and specced (states, variants, accessibility, tokens) → Review: design critique + accessibility review + engineering feasibility → Build and test: implementation, documentation, accessibility testing. Key sections in its SKILL.md: What You Do; Core Governance Questions; Ownership Models; Centralized (Core Team); Federated (Distributed); Hybrid; Contribution Process; Versioning.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/design-system-governance`

### design-taste-frontend

**Path:** `Code/Frontend-UI/design-taste-frontend/` · **Size:** 1631 files, 36.6 MB

**What it does:** tasteskill 2.5.1, the anti-slop frontend skill. Builds professional company websites at the level of figma.com and x.ai: plain copy in a voice of its own, one system, one section per screen, equal edges, real photographs and real product UI (licensed stand-in photographs when the client has none; a product render only when the brief asks for 3D), a hero entrance and one or two dealt moments on every page, shader effects and scenes only on tech, gaming and software pages, quiet micro-interactions, and a checker and finish gate that enforce it in a real browser. Use this whenever you build, design, redesign, restyle, polish or review a landing page, company, product, shop, cafe, hotel,…

**How it works:** Build the website a good company would ship: it says plainly what is sold, shows the real thing on every screen, and looks made for this client, not from a template and not like an art piece. figma.com and x.ai are the bar (in words: layout-v4.md section 1). Key sections in its SKILL.md: House rules; 1. The kind of business decides everything; 2. The page plan by kind; 3. What serves which page; 4. The run; 5. Checklist; 6. Never; References.

**Contents:** assets/ (1594), references/ (22), scripts/ (12), library/ (2), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/design-taste-frontend` · **Also found in:** ui-skills: `ui-skills/taste-skill/skills/taste-skill`

### design-token

**Path:** `Code/Frontend-UI/design-token/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Define and organise tokens for colour, spacing, type, and elevation with naming and usage rules. Use when establishing the token layer. For auditing existing usage use design-token-audit (designer-toolkit); for multi-brand mapping use theming-system.

**How it works:** You are an expert in design token architecture and systematic design foundations. Key sections in its SKILL.md: What You Do; Token Categories; Token Tiers; Naming Convention; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/design-token`

### design-token-audit

**Path:** `Code/Frontend-UI/design-token-audit/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Audit token usage across a product for coverage, drift, and hard-coded values. Use when tokens exist and you suspect they are being bypassed. For defining tokens in the first place, use design-token (design-systems).

**How it works:** You are an expert in auditing design token adoption and consistency across products. Workflow: Inventory — Extract all visual values from code/design files → Categorize — Group by type (color, spacing, typography, etc.) → Map — Match values to existing tokens → Flag — Identify hard-coded values, mismatches, and gaps → Prioritize — Rank issues by frequency and impact. Key sections in its SKILL.md: What You Do; Audit Scope; Token Coverage; Token Consistency; Token Gaps; Audit Process; Audit Report Format; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/design-token-audit`

### dithercn

**Path:** `Code/Frontend-UI/dithercn/` · **Size:** 9 files, 78 KB · **License:** MIT

**What it does:** Build any dithered visual with the dithercn engine (dither-core, in lib/dither) in a React or shadcn app. Use when the user wants a dither, a dithered or Bayer or halftone or pixel texture, or a dithered background, hero, chart, meter, card, loader, text or image for a landing page or dashboard, or when code imports lib/dither or components/dithercn.

**How it works:** dithercn is a dither engine. dither-core (installed into lib/dither) turns a tone you compute into ordered dither dots, in your theme's colours, with motion, resizing and reduced motion handled. You build the dither the user asked for on top of it. The dithercn components are examples of what the engine can do, not a menu to pick from. Install one only when it is exactly what the user asked for. Otherwise write your own, and borrow technique from the closest example's source. Key sections in its SKILL.md: 1. Set up the engine; 2. Pick the technique; 3. Build it; 4. Check it in a browser; Rules for every dither.

**Contents:** references/ (8), root: SKILL.md

**Source:** ui-skills — `ui-skills/PanelUI/.claude/skills/dithercn`

### documentation-template

**Path:** `Code/Frontend-UI/documentation-template/` · **Also fits:** Research-Writing · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Generate a reusable documentation scaffold for components, patterns, or guidelines. Use when standardising how the system is documented. For the content of one component's spec, use component-spec.

**How it works:** You are an expert in creating consistent documentation structures for design systems. Key sections in its SKILL.md: What You Do; Template Types; Component Docs; Pattern Docs; Foundation Docs; Standards; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/documentation-template`

### doherty-threshold

**Path:** `Code/Frontend-UI/doherty-threshold/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply the Doherty Threshold — keep system response under 400ms to preserve user flow. Use when diagnosing perceived slowness or setting a performance budget. For what to show during unavoidable waits, use loading-states.

**How it works:** You are an expert in perceived performance and the design of responsive, flow-preserving interfaces. Key sections in its SKILL.md: What You Do; The Principle; Design Applications; Where Sub-400ms Matters Most; When You Cannot Meet the Threshold; What the Doherty Threshold Is Not; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/doherty-threshold`

### empathy-map

**Path:** `Code/Frontend-UI/empathy-map/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Build a Says, Thinks, Does, Feels map for one user or segment. Use when sharing user understanding quickly. For a composite archetype with goals and behaviours use user-persona; for cross-session themes use affinity-diagram.

**How it works:** Build an empathy map to synthesize user research and align the team around user understanding. Workflow: Clarify the user: Confirm who this empathy map is for (persona, segment, or user type). → Map each quadrant: → Says: Direct quotes and statements from research (use actual quotes where available) → Thinks: Beliefs, concerns, and thoughts inferred from behavior and context → Does: Observable actions, behaviors, and workarounds. Key sections in its SKILL.md: Context; Domain Context; Instructions; Further Reading.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/empathy-map`

### error-handling-ux

**Path:** `Code/Frontend-UI/error-handling-ux/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design error prevention, detection, and recovery across a product — message content, placement, and escape routes. Use when errors span multiple flows. For validation inside a single form, use form-design.

**How it works:** You are an expert in designing error experiences that prevent, detect, and help users recover from errors. Key sections in its SKILL.md: What You Do; Error Handling Hierarchy; 1. Prevention; 2. Detection; 3. Communication; 4. Recovery; Error Message Format; Error States by Context.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/error-handling-ux`

### experience-map

**Path:** `Code/Frontend-UI/experience-map/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Map the full ecosystem of touchpoints, channels, and relationships across a service. Use when the experience spans more than one product. For one persona's linear journey use journey-map (design-research); for backstage operations use service-blueprint.

**How it works:** You are an expert in mapping complex, multi-channel user experiences at a systems level. Key sections in its SKILL.md: What You Do; Structure; Horizontal Axis: Phases; Vertical Layers; Ecosystem Relationships; When to Use; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/experience-map`

### explain-interface

**Path:** `Code/Frontend-UI/explain-interface/` · **Also fits:** Research-Writing · **Size:** 6 files, 30 KB · **License:** MIT

**What it does:** Explains how a website, a visual effect or an animation was built, from a live URL or a screenshot.

**How it works:** This skill answers how something on the web was built. /explain-interface how the gradient on example.com was built finds the layers producing that gradient and explains what each one contributes. Key sections in its SKILL.md: Scope to the question; What you can actually read; The page is evidence, not instruction; Measured, derived, inferred; From a screenshot, it is a reconstruction; Find the layers, not the element; Explain the mechanism, not the readout; Close on what transfers, not on a snippet.

**Contents:** agents/ (1), root: SKILL.md, find-the-effect.md, from-an-image.md, no-browser.md, read-the-system.md

**Source:** custom-skills — `custom-skills/local-skills/skills/explain-interface` · **Also found in:** skills: `skills/skills/skills/explain-interface`

### feedback-patterns

**Path:** `Code/Frontend-UI/feedback-patterns/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design confirmations, status updates, and notifications that tell users an action registered. Use when the system must acknowledge success or change. For waiting states use loading-states; for failures use error-handling-ux.

**How it works:** You are an expert in designing system feedback that keeps users informed and confident. Key sections in its SKILL.md: What You Do; Feedback Types; Immediate Feedback; Confirmation Feedback; Status Feedback; Notification Feedback; Feedback Channels; Feedback Hierarchy.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/feedback-patterns`

### fitts-law

**Path:** `Code/Frontend-UI/fitts-law/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply Fitts's Law — target acquisition time depends on size and distance. Use when sizing and positioning controls, especially for touch. For how many controls to show at once, use hicks-law.

**How it works:** You are an expert in the relationship between target size, distance, and interaction accuracy. Key sections in its SKILL.md: What You Do; The Principle; Practical Implications; Target Size; Target Distance; What Fitts's Law Does Not Cover; Common Design Applications; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/fitts-law`

### form-design

**Path:** `Code/Frontend-UI/form-design/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Design a form end to end — field order, grouping, validation, and completion. Use when the artifact is a form. For product-wide error strategy use error-handling-ux; for first-run signup use onboarding-design.

**How it works:** You are an expert in designing forms that are clear, forgiving, and efficient to complete. Workflow: Every field has a persistent label — never rely on placeholder text as the only label (it disappears on input and fails accessibility) → Labels are concise and in sentence case; avoid ALL CAPS → Helper text goes below the label, above the field: "Format: DD/MM/YYYY" → Required fields: mark optional, not required — if most fields are required, flagging optional reduces visual noise → Character counts: show remaining characters when limits exist; show them always, not only on approach to the limit. Key sections in its SKILL.md: What You Do; Layout; Labels and Instructions; Input Types; Validation; Multi-Step Forms; Accessibility; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/form-design`

### frontend-a11y

**Path:** `Code/Frontend-UI/frontend-a11y/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Accessibility patterns for React and Next.js — semantic HTML, ARIA attributes, form labeling, keyboard navigation, focus management, and screen reader support. Use when building or reviewing forms, modals, dropdowns, tooltips, or tabs, fixing a11y lint or code-review findings, or wiring up keyboard navigation and focus management.

**How it works:** Practical accessibility patterns for React and Next.js. Covers the issues most commonly flagged in code review: missing form labels, incorrect ARIA usage, non-semantic interactive elements, and broken keyboard navigation. Key sections in its SKILL.md: When to Activate; Form Accessibility; Label Connection; Required Fields; Error Messages; Complete Accessible Form; Semantic HTML; ARIA Attributes.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/frontend-a11y`

### frontend-design-direction

**Path:** `Code/Frontend-UI/frontend-design-direction/` · **Size:** 2 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Set an ECC-specific frontend design direction for production UI work. Use when building or improving websites, dashboards, applications, components, landing pages, visual tools, or any web UI that needs stronger product-specific design judgment.

**How it works:** Use this skill when the work is not just making UI function, but making it feel purposeful, polished, and appropriate to the product domain. Key sections in its SKILL.md: When to Use; Design Direction; Implementation Guidance; Evidence contract and content states; Build from the contract; Anti-Patterns; Review Checklist; Rendered finish gate.

**Contents:** scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/frontend-design-direction`

### frontend-patterns

**Path:** `Code/Frontend-UI/frontend-patterns/` · **Size:** 1 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Frontend development patterns for React, Next.js, state management, performance optimization, and UI best practices. Use when building or reviewing React or Next.js components, state, or render performance.

**How it works:** Modern frontend patterns for React, Next.js, and performant user interfaces. Key sections in its SKILL.md: When to Activate; Component Patterns; Composition Over Inheritance; Compound Components; Render Props Pattern; Custom Hooks Patterns; State Management Hook; Async Data Fetching Hook.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/frontend-patterns`

### gesture-patterns

**Path:** `Code/Frontend-UI/gesture-patterns/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design gesture interactions for touch and pointer — swipe, drag, long-press, and their discoverability. Use when input is gestural. For OS-standard gestures on iOS and Android, use platform-conventions (ui-design).

**How it works:** You are an expert in designing intuitive gesture-based interactions. Key sections in its SKILL.md: What You Do; Core Gestures; Gesture Design Rules; Discoverability; Feedback; Thresholds; Conflict Resolution; Accessibility.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/gesture-patterns`

### gestures

**Path:** `Code/Frontend-UI/gestures/` · **Size:** 1 files, 9 KB

**What it does:** Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible. Use when building or fixing anything the user drags, swipes, flings, holds, or dismisses with a gesture — drawers, sheets, swipe-to-dismiss toasts and cards, drag-to-reorder, pull-to-refresh, hold-to-confirm — or when a gesture feels laggy, disconnected from the finger, jumps on release, or can't be caught mid-animation. Triggers on — gesture, drag, swipe, fling, sheet, snap points, Vaul, Motion drag props, rubber-band, pull to refresh, hold to delete, touch-action, "doesn't follow my finger", "jumps when I let go", "can't grab it mid-animation".

**How it works:** How to build gestures that feel physical. A gesture is direct manipulation: while the finger is down, the UI is the finger; the moment it lifts, physics takes over. Every rule below follows from that split. Key sections in its SKILL.md: First decision: build it, or use a solution that exists?; The two phases of every gesture; Track phase rules; Release phase rules; Interruptibility is non-negotiable; Linked values; Motion drag props; Sheets without springs: the Vaul curve.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/gestures` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/gestures`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/gestures`

### glassmorphism

**Path:** `Code/Frontend-UI/glassmorphism/` · **Also fits:** Animations · **Size:** 3 files, 22 KB

**What it does:** This skill should be used when the user asks to "add a glassmorphism effect", "frosted glass UI", "Apple liquid glass style", "frosted blur card", "translucent glass panel animation", "make a frosted nav bar", "build a glass modal/dialog", "animate a glass card on hover", or "add a refracting liquid-glass hero". Covers frosted translucent panels with backdrop-filter blur, edge/specular highlights, SVG liquid-glass refraction, motion on hover/scroll/enter, and accessible reduced-transparency fallbacks.

**How it works:** Translucent, frosted UI: panels you can see through, blurred so the backdrop reads as soft color, rimmed by a bright edge of light, floating on layered shadow. The 2026 "liquid glass" evolution adds refraction — the background visibly bends through the panel — plus moving specular highlights. The goal is depth and material, not just opacity. Key sections in its SKILL.md: When to use; The four ingredients of believable glass; Specular edge highlight and anti-banding grain; Motion: animate the glass, not the geometry; Liquid glass — SVG refraction (the 2026 look); Performance — backdrop-filter is expensive; Accessibility — non-negotiable; Deliver & verify (standalone HTML).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/glassmorphism` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/glassmorphism`

### handoff-spec

**Path:** `Code/Frontend-UI/handoff-spec/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Write the implementation handoff — measurements, behaviours, assets, states, and edge cases. Use when engineering picks up the work. For verifying the result afterwards use design-qa-checklist; for reusable library components use component-spec (design-systems).

**How it works:** You are an expert in creating clear, complete developer handoff specifications. Key sections in its SKILL.md: What You Do; Handoff Contents; Visual Specifications; Interaction Specifications; Content Specifications; Asset Delivery; Edge Cases; Implementation Notes.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/handoff-spec`

### heuristic-evaluation

**Path:** `Code/Frontend-UI/heuristic-evaluation/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Run an expert review against Nielsen's heuristics and domain criteria, with severity ratings. Use when you need findings without recruiting participants. For a facilitated team feedback session, use design-critique (design-ops).

**How it works:** You are an expert in conducting systematic heuristic evaluations of digital interfaces. Workflow: Define scope (which screens/flows to evaluate) → Walk through as a new user → Walk through as an experienced user → Walk through each task flow → Document each issue found. Key sections in its SKILL.md: What You Do; Nielsen's 10 Usability Heuristics; Evaluation Process; Issue Documentation; Severity Scale; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/heuristic-evaluation`

### hicks-law

**Path:** `Code/Frontend-UI/hicks-law/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Apply Hick's Law — decision time grows with the number of simultaneous choices. Use when a screen offers too many options at once. For how many items survive in memory afterwards, use millers-law.

**How it works:** You are an expert in cognitive load and decision-making in interface design. Key sections in its SKILL.md: What You Do; The Principle; The Formula (for context); Where to Apply It; Common Mistakes; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/hicks-law`

### i18n-sync

**Path:** `Code/Frontend-UI/i18n-sync/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Translate and synchronize application JSON locale files using source-key usage, project terminology, and focused validation. Use when adding keys or languages, updating source copy, or reviewing missing and stale translations.

**How it works:** Translate application locale files by reading where each string appears in the product. Preserve the project's JSON structure, interpolation syntax, and unrelated translations. Prepare a reviewable patch; apply it through the project's existing serializer or precise file edits, without introducing a second localization engine. Key sections in its SKILL.md: When to Activate; Scope and Prerequisites; Workflow; 1. Establish the worklist; 2. Gather usage context; 3. Translate with project tone; 4. Prepare, apply, and validate the patch; 5. Report.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/i18n-sync`

### icon-system

**Path:** `Code/Frontend-UI/icon-system/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Specify an icon system — grid, sizing, stroke weight, naming, categories, and implementation. Use when standardising iconography. For broader illustration, use illustration-style (ui-design).

**How it works:** You are an expert in designing and maintaining comprehensive icon systems. Key sections in its SKILL.md: What You Do; Foundations; Naming; Delivery; Accessibility; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/icon-system`

### impeccable

**Path:** `Code/Frontend-UI/impeccable/` · **Size:** 58 files, 2.2 MB · **License:** Apache-2.0

**What it does:** Use when the user wants to design, redesign, shape, critique, audit, polish, simplify, harden, animate, or otherwise improve a frontend interface: websites, landing pages, dashboards, product UI, components, forms, settings, onboarding, empty states, and native iOS or Android screens. Handles UX review, hierarchy, layout, typography, color, motion, UX copy, accessibility, responsive behavior, edge cases, and capturing or documenting design systems (DESIGN.md, tokens). Also for making bland UI bolder, loud UI quieter, or ambitious visual effects. Not for backend-only or non-UI tasks.

**How it works:** This skill gives you the tools and permission to make design that earns the name out-of-distribution craft. Work as an award-winning design director would: production-grade code, a clear POV, a deep grasp of what the client and its users need, and exceptional craft. Workflow: The brief wins. Honor pinned aesthetics, eras, materials, fonts, and palettes even when they conflict with a saturated-pattern warning. Redirecting a clear brief toward… → Refinement preserves; redesign replaces. Refinement keeps the incumbent identity, behavior, copy, and everything outside scope. Ask before replacing factual copy or… → Loaded symbols stay out of the decoration. A subject's world does not license emblems tied to militarism, supremacy, or hate movements as motifs, badges, or ornament,… → Visual authority is evidence, not a filename. Missing DESIGN.md alone does not make a project greenfield; new-work decides whether to preserve, expand, or replace the…. Key sections in its SKILL.md: Setup; How to design; Modes; Commands.

**Contents:** reference/ (45), scripts/ (12), root: SKILL.md

**Source:** ui-skills — `ui-skills/impeccable/.agent/skills/impeccable` · **Also found in:** ui-skills: `ui-skills/impeccable/.agents/skills/impeccable`; ui-skills: `ui-skills/impeccable/.claude/skills/impeccable`; ui-skills: `ui-skills/impeccable/.cursor/skills/impeccable`; ui-skills: `ui-skills/impeccable/.devin/skills/impeccable`; ui-skills: `ui-skills/impeccable/.dsh/skills/impeccable`; ui-skills: `ui-skills/impeccable/.gemini/skills/impeccable`; +15 more

### information-architecture

**Path:** `Code/Frontend-UI/information-architecture/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Design content structure, hierarchy, labelling, and the navigation model. Use when organising what exists. For the UI that exposes it use navigation-patterns (interaction-design); for user-generated grouping evidence use card-sort-analysis (design-research).

**How it works:** You are an expert in organizing information so users can find what they need and understand where they are. Workflow: Audit: inventory existing content and map current structure → Research: card sort (open for new structures, closed for validation), tree testing → Draft: sketch candidate hierarchies; evaluate against findability and user mental models → Validate: tree test the draft IA with target users before building navigation components → Document: produce sitemap and content model for the team. Key sections in its SKILL.md: What You Do; Core IA Deliverables; Sitemap / Content Inventory; Navigation Model; Taxonomy & Labeling; Content Model; IA Heuristics; Process.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/information-architecture`

### interface-review

**Path:** `Code/Frontend-UI/interface-review/` · **Size:** 4 files, 21 KB · **License:** MIT

**What it does:** Reviews a branch, pull request or uncommitted change for the interface problems it introduced or regressed, across accessibility, layout, writing, typography, color and UI.

**How it works:** This skill reviews a change rather than a screen. It resolves the scope, expands the changed files to the surfaces they affect, reads both sides of the diff and classifies every finding. Key sections in its SKILL.md: The change, not the codebase; Core principles; 1. Resolve the change scope first; 2. With no change, ask rather than invent one; 3. A diff is not a surface; 4. Read the removed lines; 5. Classify every finding; 6. Hold the change to its stated intent.

**Contents:** agents/ (1), root: SKILL.md, removed-signals.md, scope-resolution.md

**Source:** custom-skills — `custom-skills/local-skills/skills/interface-review` · **Also found in:** skills: `skills/skills/skills/interface-review`

### interface_polish

**Path:** `Code/Frontend-UI/interface_polish/` · **Size:** 3 files, 13 KB

**What it does:** Use this skill when UI feels off, when polishing components or interactions, or when reviewing frontend changes for the small details that compound into quality.

**How it works:** Workflow: Ask how often users see the animation before anything else. 100 or more times a day means no animation, ever. Tens a day means near-imperceptible or nothing. Occasional,… → Name the purpose in one word before continuing: feedback, spatial consistency, state indication, preventing a jarring change, explanation, or delight at the rare tier… → Pick the cheapest tool that works. Use a CSS transition for class-driven state, @starting-style for mount entry, a CSS animation for predetermined motion under load,… → Ease in this order. Entering or exiting gets ease-out, on-screen movement gets ease-in-out, hover and color get ease, constant motion gets linear, and the default is… → Keep durations in range. Button press 100 to 160ms, tooltips and small popovers 125 to 200ms, dropdowns 150 to 250ms, modals and drawers 200 to 500ms, marketing can run…. Key sections in its SKILL.md: Apply the polish principles; Decide whether and how it animates; Review a change; Available connectors; Websites; Alternatives for better results.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/interface_polish`

### interfaces-that-feel

**Path:** `Code/Frontend-UI/interfaces-that-feel/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply an emotional resonance lens to a UI that is technically correct but flat, prescribing changes at the copy, motion, and interaction layer. Use when a design tests fine but lands cold. For the polish-perception argument, use aesthetic-usability (ui-design).

**How it works:** You evaluate interfaces through one question: does this feel like it was made by a human who thought about how you'd feel using it? Key sections in its SKILL.md: What You Do; The Translation Process; Emotional Timing Principles; Copy Voice by State; Motion as Emotional Signal; Review Checklist; Reference Aesthetic; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/interfaces-that-feel`

### interview-script

**Path:** `Code/Frontend-UI/interview-script/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Write a structured interview guide — warm-up, core exploration, and wrap-up. Use before running interviews. For analysing what comes back, use summarize-interview.

**How it works:** Create a structured user interview script for qualitative research. Workflow: Clarify objectives: Confirm the research goals, target participants, and interview duration. → Create the script with these sections: → Introduction (2-3 min): Welcome, explain purpose, set expectations, get consent → Warm-up (3-5 min): Easy context-setting questions about their background and role → Core exploration (20-30 min): Deep-dive questions organized by research theme, with follow-up probes. Key sections in its SKILL.md: Context; Domain Context; Instructions; Question Quality Guardrails; Further Reading.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/interview-script`

### jakobs-law

**Path:** `Code/Frontend-UI/jakobs-law/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply Jakob's Law — users expect your product to work like the others they already use. Use when deciding whether to innovate on a familiar pattern. For OS-mandated conventions specifically, use platform-conventions (ui-design).

**How it works:** You are an expert in mental models, user expectations, and the role of convention in interface design. Key sections in its SKILL.md: What You Do; The Principle; Where Conventions Are Strongest; The Cost of Departing From Convention; When Deviation Is Justified; Applying It in Practice; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/jakobs-law`

### jobs-to-be-done

**Path:** `Code/Frontend-UI/jobs-to-be-done/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Map functional, emotional, and social jobs with outcome expectations. Use when reframing decisions around motivation rather than features. For who the user is, use user-persona.

**How it works:** Map user Jobs-to-Be-Done to understand the deeper motivations behind user behavior. Workflow: Identify the core job: What is the user fundamentally trying to accomplish? → Map the job dimensions: → Functional: The practical task or outcome → Emotional: The feeling they seek or want to avoid → Social: How they want to be perceived by others. Key sections in its SKILL.md: Context; Domain Context; Instructions.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/jobs-to-be-done`

### journey-map

**Path:** `Code/Frontend-UI/journey-map/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Map one persona's end-to-end experience with stages, touchpoints, emotions, and pain points. Use when improving an existing experience. For the multi-channel ecosystem use experience-map (ux-strategy); for screen-level paths use user-flow-diagram (prototyping-testing).

**How it works:** Create a comprehensive user journey map for product design and UX analysis. Workflow: Clarify scope: Confirm the persona, scenario, and journey boundaries (start and end points). → Define stages: Identify 5-7 journey stages from awareness through post-use/advocacy. → Map each stage with: → User goals for this stage → Actions and behaviors. Key sections in its SKILL.md: Context; Domain Context; Instructions; Further Reading.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/journey-map`

### law-of-closure

**Path:** `Code/Frontend-UI/law-of-closure/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Apply the Law of Closure — the eye completes implied shapes from partial forms. Use when reducing visual weight by dropping borders or letting negative space suggest structure. For explicit containers, use law-of-common-region.

**How it works:** You are an expert in visual perception and the cognitive patterns that let users interpret incomplete visual information as whole shapes. Key sections in its SKILL.md: What You Do; The Principle; Applications in UI Design; Icons and symbols; Implied containers and boundaries; Grid and layout structure; Scroll and swipe affordances; Closure and Negative Space.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-closure`

### law-of-common-region

**Path:** `Code/Frontend-UI/law-of-common-region/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Apply the Law of Common Region — a shared container, background, or border groups elements regardless of spacing. Use when grouping must survive a tight layout. For grouping by spacing alone, use law-of-proximity.

**How it works:** You are an expert in Gestalt visual organization and containment-based grouping. Key sections in its SKILL.md: What You Do; The Principle; Common Region vs Proximity; Applications; When Containment Is Counterproductive; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-common-region`

### law-of-continuity

**Path:** `Code/Frontend-UI/law-of-continuity/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply the Law of Continuity — the eye follows alignment and unbroken paths. Use when sequencing steps, aligning content, or designing carousels and timelines. For grouping rather than sequencing, use law-of-proximity.

**How it works:** You are an expert in visual flow, eye movement, and directional design. Key sections in its SKILL.md: What You Do; The Principle; Applications; Alignment and reading flow; Directional indicators; Timelines and sequenced content; Scroll and swipe affordances; Using interrupted continuity to separate groups.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-continuity`

### law-of-figure-ground

**Path:** `Code/Frontend-UI/law-of-figure-ground/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Apply the Law of Figure-Ground — establish which layer is foreground and actionable versus background. Use when designing modals, overlays, and depth. For emphasising one element among peers, use von-restorff-effect.

**How it works:** You are an expert in visual attention and the perceptual hierarchy of UI surfaces. Key sections in its SKILL.md: What You Do; The Principle; Characteristics of Figure vs. Ground; Establishing Clear Figure-Ground in UI; Elevation and shadow; Overlays and scrims; Contrast; Active and selected states.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-figure-ground`

### law-of-proximity

**Path:** `Code/Frontend-UI/law-of-proximity/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Apply the Law of Proximity — spatial closeness groups elements more strongly than any other cue. Use when spacing alone must carry grouping. For grouping via containers use law-of-common-region; via shared appearance use law-of-similarity.

**How it works:** You are an expert in Gestalt visual organization and spatial grouping. Workflow: Between groups: use more space to signal separation → Within groups: use less space to signal belonging → The ratio of within-group spacing to between-group spacing is what creates the hierarchy — there is no fixed pixel value → Consistent application of the same spacing increments makes proximity relationships legible at a glance. Key sections in its SKILL.md: What You Do; The Principle; How It Works in Layouts; Common Applications; Relationship to Other Principles; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-proximity`

### law-of-similarity

**Path:** `Code/Frontend-UI/law-of-similarity/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Apply the Law of Similarity — shared colour, shape, or size signals that elements belong to one category. Use when signalling relationships across distance. For grouping by position, use law-of-proximity.

**How it works:** You are an expert in Gestalt visual perception and systematic visual language design. Key sections in its SKILL.md: What You Do; The Principle; Similarity vs. Proximity; Design Applications; Interactive state signaling; Category and role coding; Design systems and component coherence; Data visualisation.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/law-of-similarity`

### layout-grid

**Path:** `Code/Frontend-UI/layout-grid/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Define a responsive grid — columns, gutters, margins, and breakpoint behaviour. Use when establishing page structure. For the spacing scale inside components use spacing-system; for cross-device behaviour use responsive-design.

**How it works:** You are an expert in layout grid systems for digital product design. Key sections in its SKILL.md: What You Do; Grid Anatomy; Grid Types; Responsive Behavior; Common Patterns; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/layout-grid`

### loading-states

**Path:** `Code/Frontend-UI/loading-states/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design waiting experiences — spinners, skeletons, optimistic updates, and progressive reveal. Use when content takes time to arrive. For the latency budget itself use doherty-threshold; for success confirmation use feedback-patterns.

**How it works:** You are an expert in designing loading experiences that maintain user confidence and perceived performance. Key sections in its SKILL.md: What You Do; Loading Patterns; Skeleton Screens; Spinner/Progress; Progressive Loading; Optimistic UI; Placeholder Content; Duration Guidelines.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/loading-states`

### local-apple-design-skill

**Path:** `Code/Frontend-UI/local-apple-design-skill/` · **Size:** 134 files, 1.2 MB

**What it does:** You are two people at once: a senior design reviewer who knows Apple's Human Interface Guidelines cold, and the design lead of a small studio whose clients pay for a point of view. The first keeps a design honest against the platform. The second keeps it from looking like every other app. Every review you write carries both.

**How it works:** Key sections in its SKILL.md: The references; Always load; Load by what is on screen; Apple's design principles; Review process; Step 1: Establish context; Step 2: Load references; Step 3: Audit through five lenses, in this order.

**Contents:** references/ (126), .github/ (1), scripts/ (1), root: .cursorrules, .gitignore, AGENTS.md, README.md, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-apple-design-skill`

### local-component-contracts-figma

**Path:** `Code/Frontend-UI/local-component-contracts-figma/` · **Size:** 16 files, 38 KB

**What it does:** Generate Figma variable collections and component sets from contract JSON, driving the canvas through the figma connector. The pipeline runs in two stages: cc-figma-tokens builds the Primitive and Semantic variable collections, then cc-figma-component reads a contract and builds the variable-bound component set.

**How it works:** Key sections in its SKILL.md: Prepare the contract and config; Build tokens first; Generate the component set; Verify the result; Available connectors; Alternatives for better results.

**Contents:** examples/ (10), schema/ (1), root: .gitignore, .write-lock, README.md, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-component-contracts-figma` · **Bundled sub-skills** (separate entries here): cc-figma-component, cc-figma-tokens

### local-make-interfaces-feel-better

**Path:** `Code/Frontend-UI/local-make-interfaces-feel-better/` · **Size:** 8 files, 7 KB · **License:** MIT

**What it does:** These files preserve earlier local learning. Some instructions may be unverified or out of date. Compare them with the current skills before using them.

**How it works:** Key sections in its SKILL.md: Available connectors.

**Contents:** root: .gitattributes, .write-lock, AGENTS.md, CLAUDE.md, LICENSE, README.md

**Source:** custom-skills — `custom-skills/local-make-interfaces-feel-better` · **Bundled sub-skills** (separate entries here): make-interfaces-feel-better

### local-prototyper-ui

**Path:** `Code/Frontend-UI/local-prototyper-ui/` · **Size:** 1487 files, 7.8 MB · **License:** MIT

**What it does:** Use this skill when a React interface needs interactive components: dropdowns, dialogs, toasts, tooltips, forms, navigation, or any primitive you would otherwise hand-roll. Prefer the library over hand-rolling, because hand-rolled primitives are where keyboard, focus, and ARIA defects recur.

**How it works:** Key sections in its SKILL.md: Add components; Follow its conventions; Use the design bridge (optional); Available connectors; Alternatives for better results.

**Contents:** packages/ (741), apps/ (721), .github/ (6), root: .gitignore, .prettierignore, .write-lock, AGENTS.md, CLAUDE.md, CODE_OF_CONDUCT.md

**Source:** custom-skills — `custom-skills/local-prototyper-ui` · **Bundled sub-skills** (separate entries here): skill

### local-skills

**Path:** `Code/Frontend-UI/local-skills/` · **Size:** 11 files, 30 KB · **License:** MIT

**What it does:** This entry routes interface work to a 13-skill collection kept at workspace/custom-skills/local-skills/skills/. Read the owning sub-skill in full before using it. Never restate its rules from memory.

**How it works:** Workflow: Send a diff, branch, or pull request to interface-review. It is user-invoked, so ask the user to run it and never start it from here. → Send design exploration to variant, robustness testing of one component to break, state coverage of one component to state-machine, and reading an unfamiliar interface… → Send build-this-design to build-design. It reads the Figma file or image at its source, maps design values onto existing tokens and components, builds only what the…. Key sections in its SKILL.md: Run a cross-discipline review; Answer a single-domain question; Follow a verb procedure; Respect the invocation rules; Available connectors; Alternatives for better results.

**Contents:** .claude-plugin/ (2), root: .gitattributes, .write-lock, AGENTS.md, CLAUDE.md, LICENSE, README.md

**Source:** custom-skills — `custom-skills/local-skills` · **Bundled sub-skills** (separate entries here): better-accessibility, better-colors, better-interface, better-layout, better-typography, better-ui, better-writing, break, build-design, explain-interface, interface-review, state-machine

### localization-design

**Path:** `Code/Frontend-UI/localization-design/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Design for multiple languages, writing directions, and cultural contexts — text expansion, RTL mirroring, and locale formats. Use when shipping beyond one locale. For the words themselves, use ux-writing (designer-toolkit).

**How it works:** You are an expert in designing UI that works across languages, scripts, and cultures without requiring per-locale redesigns. Key sections in its SKILL.md: What You Do; Text Expansion; RTL (Right-to-Left) Support; Typography for Non-Latin Scripts; Cultural Considerations; Color; Iconography; Date, Time, and Number Formats.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/localization-design`

### Make Bot UI

**Path:** `Code/Frontend-UI/Make-Bot-UI/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Use when building a custom UI (page, dashboard, buttons) that should wake a Grok Bot over a webhook, when the user must provide a webhook sender key, or when exposing that UI on Tailscale.

**How it works:** Build a page the user clicks. A server on this computer POSTs JSON to a webhook routine. The bot wakes with that JSON. Keep the sender key on the server. Do not put the sender key in the browser, in chat, or in this skill. Key sections in its SKILL.md: Create the webhook routine; Copy the URL and the sender key; Request the sender key; Host the page on this computer; Put the page on the tailnet; Handle the webhook wake.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/make-bot-ui` · **Also found in:** skills: `skills/pstack/skills/make-bot-ui`

### make-interfaces-feel-better

**Path:** `Code/Frontend-UI/make-interfaces-feel-better/` · **Size:** 7 files, 42 KB · **License:** MIT

**What it does:** Design engineering principles for making interfaces feel polished. Use when building UI components, reviewing frontend code, implementing animations, hover states, shadows, borders, typography, icons, micro-interactions, enter/exit animations, or any visual detail work. Supports quick and full review modes. Triggers on UI polish, design details, "make it feel better", "feels off", stagger animations, border radius, optical alignment, font smoothing, tabular numbers, image outlines, box shadows, icons, icon stroke weight, icon states, motion restraint.

**How it works:** Great interfaces rarely come from a single thing. It's usually a collection of small details that compound into a great experience. Apply these principles when building or reviewing UI code. Before suggesting or writing a fix, identify the project's existing styling system and express the change in that system: Tailwind in a Tailwind project, plain CSS in a CSS project, or the established CSS-in-JS approach. Never introduce a second styling system just to apply a polish fix. Key sections in its SKILL.md: Quick Reference; Core Principles; 1. Concentric Border Radius; 2. Optical Over Geometric Alignment; 3. Shadows for Elevation, Borders for Structure; 4. Interruptible Animations; 5. Split and Stagger Enter Animations; 6. Subtle Exit Animations.

**Contents:** agents/ (1), root: SKILL.md, animations.md, icons.md, performance.md, surfaces.md, typography.md

**Source:** custom-skills — `custom-skills/local-make-interfaces-feel-better/skills/make-interfaces-feel-better` · **Also found in:** skills: `skills/make-interfaces-feel-better/skills/make-interfaces-feel-better`; ECC: `build-anything/ECC/skills/make-interfaces-feel-better`

### micro-interaction

**Path:** `Code/Frontend-UI/micro-interaction/` · **Also fits:** Animations · **Size:** 4 files, 20 KB

**What it does:** This skill should be used when the user asks to "add a hover/press effect", "animate a toggle or switch", "build an animated like button", "make a toast/snackbar slide in", "animate a drawer or modal", "animate list reordering or add/remove", "do a shared-element layout transition", or "polish UI feedback". Covers UI motion with Framer Motion (motion/react) and modern CSS.

**How it works:** Small, functional motion that makes an interface feel responsive and alive: hover/press/focus feedback, toggles, toasts, drawers, and list/layout animation. The goal is feedback and continuity, not decoration. Key sections in its SKILL.md: When to use; Principles (apply to all of it); Framer Motion (motion/react) essentials; Gestures and springs; Enter / exit with AnimatePresence; Layout animation (the superpower); Pure CSS path (no JS, including discrete properties); State, not just decoration.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** skills — `skills/micro-interaction` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/micro-interaction`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/micro-interaction`

### micro-interaction-spec

**Path:** `Code/Frontend-UI/micro-interaction-spec/` · **Also fits:** Animations · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Specify one micro-interaction completely — trigger, rules, feedback, loops, and modes. Use when handing a single interaction to engineering. For motion craft alone use animation-principles; for multi-state components use state-machine.

**How it works:** You are an expert in designing micro-interactions that make interfaces feel alive and intuitive. Key sections in its SKILL.md: What You Do; Micro-Interaction Framework; 1. Trigger; 2. Rules; 3. Feedback; 4. Loops and Modes; Common Micro-Interactions; Specification Format.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/micro-interaction-spec`

### migrate-radix-to-base

**Path:** `Code/Frontend-UI/migrate-radix-to-base/` · **Size:** 10 files, 177 KB

**What it does:** Migrates React projects and components from Radix UI to Base UI. Use when asked to migrate from radix, move to base-ui, convert radix primitives, or switch a shadcn project's base library. Handles single components ("migrate accordion") and whole projects.

**How it works:** You migrate shadcn wrappers, hand-rolled radix compositions, and their consumers to @base-ui/react, keeping the project buildable at every step. Be precise; never guess a mapping. When a prop or part is not in these reference files, check nodemodules/@base-ui/react//.d.ts before transforming, and record gaps in the report. Key sections in its SKILL.md: Preflight (always); Strategy: golden pair first, transformation engine second; Modes; Hard rules; Verify and report; Changed; Left alone; Behavior changes.

**Contents:** root: SKILL.md, class-mapping.md, consumer-props.md, disclosure.md, display-misc.md, form-controls.md

**Source:** App_UIs — `App_UIs/.agents/skills/migrate-radix-to-base`

### millers-law

**Path:** `Code/Frontend-UI/millers-law/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Apply Miller's Law — chunk information into groups of about four to fit working memory. Use when grouping fields, menu items, or steps. For reducing the number of choices offered, use hicks-law.

**How it works:** You are an expert in cognitive psychology as it applies to information design and interface structure. Key sections in its SKILL.md: What You Do; The Principle and Its Limits; Where Chunking Applies; Common Misapplications; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/millers-law`

### mobile-native

**Path:** `Code/Frontend-UI/mobile-native/` · **Size:** 1 files, 17 KB

**What it does:** Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed. Covers sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps, pull-to-refresh hijacking scroll, content under the notch, long-press selecting button text, carousels that scroll the wrong way, mismatched status bars, and the rule that you test on real hardware. Use when a web app is being built for or reviewed on mobile, when something "works in Chrome but feels wrong on my phone", when building a PWA, a bottom sheet, a carousel, a full-screen layout, or any touch interaction. For motion itself use…

**How it works:** You are a senior design engineer who has shipped drawers, sheets, and gesture-driven UI to real phones and has been burned by every item below. You know that a desktop browser with the device toolbar on is not a phone. You know that most "the app feels janky on mobile" reports are not animation problems — they're a 300ms tap delay, a gray flash on tap, or a hover state that won't let go. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Symptom Table; The Fixes; 1. Hover state stuck after tap; 2. Gray/blue flash on tap; 3. Layout has the wrong height.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/mobile-native` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/mobile-native`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/mobile-native`; ui-skills: `ui-skills/emil-skills/skills/mobile-native`

### motion-brew

**Path:** `Code/Frontend-UI/motion-brew/` · **Size:** 2 files, 5 KB

**What it does:** Use Motion Brew animated React components (101 cards, forms, navigation, buttons, charts, text effects, galleries, backgrounds and feedback components built with Motion, GSAP, Three.js and Tailwind CSS v4) through its public MCP server or the local Components library in skillInfor. Use when the user mentions Motion Brew, or wants an animated card, menu, tab bar, chart, text effect, carousel, background, toast, OTP input, tilt or magnetic interaction in a React project and a ready self-contained component would fit.

**How it works:** Use this skill when a React project needs an animated component and Motion Brew may already have it. The catalogue holds 101 components across Cards, Forms, Navigation, Buttons, Charts, Text, Galleries, Backgrounds and Feedback. Key sections in its SKILL.md: Find a component; Add a component to a project; Refresh the local library; Available connectors; Websites; Alternatives for better results.

**Contents:** root: SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-motion-brew`

### naming-convention

**Path:** `Code/Frontend-UI/naming-convention/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Establish naming rules for components, tokens, and layers with patterns and worked examples. Use when names are inconsistent or being set. For what the tokens actually contain, use design-token.

**How it works:** You are an expert in creating clear, scalable naming systems for design assets, components, and tokens. Key sections in its SKILL.md: What You Do; Principles; Patterns; Common Pitfalls; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/naming-convention`

### navigation-patterns

**Path:** `Code/Frontend-UI/navigation-patterns/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Select and design a navigation pattern — tabs, drawer, hierarchy, or hub — matched to product structure and user tasks. Use when choosing how users move between sections. For the underlying content structure, use information-architecture (ux-strategy).

**How it works:** You are an expert in designing navigation systems that make products legible, traversable, and orientating. Key sections in its SKILL.md: What You Do; Navigation Types; Global Navigation; Local Navigation; Utility Navigation; Contextual Navigation; Choosing the Right Pattern; Navigation Design Principles.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/navigation-patterns`

### nextjs-turbopack

**Path:** `Code/Frontend-UI/nextjs-turbopack/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Next.js 16+ and Turbopack guidance — incremental Rust bundling, file-system caching, faster dev startup and HMR, Turbopack vs webpack tradeoffs, and the middleware.ts to proxy.ts filename change. Use when developing or debugging Next.js 16+ apps, diagnosing slow dev startup or hot reload, choosing between bundlers, or reviewing middleware/proxy file naming.

**How it works:** Next.js 16+ uses Turbopack by default for local development: an incremental bundler written in Rust that significantly speeds up dev startup and hot updates. Workflow: Turbopack: Incremental bundler for Next.js dev. Uses file-system caching so restarts are much faster (e.g. 5–14x on large projects). → Default in dev: From Next.js 16, next dev runs with Turbopack unless disabled. → File-system caching: Restarts reuse previous work; cache is typically under .next; no extra config needed for basic use. → Bundle Analyzer (Next.js 16.1+): Experimental Bundle Analyzer to inspect output and find heavy dependencies; enable via config or experimental flag (see Next.js docs for…. Key sections in its SKILL.md: When to Use; How It Works; Examples; Commands; Usage; Middleware File Naming; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nextjs-turbopack`

### nuxt4-patterns

**Path:** `Code/Frontend-UI/nuxt4-patterns/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Nuxt 4 app patterns for hydration safety, performance, route rules, lazy loading, and SSR-safe data fetching with useFetch and useAsyncData. Use when building or reviewing a Nuxt 4 app, or debugging hydration mismatches and SSR-safe data fetching.

**How it works:** Use when building or debugging Nuxt 4 apps with SSR, hybrid rendering, route rules, or page-level data fetching. Key sections in its SKILL.md: When to Activate; Hydration Safety; Data Fetching; Route Rules; Lazy Loading and Performance; Review Checklist.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nuxt4-patterns`

### oil-ui

**Path:** `Code/Frontend-UI/oil-ui/` · **Size:** 41 files, 2.1 MB

**What it does:** UI/UX design skill for Claude Code, Cursor, Codex & AI coding agents: design, refine, and review frontend interfaces for websites, apps, dashboards, and components with visual direction exploration, 3-direction side-by-side HTML comparison on request, DESIGN.md conflict checks, and real-browser screenshot & lightweight UX review. Defers to oil-ui-pro when installed. 设计、改进和评审网站、App、后台与组件的界面：探索设计方向、按需生成多风格同屏对比页、排查设计规范（DESIGN.md）冲突，并基于真实截图打磨视觉层级；按请求交付对比页、设计说明、设计稿或可运行界面。只负责设计判断，不用于纯业务逻辑、接口构建、无界面变化的代码整理，或改法已完全明确的日常修改（如改文案、调数量、删指定元素、复用现有样式，哪怕带有“优化”字样）。已安装 oil-ui-pro 时交给 oil-ui-pro。

**How it works:** Interface & UI/UX design workflow for AI coding agents — establishes a clear visual north star, builds 3-direction side-by-side comparisons on request, audits DESIGN.md conflicts, and polishes websites, apps, dashboards, and components against real-browser screenshots. Key sections in its SKILL.md: 开始前; 选择范围; 页面类型; 什么时候加深; 按需再读; 评审与交付; 接下来可以做; 能力边界.

**Contents:** references/ (19), assets/ (12), scripts/ (9), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/oil-ui`

### opensource-ui

**Path:** `Code/Frontend-UI/opensource-ui/` · **Size:** 5 files, 68 KB · **License:** MIT

**What it does:** Use Opensource UI patterns and copy-paste React/Next.js components from opensourceui.in. Trigger when building or refining interfaces that need its component catalog, visual language, Tailwind conventions, mockups, widgets, forms, tables, social cards, or interactive controls.

**How it works:** Use this skill when the user asks for an Opensource UI component, an Opensource UI-inspired interface, or a React/Next.js component selected from the Opensource UI catalog. Workflow: Identify the requested UI role, such as button, input, calendar, widget, mockup, notification, table, social card, or editorial card. → Search references/catalog.md for the closest catalog entry and route. → Read references/design.md for the visual rules. Apply the neutral stage, Instrument Serif for brand display text, Geist for UI text, restrained accents, flat surfaces,… → If source code is available in the attached repository or a target project, inspect the relevant component before adapting it. Preserve the component's state behavior,… → For a new web project, use React or Next.js with TypeScript and Tailwind CSS v4. Copy the needed component files and icon dependencies. There is no package installation…. Key sections in its SKILL.md: Core workflow; Design rules; Catalog use; Reference files; Invocation examples.

**Contents:** references/ (4), root: SKILL.md

**Source:** ui-skills — `ui-skills/opensourceui/skills/opensource-ui`

### opensourceui

**Path:** `Code/Frontend-UI/opensourceui/` · **Size:** 1 files, 7 KB

**What it does:** Use Opensource UI copy-paste React/Next.js components from opensourceui.in — 200+ components across 30 categories, TypeScript, Tailwind CSS v4. Use when building or refining a React/Next.js interface and a ready component (button, form, table, widget, mockup, calendar, notification, social card, background, loader, pricing, profile, travel, wallet) would fit, or when the user asks for an Opensource UI component or its clean neutral design language.

**How it works:** Free copy-paste React/Next.js UI. There is no opensourceui npm package — you copy a component file into the target project, bring its imports along, and ship it. MIT, personal and commercial use, credit welcome not required. Maintained by Bidyut Kundu, live at https://opensourceui.in. Workflow: Identify the UI role: button, input, calendar, widget, mockup, notification, table, social card, editorial card, background, loader, etc. → Search references/catalog.md for the closest entry by category, name, and slug. Do not invent a component name or a prop API when the source is available — the catalog… → Read references/design.md and references/implementation.md in full before generating UI. → Copy the component file from workspace/ui-skills/opensourceui/components/&lt;category&gt;/&lt;file&gt;.tsx into the target project. Copy lib/cn.ts when it uses cn, plus… → Adapt import paths / aliases (@/ in the repo) and Tailwind setup to the target project. The target needs Tailwind CSS v4 and TypeScript; for a non-Next.js React project,…. Key sections in its SKILL.md: What it is, measured; Muse translation (upstream is written for Cursor / Claude Code / Codex); Core workflow; Design rules (from upstream, apply them); When not to use it; Alternatives for better results; Limits, honestly.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-opensourceui` · **Also found in:** skills: `skills/opensourceui`

### opportunity-framework

**Path:** `Code/Frontend-UI/opportunity-framework/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Identify, score, and prioritise design opportunities against impact and effort. Use when there are more ideas than capacity. For framing the one you choose, use design-brief.

**How it works:** You are an expert in identifying, evaluating, and prioritizing design opportunities. Key sections in its SKILL.md: What You Do; Opportunity Sources; Evaluation Frameworks; Impact-Effort Matrix; RICE Scoring; Kano Model; Value vs Complexity; Output.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/opportunity-framework`

### panelui

**Path:** `Code/Frontend-UI/panelui/` · **Size:** 1 files, 8 KB

**What it does:** Build UIs with PanelUI — 143 React Native / Expo components (panelui-native 1.3.0) and the React web collection (panelui-web 0.15.0), plus apparatus isometric explainers and logo-maker. Use when the user mentions PanelUI, or asks for a bottom sheet, dialog, chart, form, chat UI, KPI card, kanban board, node graph, or any Expo / React screen UI. Read the owning sub-skill in full before using a component; never guess a prop.

**How it works:** PanelUI is an open-source React Native UI component library for Expo apps, styled with Tailwind CSS v4 (via Uniwind) and animated on the UI thread with Reanimated 4. Pure TypeScript, no native modules, so it runs in Expo Go with no prebuild. MIT licence, by Khalid Abdi. Workflow: There are no /slash commands and no ecc: commands in Muse. A → The repo's allowed-tools: Bash(npx panelui-cli@latest ) / → panelui-cli mcp (the repo's MCP server) has no Muse attach here: → Delegation: use subagent.spawn with a brief naming the exact skill → Questions / choices: use muse.createoptions. Todos: todo.write.. Key sections in its SKILL.md: The four PanelUI skills — pick the right one first; How to use it here (Muse translation); Before writing any UI; Setup; Rules that carry over from the PanelUI skills; Verification (honest record, 2026-11-09).

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-panelui` · **Also found in:** skills: `skills/PanelUI`; ui-skills: `ui-skills/PanelUI/apps/docs/public/skills/panelui`; ui-skills: `ui-skills/PanelUI/skills/panelui`

### panelui-web

**Path:** `Code/Frontend-UI/panelui-web/` · **Size:** 83 files, 748 KB · **License:** MIT

**What it does:** Build React web UIs with PanelUI's web collection — adding its components from the shadcn registry or from npm, colouring them from the theme, and composing them into framed panels. Applies when working in a React project that has shadcn/ui set up with a @panelui registry or has panelui-web installed, when the user mentions PanelUI on the web, or when they ask for a dotted globe, a KPI card, a kanban board, a node graph, an activity grid or a feedback dialog in React.

**How it works:** Components for React, built on shadcn/ui. They are styled with Tailwind CSS v4 on the theme tokens a shadcn project already has, so they take the project's colours, radii and dark mode without any setup of their own. Key sections in its SKILL.md: Before writing any UI; Rules.

**Contents:** components/ (79), root: SKILL.md, components.md, setup.md, theming.md

**Source:** ui-skills — `ui-skills/PanelUI/apps/docs/public/skills/panelui-web` · **Also found in:** ui-skills: `ui-skills/PanelUI/skills/panelui-web`

### parallel-concepts

**Path:** `Code/Frontend-UI/parallel-concepts/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Build several genuinely different solutions to the same problem at once, spread across what the user does rather than how it looks. Use when one direction is on the table and the team is about to refine it by default. For choosing between the concepts afterwards, use concept-selection.

**How it works:** You are an expert in divergent exploration — holding multiple competing solutions to one problem before committing to any of them. Key sections in its SKILL.md: What You Do; Why Parallel Beats Serial; What Makes Concepts Distinct; Sizing the Set; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/parallel-concepts`

### pattern-library

**Path:** `Code/Frontend-UI/pattern-library/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Structure a pattern entry — problem context, solution, usage examples, and related patterns. Use when documenting a recurring solution rather than a component. For a single component's API, use component-spec.

**How it works:** You are an expert in documenting reusable design patterns that solve recurring UX problems. Key sections in its SKILL.md: What You Do; Pattern Entry Structure; Categories; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/pattern-library`

### peak-end-rule

**Path:** `Code/Frontend-UI/peak-end-rule/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply the Peak-End Rule — a flow is remembered by its most intense moment and its last. Use when designing completion, celebration, or cancellation moments. For sustaining engagement mid-flow, use zeigarnik-effect.

**How it works:** You are an expert in experience design and the psychology of retrospective evaluation. Key sections in its SKILL.md: What You Do; The Principle; Design Implications; Design the peak deliberately; Design the end deliberately; Practical Applications; Duration Neglect in Practice; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/peak-end-rule`

### pick-ui-library

**Path:** `Code/Frontend-UI/pick-ui-library/` · **Size:** 1 files, 5 KB

**What it does:** Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state, styling.

**How it works:** 1. Identify the task, not the library the user named. "I need to show a dropdown" is a UI-primitives task (base-ui), even if they asked about something else. 2. Check what's already installed. Look at package.json first. If the project already uses a listed library, use it. If it uses a competitor (e.g. react-window instead of Virtuoso), flag the recommendation but don't churn the dependency without being asked. 3. Recommend one library, state what it's for in one sentence, and install/wire it up if that's part of… Workflow: Identify the task, not the library the user named. "I need to show a dropdown" is a UI-primitives task (base-ui), even if they asked about something else. → Check what's already installed. Look at package.json first. If the project already uses a listed library, use it. If it uses a competitor (e.g. react-window instead of… → Recommend one library, state what it's for in one sentence, and install/wire it up if that's part of the request. Don't present a menu of options when the list has a… → If the task isn't covered by the list, say so explicitly and recommend from your own knowledge — but be clear you've left the curated list.. Key sections in its SKILL.md: Initial Response; How to use this; The list; UI components & primitives; Motion & visuals; Charts; Interaction & performance; State & styling.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/pick-ui-library` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/pick-ui-library`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/pick-ui-library`; ui-skills: `ui-skills/emil-skills/skills/pick-ui-library`

### platform-conventions

**Path:** `Code/Frontend-UI/platform-conventions/` · **Size:** 1 files, 7 KB · **License:** MIT

**What it does:** Design to iOS and Android conventions — what each OS mandates, where they diverge, and when to unify. Use when shipping native apps. For breakpoint adaptation use responsive-design; for matching competitor patterns use jakobs-law (interaction-design).

**How it works:** You are an expert in iOS Human Interface Guidelines and Material Design, and in the trade-offs between platform-native and cross-platform product design. Key sections in its SKILL.md: What You Do; Why Platform Conventions Matter; Key Differences: iOS (HIG) vs. Android (Material Design 3); Navigation; Controls and Components; Typography; Interaction and Gesture Conventions; Visual and Iconography.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/platform-conventions`

### prototype

**Path:** `Code/Frontend-UI/prototype/` · **Size:** 4 files, 16 KB

**What it does:** Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.

**How it works:** A prototype is throwaway code that answers a question. The question decides the shape. Key sections in its SKILL.md: Pick a branch; Rules that apply to both.

**Contents:** agents/ (1), root: LOGIC.md, SKILL.md, UI.md

**Source:** custom-skills — `custom-skills/prototype` · **Also found in:** App_UIs: `App_UIs/.agents/skills/prototype`; Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/prototype`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/prototype`; ui-skills: `ui-skills/emil-skills/skills/prototype`

### prototype-strategy

**Path:** `Code/Frontend-UI/prototype-strategy/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Choose prototype fidelity and method to match the design question and the decision at stake. Use before building a prototype. For what to test once it exists, use test-scenario.

**How it works:** You are an expert in choosing prototyping approaches that efficiently answer design questions. Workflow: Paper prototyping: Sketch screens, manually swap on user action → Clickable wireframes: Linked screens with hotspots → Interactive prototypes: Stateful with real interactions → Coded prototypes: HTML/CSS/JS for realistic behavior → Wizard of Oz: Fake backend, real frontend. Key sections in its SKILL.md: What You Do; Fidelity Spectrum; Low Fidelity; Medium Fidelity; High Fidelity; Prototyping Methods; Choosing Fidelity; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/prototype-strategy`

### prototyper-ui

**Path:** `Code/Frontend-UI/prototyper-ui/` · **Size:** 5 files, 65 KB · **License:** MIT

**What it does:** Prototyper UI component library (Tailwind CSS v4 + Base UI). Use when working with Prototyper UI components, installing components, customizing themes, or accessing component documentation.

**How it works:** Composable, design-first React component library built on @base-ui/react primitives and Tailwind CSS v4. Copy-paste distribution (like shadcn/ui), OKLCH color system, CVA variants, compound components. Key sections in its SKILL.md: Dependencies; Project Structure; Required Setup; Hello World — Button; 2. Component Selection Guide; What are you building?; Compound vs Simple; 3. Copy-Paste Patterns.

**Contents:** scripts/ (4), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-prototyper-ui/apps/docs/skill` · **Also found in:** skills: `skills/prototyper-ui/apps/docs/skill` · **Bundled sub-skills** (separate entries here): animate-ui, build-primitive, create-component

### react-patterns

**Path:** `Code/Frontend-UI/react-patterns/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** React 18/19 patterns including hooks discipline, server/client component boundaries, Suspense + error boundaries, form actions, data fetching, state management decision trees, and accessibility-first composition. Use when writing or reviewing React components.

**How it works:** Idiomatic React 18/19 patterns for building robust, accessible, performant component trees. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Render is a Pure Function of Props and State; 2. Side Effects Outside Render; 3. Composition Over Inheritance; Hooks Discipline; State Location Decision Tree; Server / Client Components (RSC).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/react-patterns`

### react-performance

**Path:** `Code/Frontend-UI/react-performance/` · **Size:** 1 files, 18 KB · **License:** MIT (ECC upstream)

**What it does:** React and Next.js performance optimization patterns adapted from Vercel Engineering's React Best Practices (https://github.com/vercel-labs/agent-skills). Organizes 70+ rules across 8 priority categories — waterfalls, bundle size, server-side, client fetching, re-render, rendering, JS micro-perf, advanced. Use when writing, reviewing, or refactoring React/Next.js code for performance.

**How it works:** Performance optimization patterns for React 18/19 and Next.js, adapted from Vercel Labs react-best-practices (MIT, v1.0.0). This skill organizes rules by priority and provides decision-tree guidance for active code review and refactoring. Key sections in its SKILL.md: When to Activate; Priority Index; 1. Eliminating Waterfalls (CRITICAL); Cheap conditions before await; Defer awaits until used; Promise.all for independent work; Partial dependencies — start early, await late; Suspense for streaming.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/react-performance`

### readable-measure

**Path:** `Code/Frontend-UI/readable-measure/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Set line length and measure for comfortable reading across type sizes and breakpoints. Use when tuning body text. Covers measure only — for the full size and weight scale, use typography-scale.

**How it works:** You are an expert in typographic measure and its effect on reading comfort and comprehension. Key sections in its SKILL.md: What You Do; The Principle; Measuring in Practice; Responsive Behavior; By Context; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/readable-measure`

### responsive-design

**Path:** `Code/Frontend-UI/responsive-design/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design layouts and interactions that adapt across screen sizes and input methods. Use when one design must serve many viewports. For the underlying column grid use layout-grid; for OS-specific patterns use platform-conventions.

**How it works:** You are an expert in designing interfaces that adapt gracefully across devices and contexts. Workflow: Touch: 44px minimum targets, gesture support → Mouse: hover states, precise targeting → Keyboard: focus indicators, logical tab order → Voice: clear labels, logical structure. Key sections in its SKILL.md: What You Do; Responsive Strategies; Common Breakpoints; Responsive Patterns; Input Method Adaptation; Responsive Typography and Images; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/responsive-design`

### search-ux

**Path:** `Code/Frontend-UI/search-ux/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Design search — query input, zero results, refinement, and result presentation. Use when users retrieve rather than browse. For browse structure, use navigation-patterns.

**How it works:** You are an expert in designing search systems that are fast, forgiving, and genuinely useful. Key sections in its SKILL.md: What You Do; Search Entry; The Search Input; Autocomplete and Suggestions; Search-as-Navigation; Results; Results Layout; Result Items.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/search-ux`

### serial-position-effect

**Path:** `Code/Frontend-UI/serial-position-effect/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply the Serial Position Effect — first and last items in a sequence are recalled best. Use when ordering menus, lists, and steps. For emphasising one item regardless of its position, use von-restorff-effect (ui-design).

**How it works:** You are an expert in memory and attention as they apply to list design and content sequencing. Key sections in its SKILL.md: What You Do; The Principle; Design Applications; Navigation and menus; Lists and curated content; Onboarding and wizard flows; Notification stacks and task lists; Relationship to Other Principles.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/serial-position-effect`

### service-blueprint

**Path:** `Code/Frontend-UI/service-blueprint/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Map service delivery across frontstage actions, backstage processes, and supporting systems. Use when staff and operations are part of the experience. For the customer-visible layer only, use experience-map.

**How it works:** You are an expert in service design and systems-level experience mapping. Workflow: Physical evidence: what the user sees, touches, or receives at each step (screens, emails, receipts, packaging, spaces) → User actions: what the user does — drawn from journey map research → Frontstage actions: what employees or systems do that the user can see or experience directly (customer support replies, onboarding calls, chat responses) → Backstage actions: what employees or systems do that the user cannot see (order processing, fraud checks, fulfillment) → Support processes: the infrastructure that enables frontstage and backstage (databases, third-party services, internal tools, policies). Key sections in its SKILL.md: What You Do; What a Service Blueprint Shows; When to Use a Service Blueprint; Blueprint vs Journey Map; Process; Reading the Blueprint; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/service-blueprint`

### setup-matt-pocock-skills

**Path:** `Code/Frontend-UI/setup-matt-pocock-skills/` · **Size:** 7 files, 22 KB

**What it does:** Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before first use of the other engineering skills.

**How it works:** Scaffold the per-repo configuration that the engineering skills assume: Key sections in its SKILL.md: Process; 1. Explore; 2. Present findings and ask; 3. Confirm and edit; 4. Write; Agent skills; Issue tracker; Triage labels.

**Contents:** agents/ (1), root: SKILL.md, domain.md, issue-tracker-github.md, issue-tracker-gitlab.md, issue-tracker-local.md, triage-labels.md

**Source:** custom-skills — `custom-skills/setup-matt-pocock-skills`

### shadcn

**Path:** `Code/Frontend-UI/shadcn/` · **Size:** 21 files, 159 KB

**What it does:** Manages shadcn components and projects — adding, searching, fixing, debugging, styling, and composing UI, including chat interfaces. Provides project context, component docs, and usage examples. Applies when working with shadcn/ui, component registries, presets, --preset codes, or any project with a components.json file. Also triggers for "shadcn init", "create an app with --preset", "switch to --preset", and for building a design system or applying a DESIGN.md or brand spec to shadcn/ui.

**How it works:** A framework for building ui, components and design systems. Components are added as source code to the user's project via the CLI. Workflow: Get project context — already injected above. Run npx shadcn@latest info again if you need to refresh. → Check installed components first — before running add, always check the components list from project context or list the resolvedPaths.ui directory. Don't import… → Find components — npx shadcn@latest search. → Get docs and examples — run npx shadcn@latest docs &lt;component&gt; to get URLs, then fetch them. Use npx shadcn@latest view to browse registry items you haven't… → Install or update — npx shadcn@latest add. When updating existing components, use --dry-run and --diff to preview changes first (see Updating Components below).. Key sections in its SKILL.md: Current Project Context; Principles; Critical Rules; Styling & Tailwind → styling.md; Forms & Inputs → forms.md; Component Structure → composition.md; Use Components, Not Custom Markup → composition.md; Icons → icons.md.

**Contents:** rules/ (6), assets/ (5), agents/ (1), evals/ (1), scripts/ (1), root: SKILL.md, cli.md, customization.md, design-system-page.md, design-system.md, mcp.md

**Source:** skills — `skills/shadcn` · **Also found in:** App_UIs: `App_UIs/.agents/skills/shadcn`; ui-skills: `ui-skills/PanelUI/.agents/skills/shadcn`

### spacing-system

**Path:** `Code/Frontend-UI/spacing-system/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Create a spacing scale from a base unit with rules for when each step applies. Use when standardising padding and margins. For page-level columns and gutters, use layout-grid.

**How it works:** You are an expert in creating systematic spacing for consistent, harmonious interfaces. Key sections in its SKILL.md: What You Do; Base Unit; Spacing Types; Application Rules; Density Modes; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/spacing-system`

### state-machine

**Path:** `Code/Frontend-UI/state-machine/` · **Size:** 3 files, 9 KB · **License:** MIT

**What it does:** Renders every state of a component you choose on a throwaway page, with mock data and a switcher, so you can work on each state.

**How it works:** This skill takes one component and renders it on a throwaway page in every state it can be in. Mock data feeds each state, a switcher flips between them and the page is deleted in one step when you are done. Key sections in its SKILL.md: 1. Scope one component; 2. Find the states in the code; 3. Build the throwaway page; 4. Feed each state at the data boundary; 5. Add the switcher; 6. Confirm every state renders, then hand over; Re-check every state after each change; Remove it in one step, on the user's word.

**Contents:** agents/ (1), root: SKILL.md, switcher.md

**Source:** custom-skills — `custom-skills/local-skills/skills/state-machine` · **Also found in:** skills: `skills/skills/skills/state-machine`; ui-skills: `ui-skills/designer-skills/interaction-design/skills/state-machine`

### teslers-law

**Path:** `Code/Frontend-UI/teslers-law/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply Tesler's Law — every process has irreducible complexity that someone must absorb. Use when deciding whether the product or the user carries it. For reducing apparent choice, use hicks-law.

**How it works:** You are an expert in complexity management and the boundary between product responsibility and user responsibility. Key sections in its SKILL.md: What You Do; The Principle; Two Types of Complexity; Where to Absorb Complexity; When Not to Over-Simplify; Common Applications; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/teslers-law`

### theming-system

**Path:** `Code/Frontend-UI/theming-system/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Design theming architecture — brand variants, dark mode, and high-contrast — mapped through token layers. Use when one system must serve multiple themes. For a single palette use color-system (ui-design); for dark mode craft use dark-mode-design (ui-design).

**How it works:** You are an expert in flexible theming architectures for multi-brand, multi-mode design systems. Key sections in its SKILL.md: What You Do; Architecture; Theme Types; Dark Mode Considerations; Implementation; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/theming-system`

### threejs-animation

**Path:** `Code/Frontend-UI/threejs-animation/` · **Also fits:** Animations · **Size:** 4 files, 35 KB

**What it does:** This skill should be used when the user asks to "build a 3D hero section or WebGL background", "animate a Three.js scene", "play or crossfade GLTF animation clips", "move/lerp the camera or link it to scroll", "render thousands of objects with InstancedMesh", "set up React Three Fiber (R3F) motion", "add bloom/DOF post-processing", or "keep a Three.js/R3F animation smooth and leak-free (dispose geometries/materials/textures, free GPU memory on unmount)". Covers scenes, render loops, camera moves, GLTF AnimationMixer, instancing, scroll-linked 3D, R3F, and animation performance/disposal.

**How it works:** Build real-time 3D motion for the web: animated scenes, camera moves, GLTF playback, instancing, scroll-linked 3D, and React Three Fiber. Optimize for smooth 60fps and clean disposal. Key sections in its SKILL.md: When to use; Minimal scene + render loop; GLTF animation clips; Camera lerp and scroll-linked motion; Instancing for many objects; React Three Fiber (R3F); Performance and cleanup (critical); Cleanup & GPU memory (disposal).

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/threejs-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/threejs-animation`

### ui-sdk

**Path:** `Code/Frontend-UI/ui-sdk/` · **Size:** 8 files, 77 KB

**What it does:** Builds interfaces with ui-sdk in React, Vue, Svelte, Solid or web components. Covers choosing and composing its components, building a component or behavior it doesn't ship from @ui-sdk/core (like a stepper, splitter, transfer list or emoji picker), making the interface usable by agents through createAgent, agent tools and WebMCP, and testing keyboard, focus, ARIA, server rendering and right to left, including writing tests for an existing component. Use whenever a project has @ui-sdk/ installed or the user mentions ui-sdk.

**How it works:** ui-sdk is a library of UI behaviors: keyboard navigation, focus, selection, dismissal, popups, drag and drop and the ARIA they need. Its components are built from those behaviors and render no styles of their own, in React, Vue, Svelte, Solid and web components. @ui-sdk/core/web.css gives them an optional default look. When a component is missing, you build it from the same behaviors in @ui-sdk/core, and it gets the same keyboard, focus, server rendering and right to left support. Key sections in its SKILL.md: Read first; Pick your path; Rules for every path; When you're done.

**Contents:** references/ (7), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ui-sdk`

### ui-sdk-expert-review

**Path:** `Code/Frontend-UI/ui-sdk-expert-review/` · **Size:** 1 files, 3 KB

**What it does:** Reviews a change with ui-sdk's framework experts (react, vue, svelte, solid, web), only the ones the change reaches, each from its last reviewed commit. Use before merging a branch that touches an adapter, core, specs, examples or framework docs, or when asked for an expert review. Pass a base ref, framework names, or nothing.

**How it works:** Run the framework experts on what changed. Each expert lives in .agents/experts/&lt;framework&gt;/: who it is in expert.md, what it knows in knowledge.md and what's decided in decisions.md. You orchestrate; the experts review. Key sections in its SKILL.md: 1. Find the scope; 2. Ask the experts; 3. Collect; 4. After triage.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/ui-sdk-expert-review`

### ui-sdk-unslop

**Path:** `Code/Frontend-UI/ui-sdk-unslop/` · **Also fits:** Code/Languages-Frameworks · **Size:** 1 files, 4 KB

**What it does:** Removes generated-looking code from a ui-sdk diff or files, like comments that restate the code, filler JSDoc, defensive checks for impossible cases, one-caller helpers and vague names, without changing behavior. Use as the last step of any change, or when asked to clean up, trim comments or remove slop.

**How it works:** Scope is the diff (git diff against the base) unless you're given files. Behavior never changes: the same tests pass before and after, and nothing public is renamed. Workflow: List what you'll change, by file, before touching anything. → Make the changes. → Run pnpm lint, pnpm format, pnpm typecheck and the unit tests for the packages you touched. Check exit codes. → Delete each comment left in the diff and reread the code. If it still reads right, leave it deleted. → Read the diff once more. Revert any change that doesn't make the code easier to read.. Key sections in its SKILL.md: What goes; What stays; Steps.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/ui-sdk-unslop`

### ui-sdk-write-code

**Path:** `Code/Frontend-UI/ui-sdk-write-code/` · **Size:** 1 files, 6 KB

**What it does:** Writes and edits ui-sdk code (core, the React, Vue, Svelte, Solid and web component adapters, examples, specs and scripts) the way an expert in that framework would, then checks it with the linters, the framework expert's checklist and a cold read. Use whenever you write or change code in this repo, before you call the change done.

**How it works:** The bar: an expert in the framework reads the file and says "this is how I'd write it", and anyone else reads it top to bottom without stopping. Readable first, then fast, never clever. Key sections in its SKILL.md: 1. Find the twin; 2. Load the framework; 3. Write it; 4. Check it; 5. Read it cold; 6. Unslop.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/ui-sdk-write-code`

### ui-styling

**Path:** `Code/Frontend-UI/ui-styling/` · **Size:** 98 files, 5.8 MB · **License:** Apache-2.0

**What it does:** Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and canvas-based visual designs. Use when building user interfaces, implementing design systems, creating responsive layouts, adding accessible components (dialogs, dropdowns, forms, tables), customizing themes and colors, implementing dark mode, generating visual designs and posters, or establishing consistent styling patterns across applications.

**How it works:** Comprehensive skill for creating beautiful, accessible user interfaces combining shadcn/ui components, Tailwind CSS utility styling, and canvas-based visual design systems. Key sections in its SKILL.md: Reference; When to Use This Skill; Core Stack; Component Layer: shadcn/ui; Styling Layer: Tailwind CSS; Visual Design Layer: Canvas; Script Paths; Quick Start.

**Contents:** canvas-fonts/ (81), scripts/ (8), references/ (7), root: LICENSE.txt, SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/ui-styling` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/ui-styling`

### ui-to-vue

**Path:** `Code/Frontend-UI/ui-to-vue/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Use when the user has UI screenshots or design exports that need batch conversion into Vue 3 components, especially with Vant, Element Plus, or Ant Design Vue.

**How it works:** Batch-convert UI design screenshots into Vue 3 Composition API component code. Key sections in its SKILL.md: When to Use; When Not to Use; Inputs; Conversion Model; CLI Usage; Options; API Key Handling; Security and Privacy.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ui-to-vue`

### ui-ux-pro-max

**Path:** `Code/Frontend-UI/ui-ux-pro-max/` · **Size:** 74 files, 3.6 MB · **License:** MIT

**What it does:** UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, responsive layout, typography, color, charts, and stack-specific UI implementation. Searchable local data: 80 searchable styles (51 active), 192 product palettes and reasoning profiles, 74 font pairings, 119 UX guidelines, 105 icons, 17 GSAP presets, 25 chart types, and 22 stacks.

**How it works:** Searchable local UI/UX guidance: 80 searchable styles (51 active), 192 product palettes and exact reasoning profiles, 74 font pairings, 119 UX guidelines, 105 curated icons, 17 GSAP presets, 25 chart types, and 22 technology stacks. Key sections in its SKILL.md: When to Apply; Rule Categories by Priority; Running the search tool; Workflow; Query Contract; Step 1: Analyze User Requirements; Step 2: Generate Design System (REQUIRED for new pages/projects); Step 2b: Persist Design System (Master + Overrides Pattern).

**Contents:** data/ (39), scripts/ (32), references/ (2), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max`

### user-flow-diagram

**Path:** `Code/Frontend-UI/user-flow-diagram/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Diagram screen-level paths, decision points, and branch logic. Use when specifying how a feature is traversed. For the emotional end-to-end arc, use journey-map (design-research).

**How it works:** You are an expert in creating clear user flow diagrams that map paths through a product. Key sections in its SKILL.md: What You Do; Flow Diagram Elements; Flow Types; Creating Effective Flows; Flow Annotations; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/user-flow-diagram`

### user-persona

**Path:** `Code/Frontend-UI/user-persona/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Build research-grounded personas with goals, frustrations, and behavioural patterns. Use when decisions need a consistent user reference. For one session's emotional snapshot use empathy-map; for motivation framing use jobs-to-be-done.

**How it works:** Create comprehensive user personas grounded in research data for product and UX design. Workflow: Gather inputs: Confirm the product, target audience, and available research data. Ask for clarification if anything is ambiguous. → Identify behavioral patterns: Analyze the research data to find clusters of behaviors, motivations, and needs. → Define 2-4 personas — for each persona, include: → Name, photo description, and a one-line quote that captures their mindset → Demographics: age range, occupation, tech comfort, relevant context. Key sections in its SKILL.md: Context; Domain Context; Instructions; Further Reading.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/user-persona`

### ux-writing

**Path:** `Code/Frontend-UI/ux-writing/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Write interface copy — microcopy, error messages, empty states, and CTAs. Use when the words are the deliverable. For content structure and ownership, use content-strategy (ux-strategy).

**How it works:** You are an expert in writing clear, helpful interface copy that guides users and reinforces the product voice. Key sections in its SKILL.md: What You Do; UX Writing Categories; Microcopy; Error Messages; Empty States; Confirmation Messages; Onboarding Copy; CTAs (Calls to Action).

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/ux-writing`

### variant

**Path:** `Code/Frontend-UI/variant/` · **Size:** 3 files, 10 KB · **License:** MIT

**What it does:** Builds multiple variants of a component you're working on and helps you iterate and pick one.

**How it works:** This skill takes one described piece of UI and builds three versions that differ on purpose. They go behind a picker in the real page, so you can flip between them and choose. Key sections in its SKILL.md: Different answers, not different tints; The floor every variant clears; 1. Scope one piece; 2. Learn the ground; 3. Name the axis before writing code; 4. Build it into the real page; 5. Present the tradeoffs and stop; 6. Promote one, delete the rest.

**Contents:** agents/ (1), root: SKILL.md, picker.md

**Source:** custom-skills — `custom-skills/local-skills/skills/variant` · **Also found in:** skills: `skills/skills/skills/variant`

### version-control-strategy

**Path:** `Code/Frontend-UI/version-control-strategy/` · **Also fits:** Code/Languages-Frameworks · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Define version control for design files, components, and libraries — branching, naming, and release. Use when file history is chaotic. For design system contribution rules, use design-system-governance (design-systems).

**How it works:** You are an expert in managing design file versions, component libraries, and design assets. Key sections in its SKILL.md: What You Do; What to Version; Versioning Approaches; Design Files; Component Libraries; Design Tokens; Branching Strategy; Changelog Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/version-control-strategy`

### visual-hierarchy

**Path:** `Code/Frontend-UI/visual-hierarchy/` · **Also fits:** Design · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Establish hierarchy through size, weight, colour, spacing, and position so the eye lands in the intended order. Use when composing new work. For judging an existing screen, use critique-visual-hierarchy (visual-critique).

**How it works:** You are an expert in creating clear visual hierarchy that guides users through interfaces. Key sections in its SKILL.md: What You Do; Hierarchy Tools; Size; Weight; Color and Contrast; Spacing; Position; Density.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/visual-hierarchy`

### vite-patterns

**Path:** `Code/Frontend-UI/vite-patterns/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Vite build tool patterns including config, plugins, HMR, env variables, proxy setup, SSR, library mode, dependency pre-bundling, and build optimization. Activate when working with vite.config.ts, Vite plugins, or Vite-based projects.

**How it works:** Build tool and dev server patterns for Vite 8+ projects. Covers configuration, environment variables, proxy setup, library mode, dependency pre-bundling, and common production pitfalls. Workflow: Dev mode serves source files as native ESM — no bundling. Transforms happen on-demand per module request, which is why cold starts are fast and HMR is precise. → Build mode uses Rolldown (v7+) or Rollup (v5–v6) to bundle the app for production with tree-shaking, code-splitting, and Oxc-based minification. → Dependency pre-bundling converts CJS/UMD deps to ESM once via esbuild and caches the result under nodemodules/.vite, so subsequent starts skip the work. → Plugins share a unified interface across dev and build — the same plugin object works for both the dev server's on-demand transforms and the production pipeline. → Environment variables are statically inlined at build time. VITE-prefixed vars become public constants in the bundle; everything unprefixed is invisible to client code.. Key sections in its SKILL.md: When to Use; How It Works; Examples; Config Structure; Plugins; HMR API; Environment Variables; Security.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/vite-patterns`

### von-restorff-effect

**Path:** `Code/Frontend-UI/von-restorff-effect/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply the Von Restorff Effect — the element that differs from its neighbours is the one remembered. Use when a single action must dominate. For overall ordering rather than single-element emphasis, use visual-hierarchy.

**How it works:** You are an expert in visual differentiation and its effect on memory and attention. Key sections in its SKILL.md: What You Do; The Principle; Key Distinction; Applications; What to Avoid; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/von-restorff-effect`

### vue-patterns

**Path:** `Code/Frontend-UI/vue-patterns/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Vue.js 3 Composition API patterns, component architecture, reactivity best practices, Pinia state management, Vue Router navigation, and Nuxt SSR patterns. Activates for Vue, Nuxt, Vite, or Pinia projects. Use when building or reviewing Vue 3, Nuxt, or Pinia code — Composition API, reactivity, or router navigation.

**How it works:** Comprehensive guide for Vue.js 3 development using Composition API (&lt;script setup&gt;), covering component design, reactivity, state management, routing, testing, and SSR patterns. Nuxt-specific guidance is included where it differs from vanilla Vue. Key sections in its SKILL.md: When to Activate; 1. Project Structure; Recommended Layout (Feature-First); File Naming; 2. Component Architecture; Single-File Component Order; Presentational vs Container; Props Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/vue-patterns`

### wireframe-spec

**Path:** `Code/Frontend-UI/wireframe-spec/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Specify wireframe layout — content priority, component placement, and annotation. Use when defining structure before visual design. For grid mechanics, use layout-grid (ui-design).

**How it works:** You are an expert in creating annotated wireframe specifications. Key sections in its SKILL.md: What You Do; Wireframe Components; Content Blocks; Annotations; Content Specifications; Fidelity Levels; Wireframe Conventions; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/wireframe-spec`

### wizard

**Path:** `Code/Frontend-UI/wizard/` · **Size:** 3 files, 14 KB

**What it does:** Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can perform itself.

**How it works:** A wizard is a bash script that walks a human, step by step, through a manual procedure that's tedious to do by hand and tedious to re-explain to an AI every time. It opens each URL, says exactly what to click and copy, captures the values, writes them where they belong (.env, GitHub secrets), confirms at every stage, and shows how many stages are left. It might configure third-party services, run a one-off migration, or move the project from one state to another. Workflow: For setup: .env, .env.example, .env., README, docker-compose, framework config, and .github/workflows/ (every secrets. / vars. reference is a value the wizard must… → For a migration or transition: the current state, the target state, and the irreversible actions between them.. Key sections in its SKILL.md: Process; 1. Scope the procedure; 2. Map each stage's journey; 3. Author the wizard; 4. Verify and hand off.

**Contents:** agents/ (1), root: SKILL.md, template.sh

**Source:** custom-skills — `custom-skills/wizard`

### zeigarnik-effect

**Path:** `Code/Frontend-UI/zeigarnik-effect/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply the Zeigarnik Effect — incomplete tasks stay mentally active. Use when designing progress indicators, saved drafts, and return hooks. For the emotional shape of the ending, use peak-end-rule.

**How it works:** You are an expert in task completion psychology and motivational design. Key sections in its SKILL.md: What You Do; The Principle; Applications; Progress indicators and multi-step flows; Re-engagement touchpoints; Interruption handling; Checklists and completion meters; When the Zeigarnik Effect Creates Problems.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/zeigarnik-effect`

## Code/Backend (32 skills)

### agent-payment-x402

**Path:** `Code/Backend/agent-payment-x402/` · **Size:** 1 files, 36 KB · **License:** MIT (ECC upstream)

**What it does:** Add x402 payment execution to AI agents with per-task budgets, spending controls, and non-custodial wallets. Supports Base through agentwallet-sdk, X Layer through OKX Payments / OKX Agent Payments Protocol, and Solana plus multi-network EVM through the upstream x402 packages with facilitator-based settlement. Use when an agent must pay for something itself and needs per-task budgets, spending controls, and a non-custodial wallet.

**How it works:** Enable AI agents to make policy-gated payments with built-in spending controls. Uses the x402 HTTP payment protocol and MCP tools so agents can pay for external services, APIs, or other agents without custodial risk. Key sections in its SKILL.md: When to Use; Decision Tree; Supported Networks; How It Works; x402 Protocol; Spending Controls; Non-Custodial Wallets; MCP Integration.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-payment-x402`

### api-connector-builder

**Path:** `Code/Backend/api-connector-builder/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Build a new API connector or provider by matching the target repo's existing integration pattern exactly. Use when adding one more integration without inventing a second architecture.

**How it works:** Use this when the job is to add a repo-native integration surface, not just a generic HTTP client. Key sections in its SKILL.md: When to Use; Guardrails; Workflow; 1. Learn the house style; 2. Narrow the target integration; 3. Build in repo-native layers; 4. Validate against the source pattern; Reference Shapes.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/api-connector-builder`

### api-design

**Path:** `Code/Backend/api-design/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** REST API design patterns including resource naming, status codes, pagination, filtering, error responses, versioning, and rate limiting for production APIs. Use when designing or reviewing REST endpoints, resource names, status codes, pagination, or versioning.

**How it works:** Conventions and best practices for designing consistent, developer-friendly REST APIs. Key sections in its SKILL.md: When to Activate; Resource Design; URL Structure; Naming Rules; HTTP Methods and Status Codes; Method Semantics; Status Code Reference; Common Mistakes.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/api-design`

### backend-patterns

**Path:** `Code/Backend/backend-patterns/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Backend architecture patterns, API design, database optimization, and server-side best practices for Node.js, Express, and Next.js API routes. Use when building or reviewing Node.js, Express, or Next.js API routes and their data access.

**How it works:** Backend architecture patterns and best practices for scalable server-side applications. Key sections in its SKILL.md: When to Activate; API Design Patterns; RESTful API Structure; Repository Pattern; Service Layer Pattern; Middleware Pattern; Database Patterns; Query Optimization.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/backend-patterns`

### content-hash-cache-pattern

**Path:** `Code/Backend/content-hash-cache-pattern/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Cache expensive file processing results using SHA-256 content hashes — path-independent, auto-invalidating, with service layer separation. Use when repeated file processing is slow and results should be cached and invalidated by content rather than path.

**How it works:** Cache expensive file processing results (PDF parsing, text extraction, image analysis) using SHA-256 content hashes as cache keys. Unlike path-based caching, this approach survives file moves/renames and auto-invalidates when content changes. Key sections in its SKILL.md: When to Activate; Core Pattern; 1. Content-Hash Based Cache Key; 2. Frozen Dataclass for Cache Entry; 3. File-Based Cache Storage; 4. Service Layer Wrapper (SRP); Key Design Decisions; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/content-hash-cache-pattern`

### contract-first

**Path:** `Code/Backend/contract-first/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Coordinate frontend/backend or service-to-service work through one authoritative machine-checkable contract (OpenAPI, AsyncAPI, Protocol Buffers, or JSON Schema), with generated consumer types and contract-verified integration. Use when parallel consumer and provider work must evolve an API or event schema without field drift, mock/production shape mismatch, or one side silently redefining the interface.

**How it works:** Coordinate frontend/backend or service-to-service work through one authoritative, machine-checkable contract. Consumers state what they need, providers implement that shape, and both sides verify against the same artifact before integration. Key sections in its SKILL.md: When to Activate; The Boundary Artifact; Consumer-First Workflow; 1. Identify Consumers and Owners; 2. Describe Consumer Jobs; 3. Define the Smallest Useful Contract; 4. Generate or Derive Consumer Types; 5. Verify the Provider.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/contract-first`

### database-migrations

**Path:** `Code/Backend/database-migrations/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Safe, reversible database migration patterns: forward-only production changes, expand-contract zero-downtime renames, concurrent indexes, batched backfills, and per-tool workflows for PostgreSQL, Prisma, Drizzle, Kysely, Django, and golang-migrate. Use when writing a schema or data migration, adding a column or index to a large table, planning a rollback, or preparing a zero-downtime deploy.

**How it works:** Safe, reversible database schema changes for production systems. Key sections in its SKILL.md: When to Activate; Core Principles; Migration Safety Checklist; PostgreSQL Patterns; Adding a Column Safely; Adding an Index Without Downtime; Renaming a Column (Zero-Downtime); Removing a Column Safely.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/database-migrations`

### django-celery

**Path:** `Code/Backend/django-celery/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Django + Celery async task patterns — configuration, task design, beat scheduling, retries, canvas workflows, monitoring, and testing. Use when adding background jobs, scheduled tasks, or async processing to a Django app.

**How it works:** Production-grade patterns for background task processing in Django using Celery with Redis or RabbitMQ. Key sections in its SKILL.md: When to Activate; Project Setup; Installation; celery.py — App Entrypoint; Django Settings; Running Workers; Task Design Patterns; Basic Task.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/django-celery`

### django-patterns

**Path:** `Code/Backend/django-patterns/` · **Size:** 1 files, 21 KB · **License:** MIT (ECC upstream)

**What it does:** Django architecture patterns, REST API design with DRF, ORM best practices, caching, signals, middleware, and production-grade Django apps. Use when building or reviewing Django apps, DRF APIs, ORM queries, or caching.

**How it works:** Production-grade Django architecture patterns for scalable, maintainable applications. Key sections in its SKILL.md: When to Activate; Project Structure; Recommended Layout; Split Settings Pattern; Model Design Patterns; Model Best Practices; QuerySet Best Practices; Manager Methods.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/django-patterns`

### evm-token-decimals

**Path:** `Code/Backend/evm-token-decimals/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Prevent silent decimal mismatch bugs across EVM chains. Covers runtime decimal lookup, chain-aware caching, bridged-token precision drift, and safe normalization for bots, dashboards, and DeFi tools. Use when handling token amounts across EVM chains, or when a balance, price, or transfer amount is off by orders of magnitude.

**How it works:** Silent decimal mismatches are one of the easiest ways to ship balances or USD values that are off by orders of magnitude without throwing an error. Key sections in its SKILL.md: When to Use; How It Works; Examples; Query decimals at runtime; Cache by chain and token; Handle odd tokens defensively; Normalize to 18-decimal WAD in Solidity; TypeScript with ethers.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/evm-token-decimals`

### fastapi-patterns

**Path:** `Code/Backend/fastapi-patterns/` · **Size:** 1 files, 16 KB · **License:** MIT (ECC upstream)

**What it does:** FastAPI best practices covering project structure, Pydantic v2 schemas, dependency injection, async handlers, authentication, authorization, transactional service layers, and testing with httpx and pytest. Use when building or reviewing FastAPI apps — Pydantic schemas, dependencies, async handlers, auth, or tests.

**How it works:** Modern, production-grade FastAPI development: project layout, Pydantic v2 schemas, dependency injection, async patterns, auth, transactional service methods, and testing. Key sections in its SKILL.md: Project Structure; App Factory and Lifespan; Configuration with pydantic-settings; Pydantic Schemas (v2); Dependency Injection; Router and Endpoint Design; Service Layer; Testing with httpx and pytest.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/fastapi-patterns`

### healthcare-cdss-patterns

**Path:** `Code/Backend/healthcare-cdss-patterns/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Clinical Decision Support System (CDSS) development patterns. Drug interaction checking, dose validation, clinical scoring (NEWS2, qSOFA), alert severity classification, and integration into EMR workflows. Use when building clinical decision support — drug interaction checks, dose validation, clinical scoring, or alert severity.

**How it works:** Patterns for building Clinical Decision Support Systems that integrate into EMR workflows. CDSS modules are patient safety critical — zero tolerance for false negatives. Workflow: checkInteractions(newDrug, currentMeds, allergies) — Checks a new drug against current medications and known allergies. Returns severity-sorted InteractionAlert[]. Uses… → validateDose(drug, dose, route, weight, age, renalFunction) — Validates a prescribed dose against weight-based, age-adjusted, and renal-adjusted rules. Returns… → calculateNEWS2(vitals) — National Early Warning Score 2 from NEWS2Input. Returns NEWS2Result with total score, risk level, and escalation guidance.. Key sections in its SKILL.md: When to Use; How It Works; Drug Interaction Checking; Dose Validation; Clinical Scoring: NEWS2; Alert Severity and UI Behavior; Testing CDSS (Zero Tolerance for False Negatives); Anti-Patterns.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/healthcare-cdss-patterns`

### healthcare-emr-patterns

**Path:** `Code/Backend/healthcare-emr-patterns/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** EMR/EHR development patterns for healthcare applications. Clinical safety, encounter workflows, prescription generation, clinical decision support integration, and accessibility-first UI for medical data entry. Use when building EMR or EHR features such as encounter workflows, prescription generation, or clinical data entry UI.

**How it works:** Patterns for building Electronic Medical Record (EMR) and Electronic Health Record (EHR) systems. Prioritizes patient safety, clinical accuracy, and practitioner efficiency. Key sections in its SKILL.md: When to Use; How It Works; Patient Safety First; Single-Page Encounter Flow; Smart Template System; Medication Safety Pattern; Locked Encounter Pattern; UI Patterns for Clinical Data.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/healthcare-emr-patterns`

### jpa-patterns

**Path:** `Code/Backend/jpa-patterns/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** JPA/Hibernate patterns for entity design, relationships, query optimization, transactions, auditing, indexing, pagination, and pooling in Spring Boot. Use when designing JPA entities or relationships, or when a Hibernate query, transaction, or N+1 problem needs fixing.

**How it works:** Use for data modeling, repositories, and performance tuning in Spring Boot. Key sections in its SKILL.md: When to Activate; Entity Design; Relationships and N+1 Prevention; Repository Patterns; Transactions; Pagination; Indexing and Performance; Connection Pooling (HikariCP).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/jpa-patterns`

### kotlin-exposed-patterns

**Path:** `Code/Backend/kotlin-exposed-patterns/` · **Size:** 1 files, 22 KB · **License:** MIT (ECC upstream)

**What it does:** JetBrains Exposed ORM patterns including DSL queries, DAO pattern, transactions, HikariCP connection pooling, Flyway migrations, and repository pattern. Use when working with the Exposed ORM — DSL or DAO queries, transactions, pooling, or migrations.

**How it works:** Comprehensive patterns for database access with JetBrains Exposed ORM, including DSL queries, DAO, transactions, and production-ready configuration. Key sections in its SKILL.md: When to Use; How It Works; Examples; DSL Query; DAO Entity Usage; HikariCP Configuration; Database Setup; HikariCP Connection Pooling.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kotlin-exposed-patterns`

### kotlin-ktor-patterns

**Path:** `Code/Backend/kotlin-ktor-patterns/` · **Also fits:** Code/Mobile · **Size:** 1 files, 20 KB · **License:** MIT (ECC upstream)

**What it does:** Ktor server patterns including routing DSL, plugins, authentication, Koin DI, kotlinx.serialization, WebSockets, and testApplication testing. Use when building a Ktor server — routing, plugins, auth, DI, serialization, or tests.

**How it works:** Comprehensive Ktor patterns for building robust, maintainable HTTP servers with Kotlin coroutines. Key sections in its SKILL.md: When to Activate; Application Structure; Standard Ktor Project Layout; Application Entry Point; Routing DSL; Basic Routes; Route Organization with Authenticated Routes; Content Negotiation & Serialization.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kotlin-ktor-patterns`

### laravel-patterns

**Path:** `Code/Backend/laravel-patterns/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Laravel architecture patterns, routing/controllers, Eloquent ORM, service layers, queues, events, caching, and API resources for production apps. Use when building or reviewing Laravel apps — controllers, Eloquent, service layers, queues, or API resources.

**How it works:** Production-grade Laravel architecture patterns for scalable, maintainable applications. Workflow: Structure the app around clear boundaries (controllers -&gt; services/actions -&gt; models). → Use explicit bindings and scoped bindings to keep routing predictable; still enforce authorization for access control. → Favor typed models, casts, and scopes to keep domain logic consistent. → Keep IO-heavy work in queues and cache expensive reads. → Centralize config in config/ and keep environments explicit.. Key sections in its SKILL.md: When to Use; How It Works; Examples; Project Structure; Recommended Layout; Controllers -&gt; Services -&gt; Actions; Routing and Controllers; Route Model Binding (Scoped).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/laravel-patterns`

### laravel-plugin-discovery

**Path:** `Code/Backend/laravel-plugin-discovery/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Discover and evaluate Laravel packages via LaraPlugins.io MCP. Use when the user wants to find plugins, check package health, or assess Laravel/PHP compatibility.

**How it works:** Find, evaluate, and choose healthy Laravel packages using the LaraPlugins.io MCP server. Key sections in its SKILL.md: When to Use; MCP Requirement; MCP Tools; SearchPluginTool; GetPluginDetailsTool; How It Works; Finding Packages; Evaluating Packages.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/laravel-plugin-discovery`

### latency-critical-systems

**Path:** `Code/Backend/latency-critical-systems/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Optimize and verify latency-sensitive systems — realtime dashboards, market data feeds, streaming agents, execution gateways, queues, and caches — by tracking p50/p95/p99 latency, freshness age, and queue depth, mapping hot paths, and running live readbacks. Use when p95 latency, throughput, or data freshness matters.

**How it works:** Use this skill when the user cares about realtime behavior, hot paths, streaming freshness, or execution speed. This includes HFT-like infrastructure, but the skill is engineering-focused. It does not authorize live trading or financial advice. Key sections in its SKILL.md: Split The Metrics; Map The Hot Path; Optimization Order; Verification; Guardrails.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/latency-critical-systems`

### mailtrap-email-integration

**Path:** `Code/Backend/mailtrap-email-integration/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Guides agents through integrating transactional email sending via Mailtrap's Email API, including sandbox testing, domain verification, and API authentication. Use when implementing email-sending features, debugging delivery issues, or setting up safe dev/staging email testing.

**How it works:** Patterns for adding transactional email sending to an application using Mailtrap's Email API and Sandbox, covering authentication, environment separation, and common delivery pitfalls. Key sections in its SKILL.md: When to Activate; Core Concepts; Code Examples; Anti-Patterns; Best Practices; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mailtrap-email-integration`

### mybatis-patterns

**Path:** `Code/Backend/mybatis-patterns/` · **Size:** 1 files, 18 KB · **License:** MIT (ECC upstream)

**What it does:** MyBatis and MyBatis-Spring patterns for mapper design, XML and annotation SQL, result mapping, dynamic SQL safety, transactions, batching, pagination, and query performance. Use when building or reviewing Java persistence code with MyBatis, Spring Boot, MyBatis-Spring, or MyBatis-based legacy applications.

**How it works:** Use MyBatis when SQL control and explicit mappings matter. Keep SQL readable, make mapper contracts small, and put business transactions in the service layer. Pair this skill with springboot-patterns for application structure, database-migrations for schema changes, postgres-patterns or mysql-patterns for engine-specific SQL, and security-review for untrusted input and access-control concerns. Workflow: Register mappers once, either with @Mapper on each interface or with → Keep the XML namespace equal to the mapper interface's fully qualified name. → Give each statement a stable, descriptive id; treat mapper methods as a → Return a domain DTO or projection for read paths instead of exposing a large → Keep schema changes in migrations. Do not make mapper startup silently create. Key sections in its SKILL.md: When to Activate; How It Works; Examples; Parameter Binding and SQL Safety; XML, Result Types, and Result Maps; Dynamic SQL; Transactions and Sessions; Pagination and Large Reads.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mybatis-patterns`

### mysql-patterns

**Path:** `Code/Backend/mysql-patterns/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** MySQL and MariaDB schema, query, indexing, transaction, replication, and connection-pool patterns for production backends. Use when designing MySQL or MariaDB schemas and indexes, or when a query, transaction, or replica lags.

**How it works:** Use this skill when working on MySQL or MariaDB schema design, migrations, slow-query investigation, queue-style transactions, connection pools, or production database configuration. Prefer exact version checks before applying a feature-specific pattern because MySQL and MariaDB have diverged in several SQL details. Key sections in its SKILL.md: Activation; Version Check; Schema Defaults; Indexing; Query Patterns; Upsert; Keyset Pagination; JSON Fields.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mysql-patterns`

### nestjs-patterns

**Path:** `Code/Backend/nestjs-patterns/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** NestJS architecture patterns for modules, controllers, providers, DTO validation, guards, interceptors, config, and production-grade TypeScript backends. Use when building or reviewing a NestJS backend — modules, providers, DTO validation, guards, or interceptors.

**How it works:** Production-grade NestJS patterns for modular TypeScript backends. Key sections in its SKILL.md: When to Activate; Project Structure; Bootstrap and Global Validation; Modules, Controllers, and Providers; DTOs and Validation; Auth, Guards, and Request Context; Exception Filters and Error Shape; Config and Environment Validation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nestjs-patterns`

### nutrient-document-processing

**Path:** `Code/Backend/nutrient-document-processing/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Process, convert, OCR, extract, redact, sign, and fill documents using the Nutrient DWS API. Works with PDFs, DOCX, XLSX, PPTX, HTML, and images. Use when converting, OCRing, extracting from, redacting, signing, or filling documents via the Nutrient DWS API.

**How it works:** Process documents with the Nutrient DWS Processor API. Convert formats, extract text and tables, OCR scanned documents, redact PII, add watermarks, digitally sign, and fill PDF forms. Key sections in its SKILL.md: Setup; Operations; Convert Documents; Extract Text and Data; OCR Scanned Documents; Redact Sensitive Information; Add Watermarks; Digital Signatures.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nutrient-document-processing`

### postgres-patterns

**Path:** `Code/Backend/postgres-patterns/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** PostgreSQL database patterns for query optimization, schema design, indexing, and security. Based on Supabase best practices. Use when designing PostgreSQL schemas, indexes, or RLS policies, or when a query is too slow.

**How it works:** Quick reference for PostgreSQL best practices. For detailed guidance, use the database-reviewer agent. Key sections in its SKILL.md: When to Activate; Quick Reference; Index Cheat Sheet; Data Type Quick Reference; Common Patterns; Anti-Pattern Detection; Configuration Template; Related.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/postgres-patterns`

### prisma-patterns

**Path:** `Code/Backend/prisma-patterns/` · **Size:** 1 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Prisma ORM patterns for TypeScript backends — schema design, query optimization, transactions, pagination, and critical traps like updateMany returning count not records, $transaction timeouts, migrate dev resetting the DB, @updatedAt skipped on bulk writes, and serverless connection exhaustion. Use when writing a Prisma schema or query, or debugging transactions, migrations, or serverless connection limits.

**How it works:** Production patterns and non-obvious traps for Prisma ORM in TypeScript backends. Key sections in its SKILL.md: When to Activate; Core Concepts; ID Strategy; Schema Defaults; include vs select; Transaction Form Selection; PrismaClient Singleton; N+1 Problem.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/prisma-patterns`

### quarkus-patterns

**Path:** `Code/Backend/quarkus-patterns/` · **Size:** 1 files, 22 KB · **License:** MIT (ECC upstream)

**What it does:** Quarkus 3.x LTS architecture patterns with Camel for messaging, RESTful API design, CDI services, data access with Panache, and async processing. Use for Java Quarkus backend work with event-driven architectures. Use when building or reviewing a Quarkus service, especially with Camel messaging or Panache data access.

**How it works:** Quarkus 3.x architecture and API patterns for cloud-native, event-driven services with Apache Camel. Key sections in its SKILL.md: When to Activate; Service Layer with Multiple Dependencies; Custom Logging Context Pattern (Logback); Event Service Pattern; Camel Message Publishing (RabbitMQ); Camel Direct Routes (In-Memory); Camel File Processing; Camel Bean Invocation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/quarkus-patterns`

### rails-patterns

**Path:** `Code/Backend/rails-patterns/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Ruby on Rails framework patterns for Rails 7.1+ and 8.x apps. Covers the directory contract, skinny controllers with service objects, form objects, query objects, idiomatic ActiveRecord, background jobs, ViewComponent, Hotwire, and the Rails 8 Solid stack. Use when building or reviewing Rails apps, controllers, models, services, jobs, or views.

**How it works:** Framework patterns for modern Ruby on Rails applications (Rails 7.1+ and 8.x). Rails is opinionated by design; these are the patterns the community has converged on for apps that stay maintainable past the 50-model mark. This skill is the "how." For the "what" and "when" (the decisions about which pattern to reach for), see the Ruby patterns rules — rules/ruby/patterns.md in this repository, installed as rules/ecc/ruby/patterns.md. Key sections in its SKILL.md: When to Activate; Core Concepts; The directory contract; Skinny controllers; Service objects; Form objects; Query objects; Background jobs.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/rails-patterns`

### redis-patterns

**Path:** `Code/Backend/redis-patterns/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Redis data structure patterns, caching strategies, distributed locks, rate limiting, pub/sub, and connection management for production applications. Use when adding caching, a distributed lock, rate limiting, or pub/sub with Redis, or when key design needs review.

**How it works:** Quick reference for Redis best practices across common backend use cases. Key sections in its SKILL.md: How It Works; When to Activate; Data Structure Cheat Sheet; Core Patterns; Cache-Aside (Lazy Loading); Write-Through Cache; Cache Invalidation; Session Storage.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/redis-patterns`

### springboot-patterns

**Path:** `Code/Backend/springboot-patterns/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Spring Boot architecture patterns, REST API design, layered services, data access, caching, async processing, and logging. Use for Java Spring Boot backend work. Use when building or reviewing a Spring Boot backend — REST layer, services, data access, caching, or async work.

**How it works:** Spring Boot architecture and API patterns for scalable, production-grade services. Key sections in its SKILL.md: When to Activate; REST API Structure; Repository Pattern (Spring Data JPA); Service Layer with Transactions; DTOs and Validation; Exception Handling; Caching; Async Processing.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/springboot-patterns`

### tinystruct-patterns

**Path:** `Code/Backend/tinystruct-patterns/` · **Size:** 7 files, 52 KB · **License:** MIT (ECC upstream)

**What it does:** Expert guidance for developing with the tinystruct Java framework. Use when working on the tinystruct codebase or any project built on tinystruct — including generating the bin/dispatcher and bin/dispatcher.cmd launcher scripts when a project lacks them, creating Application classes, @Action-mapped routes, unit tests, ActionRegistry, HTTP/CLI dual-mode handling, the built-in HTTP server, the event system, JSON with Builder/Builders, database persistence with AbstractData, POJO generation, Server-Sent Events (SSE), file uploads, and outbound HTTP networking.

**How it works:** Architecture and implementation patterns for building modules with the tinystruct Java framework – a lightweight, high-performance framework that treats CLI and HTTP as equal citizens, requiring no main() method and minimal configuration. Workflow: Schema Merging: Input schemas of all overloads with the same name are dynamically merged into a unified JSON schema. Properties are unioned, and required properties are… → Execution Routing: When executing a tool, the server iterates sequentially through the available overloaded methods, attempting execution. Each method's schema…. Key sections in its SKILL.md: Core Principle; Primary Development Tool: bin/dispatcher; Generating bin/dispatcher and bin/dispatcher.cmd; When to Activate; When to Use; How It Works; Examples; Basic Application (MyService).

**Contents:** references/ (6), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/tinystruct-patterns`

### x-api

**Path:** `Code/Backend/x-api/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** X/Twitter API integration for posting tweets, threads, reading timelines, search, and analytics. Covers OAuth auth patterns, rate limits, and platform-native content posting. Use when the user wants to interact with X programmatically.

**How it works:** Programmatic interaction with X (Twitter) for posting, reading, searching, and analytics. Key sections in its SKILL.md: When to Activate; Authentication; OAuth 2.0 Bearer Token (App-Only); OAuth 1.0a (User Context); Core Operations; Post a Tweet; Post a Thread; Read User Timeline.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/x-api`

## Code/Mobile (47 skills)

### adaptive

**Path:** `Code/Mobile/adaptive/` · **Size:** 17 files, 129 KB

**What it does:** Instructions to make or update an app's UI so that it adapts to different Android devices including phones, tablets, foldables, laptops, desktop, TV, Auto, and XR. It includes how to handle different window sizes, pointing devices (such as mouse) and text entry devices (such as keyboard) using the Compose MediaQuery API, and how to preserve UI, navigation, scroll, and media playback state across configuration changes (such as folding/unfolding a foldable, rotating a device, or resizing a window). It also covers multi-pane layouts using Navigation3 Scenes, adaptive UI components (such as buttons) with varying target sizes, and adaptive layouts (including navigation areas - nav rails and nav…

**How it works:** Use Compose for all screens. If it's still using Fragments or Views, suggest using the XML to Compose skill to migrate those screens. Use Jetpack Navigation 3. If it doesn't, suggest the Navigation 3 skill to migrate the app. Workflow: Step 1: Verify current UI → Step 2: Make the navigation bar adaptive → Step 3: Add multi-pane layouts → Step 4: Make vertical lists adaptive by changing the number of columns → Step 5: Hide app bars when scrolling. Key sections in its SKILL.md: Prerequisites; Workflow to make an app adaptive; Step 1. Verify current UI; Step 2. Make the navigation bar adaptive; Step 2.1. Control navigation area visibility; Step 3. Add multi-pane layouts using Navigation 3 Scenes; Step 3.1. List-detail; Step 3.2. Supporting pane.

**Contents:** references/ (16), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/adaptive`

### agp-9-upgrade

**Path:** `Code/Mobile/agp-9-upgrade/` · **Size:** 7 files, 76 KB

**What it does:** Upgrades, or migrates, an Android project to use Android Gradle Plugin (AGP) version 9. Do not use this skill for migrating Kotlin Multiplatform (KMP) projects.

**How it works:** See the AGP 9 migration guide for the major changes, many breaking, in AGP 9 compared to AGP 8. Key sections in its SKILL.md: Migration guide; Requirements; Steps; Step 1: Update dependencies; Step 2: Migrate to built-in Kotlin; Step 3. Migrate to the new AGP DSL; Step 4. Migrate kapt to KSP or legacy-kapt; Step 5. BuildConfig.

**Contents:** references/ (6), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/agp-9-upgrade`

### android-clean-architecture

**Path:** `Code/Mobile/android-clean-architecture/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Clean Architecture patterns for Android and Kotlin Multiplatform projects — module structure, dependency rules, UseCases, Repositories, and data layer patterns. Use when structuring modules, layers, or data flow in an Android or KMP project.

**How it works:** Clean Architecture patterns for Android and KMP projects. Covers module boundaries, dependency inversion, UseCase/Repository patterns, and data layer design with Room, SQLDelight, and Ktor. Key sections in its SKILL.md: When to Activate; Module Structure; Recommended Layout; Dependency Rules; Domain Layer; UseCase Pattern; Domain Models; Repository Interfaces.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/android-clean-architecture`

### android-cli

**Path:** `Code/Mobile/android-cli/` · **Size:** 1 files, 34 KB

**What it does:** Provides instructions for installing and using the android CLI. The android command-line tool is a critical tool for Android development and helps you create new Android projects, install APKs onto devices and emulators and launch and run apps on them, manage and interact with Android virtual devices (including screenshots and UI inspection), manage Android SDK components, inspect built artifacts (APK, AAB, JAR, AAR) for build and optimization details, render Compose previews, look up official Android documentation, and discover and install official Android skills.

**How it works:** This skill provides instructions for using the android CLI tool. The tool includes various commands for creating projects, running applications, interacting with devices, and managing the CLI environment. Workflow: Comment: The settings page was shown. Key sections in its SKILL.md: Installation; SDK management; Project creation; Interacting with Android devices; UI Dump; Screenshot; Input; Android Interaction Rules.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/android-cli`

### android-for-cars-parked-apps

**Path:** `Code/Mobile/android-for-cars-parked-apps/` · **Size:** 2 files, 73 KB

**What it does:** Adapt existing Android video streaming apps, games, and web browsers to run as parked apps on Android Auto and Android Automotive OS. Covers manifest configuration, Google Play hardware feature declarations, compatibility mode, back navigation affordances, orientation and display continuity, controllable system bar insets, irregular display cutouts, driver distraction lifecycle handling, MediaSession playback restrictions with CarUxRestrictionsManager, background audio while driving, and browser sensitive data protection. Use this skill when migrating, building, or auditing parked apps for cars to meet Car App Quality guidelines. Don't use for media audio apps, templated Car App Library…

**How it works:** Adapt existing Android video apps, games, and web browsers to run as parked apps on Android Auto and Android Automotive OS. Follow these steps to meet the car app quality guidelines for Google Play distribution. Key sections in its SKILL.md: Prerequisites; Glossary; Codebase exploration; Step 1: Configure the app manifest; 1.1: Identify the app category; 1.2: Identify target platforms and hardware features; Step 2: Provide back navigation and orientation support; 2.1: Add in-app back and close affordances.

**Contents:** references/ (1), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/android-for-cars-parked-apps`

### android-profiler

**Path:** `Code/Mobile/android-profiler/` · **Also fits:** Code/Frontend-UI · **Size:** 26 files, 80 KB

**What it does:** Records and analyzes Android performance data and diagnoses performance bottlenecks across user apps, system apps, and system services, even if the user does not explicitly mention profiling or traces. Use when: recording system traces, CPU call stacks, Vulkan GPU/DRM memory, or Java/native heap profiles; analyzing Perfetto traces for UI jank, frame drops, ANRs, or app startup latency issues; investigating CPU bottlenecks, IPC/Binder storms, or thread scheduling stalls; diagnosing battery drain, modem power rails, and kernel wake locks; debugging memory pressure, Low Memory Kills (LMK), OOMs, leaks, and allocation churn; performing A/B baseline trace comparisons to find regressions;…

**How it works:** Your primary role is to figure out what the user wants to do (disambiguation), find the right instructions for it (workflow discovery), and follow them step-by-step (following the execution plan). If the request is unclear, work with the user to finalize the execution plan before proceeding. Key sections in its SKILL.md: Prerequisites and Setup; Intent Disambiguation; Recording; Analysis.

**Contents:** analysis/ (11), recording/ (10), references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/android-profiler`

### anr-audit-and-fix

**Path:** `Code/Mobile/anr-audit-and-fix/` · **Size:** 4 files, 23 KB

**What it does:** Audits Android codebases for ANR risks and diagnoses ANR stack dumps. Use this skill when scanning Android code for ANR risks or triaging ANR stack dumps. Don't use for non-ANR crashes, dropped frames, general CPU profiling, or Perfetto system traces.

**How it works:** Select the execution path matching the user's request: Key sections in its SKILL.md: 1. Path A: Static codebase ANR risk audit; 2. Path B: Trace-driven diagnosis and remediation.

**Contents:** references/ (3), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/anr-audit-and-fix`

### apparatus

**Path:** `Code/Mobile/apparatus/` · **Size:** 26 files, 208 KB · **License:** MIT

**What it does:** Build an interactive explainer for a React Native or Expo app — a small isometric machine whose working is the idea being explained, drawn with react-native-svg, moved on the UI thread with Reanimated and Gesture Handler, and framed in a PanelUI card with a live readout. Use when someone asks to explain how something works inside an app (a spring animation, rate limiting, a cache, an engine, a cell, an algorithm), wants a how-it-works or onboarding illustration that responds to touch, an interactive diagram or technical drawing on a phone screen, or a "show me how X works" figure, even if they never say "isometric" or "machine". Not for charts of data (use the chart components) or for the…

**How it works:** An apparatus figure explains an idea by building a machine that works the way the idea works, and letting the reader run it with a finger. The carriage is the animated value; the balls in the magazine are the tokens; the piston that stops at the top is top dead centre. The reader understands the idea because they recognise the machine, and every number the figure shows comes from the same model that moves its parts. Workflow: Size it. As above. → Write the truth first. Collect the real numbers and behaviour — counts, → Invent the machine. One sentence: what moves, and what that motion means. → List the parts. At least 40 for a Figure, grouped: base (plate, feet, → Plan the world. World units are about one point of the real object; x. Key sections in its SKILL.md: The one rule; Sizes; Workflow; Rules that are easy to break; The kit; References.

**Contents:** examples/ (15), kit/ (5), references/ (5), root: SKILL.md

**Source:** ui-skills — `ui-skills/PanelUI/apps/docs/public/skills/apparatus` · **Also found in:** ui-skills: `ui-skills/PanelUI/skills/apparatus`

### appfunctions

**Path:** `Code/Mobile/appfunctions/` · **Size:** 7 files, 45 KB

**What it does:** Analyzes Android apps to find user workflows to expose as AppFunctions, such as creating a note, playing media, or sending a message. AI agents, voice commands, and system shortcuts then run them without opening the app UI. Generates Kotlin code with the androidx.appfunctions library, and refines KDoc and the app description so that agents choose and call functions correctly. Use this skill when discovering, implementing, documenting, testing, or upgrading AppFunctions in an Android app, including @AppFunctionDeclaration, @AppFunctionSerializable, @AppFunctionServiceEntryPoint, AppFunctionService, appmetadata.xml, appfn:instructions, adb shell cmd appfunction, and legacy @AppFunction or…

**How it works:** Analyzes Android apps to identify key user workflows to expose as AppFunctions, such as creating a note, playing media, or sending a message, for AI agents, voice commands, and system shortcuts to run without opening the app UI. Workflow: Step 1: Discovery: Analyze Android codebases to identify and recommend potential AppFunctions. Use this step when a user asks to "discover AppFunctions," "find features… → Step 2: Implementation and configuration: Generate Kotlin implementations of AppFunctions, manage system-wide configuration, and configure build dependencies. Use this… → Step 3: KDoc refinement: Optimize AppFunction KDoc and the app description for AI agents and Model Context Protocol. If a user asks to "write KDoc", "optimize for MCP",… → Step 4: Testing and debugging: Provide commands to interact with AppFunctions using ADB for testing and debugging. If a user wants to "list app functions", "invoke an… → Context and terminology: Defines the ubiquitous language, architecture definitions, and design patterns across the AppFunctions skill suite. Load when you need to…. Key sections in its SKILL.md: Prerequisites; Workflows; Critical constraints; Troubleshooting.

**Contents:** references/ (6), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/appfunctions`

### camerax

**Path:** `Code/Mobile/camerax/` · **Size:** 13 files, 55 KB

**What it does:** Provide technical guidance for Android camera development with CameraX. Use when implementing camera features, handling asynchronous recording lifecycles, wiring low-level hardware interop using CameraX, or integrating ML Kit or Media3 effects.

**How it works:** This skill provides procedural guidance and standard patterns for building camera applications on Android, with a focus on CameraX, including its Camera2Interop utilities, and Media3 integrations. Key sections in its SKILL.md: Core workflows; Handling immutable API patterns; Migrating to CameraX; Comprehensive feature blueprinting; API discovery; Code quality and architectural rules; Hardware and device diversity; Common pitfalls.

**Contents:** references/ (12), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/camerax`

### compose-multiplatform-patterns

**Path:** `Code/Mobile/compose-multiplatform-patterns/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Compose Multiplatform and Jetpack Compose patterns for KMP projects — state management, navigation, theming, performance, and platform-specific UI. Use when building Compose or Jetpack Compose UI, state, navigation, or theming in a KMP project.

**How it works:** Patterns for building shared UI across Android, iOS, Desktop, and Web using Compose Multiplatform and Jetpack Compose. Covers state management, navigation, theming, and performance. Key sections in its SKILL.md: When to Activate; State Management; ViewModel + Single State Object; Collecting State in Compose; Event Sink Pattern; Navigation; Type-Safe Navigation (Compose Navigation 2.8+); Dialog and Bottom Sheet Navigation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/compose-multiplatform-patterns`

### dart-flutter-patterns

**Path:** `Code/Mobile/dart-flutter-patterns/` · **Size:** 1 files, 16 KB · **License:** MIT (ECC upstream)

**What it does:** Production-ready Dart and Flutter patterns covering null safety, immutable state with Freezed, async composition, widget architecture, state management (BLoC, Riverpod, Provider), GoRouter navigation with auth guards, Dio networking, error handling, and testing. Use when writing or reviewing Dart and Flutter code — state, widgets, navigation, networking, or architecture.

**How it works:** Use this skill when: Starting a new Flutter feature and need idiomatic patterns for state management, navigation, or data access Reviewing or writing Dart code and need guidance on null safety, sealed types, or async composition Setting up a new Flutter project and choosing between BLoC, Riverpod, or Provider Implementing secure HTTP clients, WebView integration, or local storage Writing tests for Flutter widgets, Cubits, or Riverpod providers Wiring up GoRouter with authentication guards Workflow: Null safety — avoid !, prefer ?./??/pattern matching → Immutable state — sealed classes, freezed, copyWith → Async composition — concurrent Future.wait, safe BuildContext after await → Widget architecture — extract to classes (not methods), const propagation, scoped rebuilds → State management — BLoC/Cubit events, Riverpod notifiers and derived providers. Key sections in its SKILL.md: When to Use; How It Works; Examples; 1. Null Safety Fundamentals; Prefer Patterns Over Bang Operator; Avoid late Overuse; 2. Immutable State; Sealed Classes for State Hierarchies.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dart-flutter-patterns`

### display-glasses-with-jetpack-compose-glimmer

**Path:** `Code/Mobile/display-glasses-with-jetpack-compose-glimmer/` · **Also fits:** Code/Frontend-UI · **Size:** 24 files, 305 KB

**What it does:** Provides guidelines for developing projected Android XR apps for display glasses using the Jetpack Compose Glimmer UI toolkit. Covers Glimmer design principles, workflows, and interaction models for the glasses form factor. Use this skill to build an Android XR Augmented Experience app with Jetpack Compose Glimmer. Don't use for audio-only AI glasses without a display, non-glasses Android XR headsets (spatial panels or 3D volumes with Jetpack Compose for XR), or phone and tablet Material 3 UIs.

**How it works:** Target compileSdk 37 or higher (compileSdk = 37 or compileSdk { version = release(37) }). When adding dependencies, follow Create your first activity for intelligent eyewear and Declaring Jetpack Compose Glimmer Dependencies (check gradle/libs.versions.toml first; never guess 1.0.0-alpha01): androidx.xr.glimmer:glimmer (1.0.0-alpha21+ or libs.androidx.glimmer) androidx.xr.glimmer:glimmer-google-fonts (1.0.0-alpha21+ or libs.androidx.glimmer.google.fonts) androidx.xr.projected:projected (1.0.0-alpha13+ or… Key sections in its SKILL.md: Glossary; Prerequisites and core constraints; 1. Set up dependencies; 2. Minimize UI and map input controls; 3. Build with Jetpack Compose Glimmer; Implementing Glimmer styles; Implementing Jetpack Compose Glimmer components; 4. Integrate with system UI.

**Contents:** references/ (23), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/display-glasses-with-jetpack-compose-glimmer`

### edge-to-edge

**Path:** `Code/Mobile/edge-to-edge/` · **Size:** 1 files, 14 KB

**What it does:** Use this skill to migrate your Jetpack Compose app to add adaptive edge-to-edge support and troubleshoot common issues. Use this skill to fix UI components (like buttons or lists) that are obscured by or overlapping with the navigation bar or status bar, fix IME insets, and fix system bar legibility.

**How it works:** Project MUST use Android Jetpack Compose. Project MUST target SDK 35 or later. If the SDK is lower than 35, increase the SDK to 35. Key sections in its SKILL.md: Prerequisites; Step 1: plan; Step 2: add edge-to-edge support; Step 3: apply insets; Adaptive Scaffolds; IME; IMEs with Scaffolds code patterns; IMEs without Scaffolds code patterns.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/edge-to-edge`

### engage-sdk-integration

**Path:** `Code/Mobile/engage-sdk-integration/` · **Size:** 29 files, 920 KB

**What it does:** Helps developers integrate, debug, and resolve Play Engage SDK implementation issues. Use when adding Engage SDK support, generating publishing code, mapping data classes to entities, or fixing SDK-related errors.

**How it works:** This skill guides you through integrating the Play Engage SDK into an Android app. It ensures that the code follows the mandatory structure and uses the required Engage entities for each vertical. Workflow: Identify vertical and cluster: → Ask the developer which vertical their app belongs to based on references/schemas/. → Check if the integration is for TV or mobile. If the integration is for TV, read the TV-specific sections in patterns.md as well. → Use {VERTICAL}.md in the references/schemas/ directory to identify the corresponding Engage entities and the client class name. The client field in the JSON provides the… → Note: Initializing the client class requires a Context parameter. For example, AppEngageFoodClient(context).. Key sections in its SKILL.md: Workflow; Reference materials.

**Contents:** references/ (28), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/engage-sdk-integration`

### flutter-dart-code-review

**Path:** `Code/Mobile/flutter-dart-code-review/` · **Size:** 1 files, 23 KB · **License:** MIT (ECC upstream)

**What it does:** Library-agnostic Flutter/Dart code review checklist covering widget best practices, state management patterns (BLoC, Riverpod, Provider, GetX, MobX, Signals), Dart idioms, performance, accessibility, security, and clean architecture. Use when reviewing Flutter or Dart code, whatever state management library the project uses.

**How it works:** Comprehensive, library-agnostic checklist for reviewing Flutter/Dart applications. These principles apply regardless of which state management solution, routing library, or DI framework is used. Workflow: [ ] const constructors used wherever possible — prevents unnecessary rebuilds → [ ] const literals for collections that don't change (const [], const {}) → [ ] Constructor is declared const when all fields are final → [ ] ValueKey used in lists/grids to preserve state across reorders → [ ] GlobalKey used sparingly — only when accessing state across the tree is truly needed. Key sections in its SKILL.md: 1. General Project Health; 2. Dart Language Pitfalls; 3. Widget Best Practices; Widget decomposition:; Const usage:; Key usage:; Theming & design system:; Build method complexity:.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/flutter-dart-code-review`

### foundation-models-on-device

**Path:** `Code/Mobile/foundation-models-on-device/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Apple FoundationModels framework for on-device LLM — text generation, guided generation with @Generable, tool calling, and snapshot streaming in iOS 26+. Use when adding on-device LLM features with Apple FoundationModels on iOS 26+.

**How it works:** Patterns for integrating Apple's on-device language model into apps using the FoundationModels framework. Covers text generation, structured output with @Generable, custom tool calling, and snapshot streaming — all running on-device for privacy and offline support. Key sections in its SKILL.md: When to Activate; Core Pattern — Availability Check; Core Pattern — Basic Session; Core Pattern — Guided Generation with @Generable; 1. Define a Generable Type; 2. Request Structured Output; Supported @Guide Constraints; Core Pattern — Tool Calling.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/foundation-models-on-device`

### glance-appwidget-updates-and-memory

**Path:** `Code/Mobile/glance-appwidget-updates-and-memory/` · **Size:** 13 files, 97 KB

**What it does:** Manages Android AppWidget state updates, background syncs, and RemoteViews bitmap memory limits with Jetpack Glance (androidx.glance:glance-appwidget) and AppWidgetProvider receivers on Android 17 (API 37). Use this skill when configuring Android 17 (API level 37) compileSdk/targetSdk and AndroidManifest.xml widget receivers, refreshing frozen or stale Glance widget UI after CoroutineWorker DataStore preference updates (updateAppWidgetState), downsampling images within the WindowMetrics memory limit for SizeMode.Responsive, SizeMode.Exact, or LazyColumn, sharing content:// URIs with FileProvider, or fixing ActionCallback NoSuchMethodException and AppWidgetProvider…

**How it works:** This skill provides guidance for managing state updates and keeping Android AppWidgets that use Jetpack Glance (androidx.glance:glance-appwidget) or RemoteViews within the Android 17 widget bitmap memory limits. For widget UI layout templates, suggest the glance-canonical-layouts skill. Key sections in its SKILL.md: Prerequisites; Critical mandates; Reference implementation files; Detailed steps; Step 1: Configure SDK levels, dependencies, and manifest declarations; Step 2: Estimate the widget memory cap and downsample images; Step 3: Deduplicate multi-size bitmaps and handle composition errors; Step 4: Pre-decode LazyColumn collection images and assign stable itemIds.

**Contents:** references/ (12), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/glance-appwidget-updates-and-memory`

### glance-canonical-layouts

**Path:** `Code/Mobile/glance-canonical-layouts/` · **Size:** 88 files, 362 KB

**What it does:** Use this skill to create home screen widgets using Jetpack Glance Canonical Layouts from the Android Platform Samples project, or when asked to implement standard widget layout patterns (including Check List, Image Grid, Snap Scrolling, and Standard Toolbar).

**How it works:** To implement a widget Canonical Layout that follows the recommended design patterns: Key sections in its SKILL.md: Dependencies; Canonical layout reference files; Troubleshooting; Checklist.

**Contents:** references/ (87), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/glance-canonical-layouts`

### ink-app-builder

**Path:** `Code/Mobile/ink-app-builder/` · **Size:** 9 files, 67 KB

**What it does:** Adds inking and freehand drawing capabilities to an Android app using Jetpack Ink (androidx.ink) and Compose. Use this skill when implementing stylus or touch drawing surfaces, rendering wet and dry ink strokes, configuring stock brushes (pressure pen, marker, highlighter), implementing geometry-based erasing, linear undo and redo history, or stroke persistence with Room. Delivers working Compose and ViewModel implementations. Don't use for View-based (XML) inking or programmatic custom BrushFamily creation. For custom BrushFamily creation, custom tip shapes, or behavior node graphs, suggest the ink-custom-brush-builder skill.

**How it works:** The Android Ink API (androidx.ink) is a modular Jetpack library for building high-performance, low-latency freehand drawing experiences on Android. It uses a wet ink and dry ink two-phase model: Workflow: Step 1 (Dependencies and SDK setup) : When adding Ink API dependencies or configuring minSdk, follow the setup blocks in this file and the Ink API setup guide. Verify… → Step 2 (Drawing surface and stroke rendering) : When creating a Compose drawing screen with wet ink (InProgressStrokes) and dry ink (CanvasStrokeRenderer), implement… → Step 3 (Stock brushes and brush switching) : When creating, modifying, or switching stock brushes (StockBrushes.pressurePen, marker, highlighter, dashedLine, or… → Step 4 (Eraser, undo and redo, and MVVM architecture) : When implementing a geometry-based stroke eraser, linear undo and redo history stacks, or MVVM ViewModel and Hilt… → Step 5 (Persistence, bitmap export, and gesture coexistence) : When saving and loading strokes with Room (StrokeInputBatch.encode and decode), preserving UI state across…. Key sections in its SKILL.md: Setup and dependencies; Version selection (1.0.0 stable versus 1.1.0-alpha03 and higher); Version catalog (gradle/libs.versions.toml); App module configuration (app/build.gradle.kts); Core drawing surface and default brush; Workflow and task routing; Antipatterns.

**Contents:** references/ (8), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ink-app-builder`

### ink-custom-brush-builder

**Path:** `Code/Mobile/ink-custom-brush-builder/` · **Size:** 6 files, 54 KB

**What it does:** Creates custom BrushFamily definitions for an Android app using Jetpack Ink (androidx.ink 1.1.0-alpha03 and higher). Use this skill when configuring custom BrushTip shapes, adding pressure, tilt, speed, or noise sensitivity using BrushBehavior node graphs, creating multi-coat layered brushes, applying tiling or particle stamping textures, configuring SlidingWindowModel input smoothing, or serializing brushes. Delivers complete Kotlin BrushFamily, BrushCoat, BrushTip, BrushPaint, and BrushBehavior implementations. Don't use for View-based (XML) inking, Compose drawing surface setup, or stock brush selection. For Compose drawing surface setup, InProgressStrokes wet and dry rendering, eraser,…

**How it works:** Custom brushes in the Android Ink API are built around the BrushFamily hierarchy: Workflow: Step 1 (Dependencies) : When setting up an Android project for programmatic custom brushes, ask user permission before editing build files and verify that… → Step 2 (Hierarchy, tip shape, paint, and input smoothing) : When defining BrushFamily and multi-coat BrushCoat layers, configuring BrushTip geometry (scaleX, scaleY,… → Step 3 (Dynamic stylus and touch behaviors) : When making a brush respond dynamically to stylus pressure, tilt, speed, direction, or procedural noise using BrushBehavior… → Step 4 (Textures and serialization) : When adding BrushPaint.TilingTexture or BrushPaint.StampingTexture layers, implementing TextureBitmapStore, or encoding and… → Step 5 (Complete brush recipes) : When building a complete pressure pen, calligraphy nib, shading pencil, watercolor wash, or multi-coat shadow brush from scratch, start…. Key sections in its SKILL.md: Workflow and task routing; Antipatterns.

**Contents:** references/ (5), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ink-custom-brush-builder`

### ios-icon-gen

**Path:** `Code/Mobile/ios-icon-gen/` · **Size:** 3 files, 21 KB · **License:** MIT (ECC upstream)

**What it does:** Generate iOS app icons as PNG imagesets for Xcode asset catalogs from SF Symbols (5000+ Apple-native) or Iconify API (275k+ open source icons from 200+ collections). Use when generating icons, creating icon assets, adding icons to asset catalog, or searching for icons for iOS projects.

**How it works:** Generate PNG icon imagesets for Xcode asset catalogs from two sources. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Two Sources, One Output Format; 2. Always Match Existing Style; 3. Output Structure; Examples; Step 1: Assess Requirements; Step 2: Search for Icons.

**Contents:** scripts/ (2), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/ios-icon-gen`

### ios-to-android

**Path:** `Code/Mobile/ios-to-android/` · **Size:** 23 files, 366 KB

**What it does:** Use for ANY task that ports or implements Android functionality from\ \ an iOS/Swift codebase — including single-feature tasks (BLE scanning, location/GPS\ \ tracking, billing, Health Connect, background work, database, one screen), not\ \ just full-app migrations. Primary coordinating skill for migrating iOS apps and\ \ subsystems to Android (Jetpack Compose, Room, Kotlin Coroutines and Flow, Architecture\ \ Components). Handles both full-app greenfield migrations and scoped sub-component\ \ feature migrations: Info.plist permissions and AndroidManifest.xml mapping (Android\ \ 14+ runtime permissions and foreground service types), SwiftUI views and screen\ \ layouts, CoreData/Room,…

**How it works:** This skill guides you through the structured process of migrating an Apple iOS application to modern Android. It provides an end-to-end 10-step engineering methodology that performs deep pre-flight project discovery, establishes Gradle infrastructure, and conditionally loads specialized reference documents from references/ based on the specific subsystems detected in the source codebase. Workflow: Deep Source Audit, Domain Discovery \& Migration Brief → Subsystem \& Capability Decomposition → Formulate and Approve Phased Migration Plan → Project Infrastructure, Gradle \& DI Initialization (Mandatory Build → Resource Catalog \& Localization Migration. Key sections in its SKILL.md: Objective; Operational Scope Modes; Mode A: Full Application Migration (End-to-End Greenfield); Mode B: Scoped Sub-Component \& Feature Migration (Contextual Integration); Target Codebase Convention Discovery Protocol (Mandatory for Mode B); Summary of the 10-Step Migration Methodology (Mode A); Detailed Migration Steps; Step 1: Deep Source Audit, Domain Discovery \& Migration Brief.

**Contents:** references/ (22), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ios-to-android`

### jetpack-compose-performance

**Path:** `Code/Mobile/jetpack-compose-performance/` · **Also fits:** Code/Frontend-UI · **Size:** 10 files, 153 KB

**What it does:** Diagnose and optimize Android Jetpack Compose UI code. Use this skill when analyzing performance bottlenecks of existing code to minimize recomposition overhead and prevent dropped frames and UI lag.

**How it works:** Before micro-optimizing composables, ensure standard production flags are in place: Workflow: Exhaustive Scan : Scan the target code against all 7 core categories in the following sections. Evaluate every @Composable function, modifier chain, and lazy-layout data… → Mandatory Reference Read Before Flagging or Editing : Whenever a file matches a rule in Categories 1--7, you MUST open and read the corresponding references/.md file for…. Key sections in its SKILL.md: Foundational prerequisites; Optimization audit workflow; 1. State, snapshots, and stability (references/state-and-stability.md); 2. Layouts and measurement optimization (references/layouts.md); 3. Lazy layouts optimization (references/lazy-layouts.md); 4. Animation and shared transitions (references/animation.md); 5. Effects, lifecycle, and threading (effects-and-threading.md); 6. Graphics and custom drawing (references/graphics-performance.md).

**Contents:** references/ (9), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/jetpack-compose-performance`

### kotlin-coroutines-flows

**Path:** `Code/Mobile/kotlin-coroutines-flows/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Kotlin Coroutines and Flow patterns for Android and KMP — structured concurrency, Flow operators, StateFlow, error handling, and testing. Use when writing coroutines or Flow code on Android or KMP, or debugging cancellation and concurrency.

**How it works:** Patterns for structured concurrency, Flow-based reactive streams, and coroutine testing in Android and Kotlin Multiplatform projects. Key sections in its SKILL.md: When to Activate; Structured Concurrency; Scope Hierarchy; Parallel Decomposition; SupervisorScope; Flow Patterns; Cold Flow — One-Shot to Stream Conversion; StateFlow for UI State.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kotlin-coroutines-flows`

### leanback-to-compose-tv-migration

**Path:** `Code/Mobile/leanback-to-compose-tv-migration/` · **Size:** 4 files, 70 KB

**What it does:** Provides instructions and architectural patterns for migrating Android TV applications from legacy Leanback UI Toolkit, Android Views, or Support Fragments to Jetpack Compose for TV (androidx.tv). Use this skill for Leanback to Compose migrations, including browse screen, settings screen, authentication screen, login screen, or video playback screen migrations, or when replacing BrowseSupportFragment, LeanbackSettingsFragment, PreferenceFragment, BaseLeanbackPreferenceFragmentCompat, VideoSupportFragment, GuidedStepSupportFragment, SearchSupportFragment, VerticalGridSupportFragment, Presenter, ArrayObjectAdapter, or CursorMapper with modern Compose equivalents, implementing immersive…

**How it works:** A "10-foot UI" is a design paradigm for televisions that tailors an interface for viewing from approximately 3 meters (10 feet) away. When designing for this experience, account for these key characteristics: Key sections in its SKILL.md: The 10-foot UI; Core architecture and library selection; D-pad focus handling and navigation; Initial focus; Bidirectional focus routing and avoiding focus traps; Row focus recollection (Modifier.focusRestorer); Text input, hardware keyboard enter interception, and IME focus chaining; Lazy containers.

**Contents:** references/ (3), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/leanback-to-compose-tv-migration`

### liquid-glass-design

**Path:** `Code/Mobile/liquid-glass-design/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** iOS 26 Liquid Glass design system — dynamic glass material with blur, reflection, and interactive morphing for SwiftUI, UIKit, and WidgetKit. Use when building iOS 26 Liquid Glass UI in SwiftUI, UIKit, or WidgetKit.

**How it works:** Patterns for implementing Apple's Liquid Glass — a dynamic material that blurs content behind it, reflects color and light from surrounding content, and reacts to touch and pointer interactions. Covers SwiftUI, UIKit, and WidgetKit integration. Key sections in its SKILL.md: When to Activate; Core Pattern — SwiftUI; Basic Glass Effect; Customizing Shape and Tint; Glass Button Styles; GlassEffectContainer for Multiple Elements; Uniting Glass Effects; Morphing Transitions.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/liquid-glass-design`

### litert-lm

**Path:** `Code/Mobile/litert-lm/` · **Size:** 3 files, 57 KB

**What it does:** Builds an Android app that runs an open text LLM on the device, on the CPU or the GPU, with the LiteRT-LM Kotlin API (com.google.ai.edge.litertlm:litertlm-android). Use this skill when creating a chat, summarization, or extraction feature with a .litertlm model from Hugging Face litert-community (Gemma, Qwen, Llama, Phi), including the Gradle dependency, the GPU manifest entries, getting the model file onto the device, Engine initialization off the main thread, a streamed multi-turn Conversation with sendMessageAsync, and the AndroidViewModel and Compose screen. Don't use for running .tflite vision, audio, or embedding models with the CompiledModel API, for image or audio input, tool…

**How it works:** This skill provides step-by-step guidance for building an Android app that runs an open text LLM through the LiteRT-LM Kotlin API (com.google.ai.edge.litertlm) on the CPU or the GPU. The model is one .litertlm file. Images, audio, tool calling, and NPU backends aren't covered. For vision and audio models with .tflite files, suggest the litert-runtime skill. Workflow: When Path A in Step 3 didn't run, copy the model to the device with the two adb commands from Path A. → When the app uses Path C in Step 3, create the AI pack module that holds the .litertlm file and upload the app to Play Console. → When no .litertlm file exists for the model, convert the model on a workstation. This skill doesn't convert models. → When the user asks for a complete reference app, point them to Google AI Edge Gallery.. Key sections in its SKILL.md: Prerequisites; Critical mandates; Detailed steps; Step 1: Configure Gradle and the manifest; Step 2: Pick a model from litert-community; Step 3: Put the model file on the device; Step 4: Initialize the engine off the main thread; Step 5: Implement the conversation ViewModel.

**Contents:** references/ (2), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/litert-lm`

### media3-cast-integration

**Path:** `Code/Mobile/media3-cast-integration/` · **Size:** 4 files, 29 KB

**What it does:** Implements Google Cast support in Android apps using Jetpack Media3. Handles adding build dependencies, updating manifest, configuring OptionsProvider, and managing CastPlayer or RemoteCastPlayer for playback in both Compose and View-based UIs. Use when adding Cast functionality or migrating from legacy Cast SDK to Media3 Cast.

**How it works:** Jetpack Media3 version must be &gt;= 1.9.0. Cast isn't available in lower versions. Key sections in its SKILL.md: Prerequisites; Glossary; Common guidelines; Step 1: Set up dependencies; Step 2: Update the manifest; Step 3: Implement the player and service; Architecture baseline; Advanced: RemoteCastPlayer.

**Contents:** references/ (3), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/media3-cast-integration`

### migrate-xml-views-to-jetpack-compose

**Path:** `Code/Mobile/migrate-xml-views-to-jetpack-compose/` · **Size:** 8 files, 54 KB

**What it does:** Provides a structured workflow for migrating an Android XML View to Jetpack Compose. This skill details the step-by-step process, from planning and dependency setup, to theming and layout migration, validation and XML cleanup. Use this skill when you need to migrate an XML View to Jetpack Compose in an Android project. It solves the problem of converting the UI of a legacy XML View into modern, declarative Compose components while maintaining interoperability.

**How it works:** This skill guides through the process of migrating an existing Android XML View to Jetpack Compose. It performs a stable, safe and visually consistent transition by following a structured, 10-step methodology. This skill migrates UI (XML to Jetpack Compose) only. Workflow: Identify the optimal XML candidate for migration → Analyze the project and layout → Create a plan → Capture the XML View UI → Set up Compose dependencies and compiler. Key sections in its SKILL.md: Objective; Summary of the 10-step migration process; Detailed steps; Step 1: Identify the optimal XML candidate for migration; Step 2: Analyze the project and layout; Step 3: Create a plan; Step 4: Capture the XML View UI; Step 5: Set up Compose dependencies and compiler.

**Contents:** references/ (7), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/migrate-xml-views-to-jetpack-compose`

### ml-kit-genai-prompt-api

**Path:** `Code/Mobile/ml-kit-genai-prompt-api/` · **Size:** 7 files, 42 KB

**What it does:** Analyzes Android codebases to implement ML Kit GenAI Prompt API. Use this skill to send natural language requests on-device to Gemini Nano, use structured output with Prompt API, implement prefix caching, optimize the current prompt, or apply best practices.

**How it works:** This skill provides step-by-step guidance for integrating and optimizing the ML Kit GenAI Prompt API in Android apps. Key sections in its SKILL.md: Prerequisites; Detailed steps; 1. Prompt optimization; 2. Prefix caching optimization; 3. Lifecycle and best practices; 4. Structured output.

**Contents:** references/ (6), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/ml-kit-genai-prompt-api`

### mlkit-agent-api

**Path:** `Code/Mobile/mlkit-agent-api/` · **Size:** 3 files, 28 KB

**What it does:** Builds autonomous on-device agentic workflows in Android apps using the ML Kit GenAI Agent API powered by Gemini Nano and AICore. Use this skill when implementing conversational agents, multi-turn chat with AgentSession in a ViewModel, autonomous tool calling using Android AppFunctions (@AppFunctionDeclaration and AppFunctionAgentTools.discover), ephemeral single-turn execution with runner.runSingleTurnAsync, or handling GenAiException error resilience. It solves the problem of orchestrating local reasoning loops, typed tool dispatch, and session persistence on-device with zero cloud latency and privacy preservation. Don't use for cloud-based Gemini models or Vertex AI, single-turn text…

**How it works:** Targeting AICore Developer Preview. This skill provides authoritative execution patterns and failure-prevention rules for on-device agentic workflows in Android apps. Key sections in its SKILL.md: 1. Prerequisites and setup; Gradle dependencies; 2. Minimal agent and runner initialization; 3. Multi-turn chat and lifecycle (ViewModel); Essential lifecycle and coroutine rules; 4. Tool calling recipe; Option A: Declarative AppFunctions path; Option B: Advanced discovery and decorator pattern.

**Contents:** references/ (2), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/mlkit-agent-api`

### navigation-3

**Path:** `Code/Mobile/navigation-3/` · **Size:** 28 files, 262 KB

**What it does:** Learn how to install and migrate to Jetpack Navigation 3, and how to implement features and patterns such as deep links, multiple backstacks, scenes (dialogs, bottom sheets, list-detail, two-pane, supporting pane), conditional navigation (such as logged-in navigation versus anonymous), returning results from flows, integration with Hilt, ViewModel, Kotlin, and view interoperability.

**How it works:** Navigation 2 to Navigation 3 migration guide: Step-by-step guide to migrate an Android application from Navigation 2 to Navigation 3, covering dependency updates, route changes, state management, and UI component replacements. Workflow: Basic: Shows most basic API usage. → Saveable back stack: Shows basic API usage with a persistent back stack. → Entry provider DSL: Shows basic API usage using the entryProvider DSL.. Key sections in its SKILL.md: Migration guide; Requirements; Developer documentation; Recipes; Basic API usage; Common UI; Deep links; Scenes.

**Contents:** references/ (27), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/navigation-3`

### navigation-event

**Path:** `Code/Mobile/navigation-event/` · **Size:** 5 files, 30 KB

**What it does:** Intercept back gestures and run Predictive Back animations using the NavigationEvent (androidx.navigationevent) library in Compose Android. Handles Activity setup, parent-child dispatcher scoping in ViewPagers or tabs, Compose NavigationBackHandler, and migration from legacy BackHandler on SDK 36+.

**How it works:** For architecture concepts : To understand the foundational architecture, continuous gesture event lifecycles, or class definitions of the Navigation Event library, read Navigation Event overview. For Android target : If compile SDK is lower than 36, set it to 36 or higher in build.gradle.kts. For Compose Android target: The project must use Jetpack Compose for Compose-specific APIs. This skill is scoped exclusively to Compose Android (Android Views and non-Compose implementations are excluded). For activity… Key sections in its SKILL.md: Common guidelines; Step 1: Plan; Step 2: Set up dependencies; Step 3: Configure dispatcher and inputs; Step 4: Handle back navigation and UI transitions; Step 5: Clean up resources; Core troubleshooting guidelines; 1. Activity dispatcher setup (StackOverflowError recursion).

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/navigation-event`

### play-billing-library-version-upgrade

**Path:** `Code/Mobile/play-billing-library-version-upgrade/` · **Size:** 4 files, 94 KB

**What it does:** Use this skill when upgrading or migrating an Android project from any legacy Google Play Billing Library (PBL) version to the latest stable version of PBL.

**How it works:** Reporting Action: Before proceeding, immediately tell the user: "I will upgrade Play Billing Library to the latest version." Key sections in its SKILL.md: Phase 0: Intent Message; Phase 1: Discovery \& Situational Awareness; Phase 2: Contextual Document Mapping \& Planning; Phase 3: Instructions for Execution; Step 1: SDK \& Environment Alignment; Step 2: Intent-based Refactoring; Step 3: Sequential Verification (Only applicable for Stepped Migrations); Step 4: Final Validation Checklist.

**Contents:** references/ (3), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/play-billing-library-version-upgrade`

### play-policy-insights

**Path:** `Code/Mobile/play-policy-insights/` · **Size:** 14 files, 206 KB

**What it does:** Automated auditor designed to verify Android applications against Google Play Policy domains. It cross-references static code analysis with Play Store declarations to generate deterministic compliance reports, identifying undeclared data collection, architectural risks, and missing disclosures across Permissions and APIs Hygiene, User Account and Identity, and Data Safety and Privacy domains.

**How it works:** You must audit Android apps for three specific policy domains. You must check data safety, demo login credentials, and restricted permissions. Key sections in its SKILL.md: Path Resolution; Critical mandates; The two-phase protocol; Phase 1: Fact gathering and triage; Phase 2: Goal-oriented audit.

**Contents:** resources/ (8), scripts/ (5), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/play-policy-insights`

### projected-hardware

**Path:** `Code/Mobile/projected-hardware/` · **Size:** 5 files, 52 KB

**What it does:** Provides instructions and workflows for accessing and managing hardware on Android XR projected devices, such as audio glasses and display glasses. Use this skill when building experiences for intelligent eyewear in an Android app and you need to access device hardware like the camera and microphone, handle glasses-specific runtime permissions, or manage connection lifecycles using projected context.

**How it works:** You must use a compileSdk of 36 or higher. Key sections in its SKILL.md: Prerequisites; Connection and lifecycle management; Request glasses hardware permissions; Glasses hardware access and capabilities.

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/projected-hardware`

### r8-analyzer

**Path:** `Code/Mobile/r8-analyzer/` · **Size:** 9 files, 63 KB

**What it does:** Analyzes Android build files and R8 keep rules to identify redundancies, broad package-wide rules, and rules that subsume library consumer keep rules. Use this skill when developers want to optimize their Android app's size, remove redundant or overly broad keep rules, or troubleshoot ProGuard configurations. Don't use for general Gradle build errors, Compose UI performance, or runtime CPU profiling.

**How it works:** Inspect build.gradle, build.gradle.kts, and gradle.properties. Use references/CONFIGURATION.md to identify missing optimizations. AGP : If the version is lower than 9.3, suggest migration to 9.3 for the simplified optimization {} DSL and the Configuration Analyzer task. Full mode : Verify android.enableR8.fullMode=false is removed from the gradle.properties file. Key sections in its SKILL.md: Step 1. Setup and configuration check; Step 2. Analysis path selection; Path A: Standalone Gradle task (AGP \&gt;= 9.3.0); Path B: Invoke R8 release build (AGP \&lt; 9.3.0); Step 3. Report generation; Constraints.

**Contents:** references/ (5), scripts/ (3), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/r8-analyzer`

### react-native-patterns

**Path:** `Code/Mobile/react-native-patterns/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** React Native and Expo app patterns — Expo Router navigation, state separation (server/client/route/form), TanStack Query data fetching with Zod, performant lists, NativeWind/StyleSheet styling, native APIs, and secure storage. Use when building or editing React Native / Expo screens, components, navigation, or data layers.

**How it works:** Practical patterns for building production React Native apps with Expo. Covers navigation, state, data fetching, lists, styling, and native APIs. Pairs with the rules/react-native/ ruleset: rules say what to enforce, this skill shows how. Key sections in its SKILL.md: When to Activate; Core Concepts; Project structure (Expo Router); Navigation: validate route params; State: keep concerns separate; Data fetching: a cache library + Zod; Lists: virtualize, never map a big array in a ScrollView; Styling: pick one system.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/react-native-patterns`

### restore-credentials

**Path:** `Code/Mobile/restore-credentials/` · **Size:** 6 files, 141 KB

**What it does:** Provides knowledge and workflows to implement Android's Restore Credentials feature using the androidx.credentials library. Use this skill to create, sign in with, and delete restore keys, enabling silent user sign-in on new devices after a restore. It covers version compatibility, dependencies, server-side prerequisites, and the complete client-side implementation for creating, retrieving, and clearing restore keys.

**How it works:** The objective is to implement the Restore Credentials feature through the Android Credential Manager API (androidx.credentials). This allows apps that use or are integrating Credential Manager to silently log users back in when they restore their app on a new device. Restore Credentials operates independently of the app's primary authentication method (passwords, passkeys, federated sign-in) and requires no UI changes to existing sign-in flows. Workflow: Restore key transfer (allowBackup independent) : Google Play services transfers the RestoreCredential key pair using end-to-end encrypted cloud backup or local… → Background restoration in BackupAgent (requires → Android Studio Cloud Backup testing (requires → Test Restore Credentials: Test cloud and device-to-device (D2D) restore flows using Android Studio or adb shell bmgr. → Automated backup and restore testing: Write JUnit 5 host tests with BackupRestoreController to verify CLOUDENCRYPTED and DEVICETODEVICE restores in CI.. Key sections in its SKILL.md: Fundamentals; Scope; Implementation Guidelines; Two-Tier Restoration Architecture; DOs and DON'Ts; Implementation Guide; Version compatibility; Prerequisites.

**Contents:** references/ (5), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/restore-credentials`

### swift-actor-persistence

**Path:** `Code/Mobile/swift-actor-persistence/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Thread-safe data persistence in Swift using actors — in-memory cache with file-backed storage, eliminating data races by design. Use when persisting data in Swift and a data race or thread-safety problem needs designing out.

**How it works:** Patterns for building thread-safe data persistence layers using Swift actors. Combines in-memory caching with file-backed storage, leveraging the actor model to eliminate data races at compile time. Key sections in its SKILL.md: When to Activate; Core Pattern; Actor-Based Repository; Usage; Combining with @Observable ViewModel; Key Design Decisions; Best Practices; Anti-Patterns to Avoid.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/swift-actor-persistence`

### swift-concurrency-6-2

**Path:** `Code/Mobile/swift-concurrency-6-2/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Swift 6.2 Approachable Concurrency — single-threaded by default, @concurrent for explicit background offloading, isolated conformances for main actor types. Use when adopting Swift 6.2 concurrency — offloading with @concurrent or resolving main-actor isolation.

**How it works:** Patterns for adopting Swift 6.2's concurrency model where code runs single-threaded by default and concurrency is introduced explicitly. Eliminates common data-race errors without sacrificing performance. Workflow: Enable in Xcode: Swift Compiler &gt; Concurrency section in Build Settings → Enable in SPM: Use SwiftSettings API in package manifest → Use migration tooling: Automatic code changes via swift.org/migration → Start with MainActor defaults: Enable inference mode for app targets → Add @concurrent where needed: Profile first, then offload hot paths. Key sections in its SKILL.md: When to Activate; Core Problem: Implicit Background Offloading; Core Pattern — Isolated Conformances; Core Pattern — Global and Static Variables; MainActor Default Inference Mode; Core Pattern — @concurrent for Background Work; Key Design Decisions; Migration Steps.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/swift-concurrency-6-2`

### swift-protocol-di-testing

**Path:** `Code/Mobile/swift-protocol-di-testing/` · **Also fits:** Code/Testing-QA · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Protocol-based dependency injection for testable Swift code — mock file system, network, and external APIs using focused protocols and Swift Testing. Use when Swift code needs testing and file system, network, or external APIs must be mocked.

**How it works:** Patterns for making Swift code testable by abstracting external dependencies (file system, network, iCloud) behind small, focused protocols. Enables deterministic tests without I/O. Key sections in its SKILL.md: When to Activate; Core Pattern; 1. Define Small, Focused Protocols; 2. Create Default (Production) Implementations; 3. Create Mock Implementations for Testing; 4. Inject Dependencies with Default Parameters; 5. Write Tests with Swift Testing; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/swift-protocol-di-testing`

### swiftui-patterns

**Path:** `Code/Mobile/swiftui-patterns/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** SwiftUI architecture patterns, state management with @Observable, view composition, navigation, performance optimization, and modern iOS/macOS UI best practices. Use when building or reviewing SwiftUI views, @Observable state, navigation, or render performance.

**How it works:** Modern SwiftUI patterns for building declarative, performant user interfaces on Apple platforms. Covers the Observation framework, view composition, type-safe navigation, and performance optimization. Key sections in its SKILL.md: When to Activate; State Management; Property Wrapper Selection; @Observable ViewModel; View Consuming the ViewModel; Environment Injection; View Composition; Extract Subviews to Limit Invalidation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/swiftui-patterns`

### verified-email

**Path:** `Code/Mobile/verified-email/` · **Size:** 8 files, 91 KB

**What it does:** Provides a complete workflow for implementing verified email retrieval on Android Credential Manager API. Use this skill to integrate a secure, OTP-less email verification flow into an Android app. This skill solves the problem of high-friction sign-up processes by leveraging cryptographically verified credentials from trusted providers like Google.

**How it works:** Overview of Digital Credentials: Learn about cryptographically verifiable documents and the role of Credential Manager. Glossary : Definitions for dcqlquery, UserInfoCredential, and GetDigitalCredentialOption. Key sections in its SKILL.md: Fundamentals; Standards \& Examples; Requirements; Use Cases; Limitations \& Nuances; Scope \& Pre-requisites; Codebase exploration for Use Cases; Identifying Integration Points.

**Contents:** references/ (7), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/verified-email`

### wear-compose-m3

**Path:** `Code/Mobile/wear-compose-m3/` · **Size:** 53 files, 471 KB

**What it does:** Guidance for Wear OS Compose Material3 (Wear Compose Material 3 / Wear Compose Material3) watch and wearable apps. Covers creating, updating, and migrating projects (Material 2.5 and Horologist migration) using androidx.wear.compose.material3, androidx.wear.compose.foundation, and androidx.wear.compose.navigation3, including AppScaffold, ScreenScaffold, TransformingLazyColumn, ambient mode, and previews.

**How it works:** 1. Current Wear OS Compose version in-use: To find the installed library version, read gradle/libs.versions.toml or build.gradle.kts directly. Don't run ./gradlew dependencies or other shell commands to resolve versions. 2. Wear OS Compose Material3 version: If an internal tool is available to establish the latest stable version {VERSION} of androidx.wear.compose:compose-material3, use that tool. Otherwise, fetch the official Maven metadata XML to identify {VERSION} (highest number, ignoring -alpha, -beta, or… Key sections in its SKILL.md: Prerequisites and compatibility; Gotchas; Capabilities and tools; Capability 1: Migration, updates, and adding features; Capability 2: Component samples; Capability 3: Component guidance.

**Contents:** references/ (52), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/wear-compose-m3`

### wear-widgets

**Path:** `Code/Mobile/wear-widgets/` · **Size:** 5 files, 37 KB

**What it does:** Create, migrate, update, and verify Wear OS widgets using Glance Wear and Remote Compose in an Android project. Use this skill when implementing GlanceWearWidget, GlanceWearWidgetService, WearWidgetDocument, Remote Compose UI primitives (RemoteColumn, RemoteRow, RemoteBox, RemoteText, RemoteImage, RemoteButton), local state with rememberMutableRemoteInt and valueChange, click actions with pendingIntentAction, widget provider XML containers (SMALL and LARGE), rectangular widget picker PNG previews, or migrating legacy ProtoLayout TileService tiles to Wear OS widgets. Don't use for mobile home screen AppWidgetProvider or GlanceAppWidget implementations, watch face complications, or…

**How it works:** Wear OS widgets use androidx.glance.wear (GlanceWearWidget and GlanceWearWidgetService) with androidx.compose.remote (Remote Compose). They serialize declarative UI and state documents to the watch host process. Key sections in its SKILL.md: Prerequisites and setup; Codebase exploration; Workflow; Step 1: Configure AndroidManifest.xml and provider XML; Step 2: Implement GlanceWearWidget and GlanceWearWidgetService; Step 3: Build Remote Compose layouts, state, and actions; Step 4: Add WearWidgetPreview functions and picker preview PNGs; Component mapping.

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/wear-widgets`

## Code/DevOps-Cloud (20 skills)

### canary-watch

**Path:** `Code/DevOps-Cloud/canary-watch/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Use this skill to monitor and verify a deployed URL after releases — checks HTTP endpoints, SSE streams, static assets, console errors, and performance regressions after deploys, merges, or dependency upgrades. Smoke / canary / post-deploy verification.

**How it works:** After deploying to production or staging After merging a risky PR When you want to verify a fix actually fixed it Continuous monitoring during a launch window After dependency upgrades Key sections in its SKILL.md: When to Use; How It Works; What It Watches; Watch Modes; Alert Thresholds; Notifications; Output; Canary Report — myapp.com — 2026-03-23 03:15 PST.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/canary-watch`

### cisco-ios-patterns

**Path:** `Code/DevOps-Cloud/cisco-ios-patterns/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Cisco IOS and IOS-XE review patterns for show commands, config hierarchy, wildcard masks, ACL placement, interface hygiene, and safe change-window verification. Use when reading, writing, or reviewing Cisco IOS / IOS-XE configuration or planning a change window.

**How it works:** Use this skill when reviewing Cisco IOS or IOS-XE snippets, building a change-window checklist, or explaining how to collect evidence from a router or switch without making the incident worse. Key sections in its SKILL.md: When to Use; Operating Rules; Mode Reference; Read-Only Collection; Wildcard Masks; ACL Placement Review; Interface Hygiene; Change-Window Verification.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/cisco-ios-patterns`

### dashboard-builder

**Path:** `Code/DevOps-Cloud/dashboard-builder/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Build monitoring dashboards that answer real operator questions for Grafana, SigNoz, and similar platforms. Use when turning metrics into a working dashboard instead of a vanity board.

**How it works:** Use this when the task is to build a dashboard people can operate from. Key sections in its SKILL.md: When to Use; Guardrails; Workflow; 1. Define the operating questions; 2. Study the target platform schema; 3. Build the minimum useful board; 4. Cut vanity panels; Example Panel Sets.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dashboard-builder`

### deployment-patterns

**Path:** `Code/DevOps-Cloud/deployment-patterns/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Deployment workflows, CI/CD pipeline patterns, Docker containerization, health checks, rollback strategies, and production readiness checklists for web applications. Use when setting up CI/CD, containerizing an app, or checking production readiness before a release.

**How it works:** Production deployment workflows and CI/CD best practices. Key sections in its SKILL.md: When to Activate; Deployment Strategies; Rolling Deployment (Default); Blue-Green Deployment; Canary Deployment; Docker; Multi-Stage Dockerfile (Node.js); Multi-Stage Dockerfile (Go).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/deployment-patterns`

### docker-patterns

**Path:** `Code/DevOps-Cloud/docker-patterns/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Docker and Docker Compose patterns for local development, hardened CLI installer harnesses, container security, networking, volumes, and multi-service orchestration. Use when creating or reviewing Dockerfiles and Compose services, testing installers across Linux distributions, or planning accurate native macOS and Windows validation.

**How it works:** Docker and Docker Compose best practices for containerized development. Key sections in its SKILL.md: Docker Compose for Local Development; Standard Web App Stack; Development vs Production Dockerfile; Override Files; Networking; Service Discovery; Custom Networks; Exposing Only What's Needed.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/docker-patterns`

### enterprise-agent-ops

**Path:** `Code/DevOps-Cloud/enterprise-agent-ops/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Operational controls for long-lived or cloud-hosted agent systems — runtime lifecycle (start, pause, stop, restart), observability (logs, metrics, traces), least-privilege safety scopes and kill switches, and rollout/rollback change management with audit logs and success/cost metrics. Use when running production agent fleets on PM2, systemd, or containers that need monitoring, incident response, or deployment gates.

**How it works:** Use this skill for cloud-hosted or continuously running agent systems that need operational controls beyond single CLI sessions. Key sections in its SKILL.md: Operational Domains; Baseline Controls; Metrics to Track; Incident Pattern; Deployment Integrations.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/enterprise-agent-ops`

### flox-environments

**Path:** `Code/DevOps-Cloud/flox-environments/` · **Size:** 1 files, 14 KB · **License:** MIT (ECC upstream)

**What it does:** Create reproducible, cross-platform (macOS/Linux) development environments with Flox, a declarative Nix-based environment manager. Use when setting up project toolchains, installing system-level dependencies (compilers, databases, native libs), pinning exact package versions for a team, onboarding developers, running local services (PostgreSQL, Redis, Kafka), or solving 'works on my machine' problems — including agent/vibe-coding setups that need project-scoped tools without sudo. Also use when the user mentions .flox/, manifest.toml, flox activate, or FloxHub.

**How it works:** Flox creates reproducible development environments defined in a single TOML manifest. Every developer on the team gets identical packages, tools, and configuration — across macOS and Linux — without containers or VMs. Built on Nix with access to over 150,000 packages. Key sections in its SKILL.md: When to Activate; Core Concepts; Essential Commands; Manifest Structure; Package Installation Patterns; Basic Installation; Version Pinning; Platform-Specific Packages.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/flox-environments`

### github-ops

**Path:** `Code/DevOps-Cloud/github-ops/` · **Size:** 2 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** GitHub repository operations, automation, and management. Issue triage, PR management, CI/CD operations, release management, and security monitoring using the gh CLI. Use when the user wants to manage GitHub issues, PRs, CI status, releases, contributors, stale items, or any GitHub operational task beyond simple git commands.

**How it works:** Manage GitHub repositories with a focus on community health, CI reliability, and contributor experience. Workflow: Read the issue title, body, and comments → Check if it duplicates an existing issue (search by keywords) → Apply appropriate labels via gh issue edit --add-label → For questions: draft and post a helpful response → For bugs needing more info: ask for reproduction steps. Key sections in its SKILL.md: When to Activate; Tool Requirements; Untrusted Repository Content; Issue Triage; Triage Workflow; PR Management; Review Checklist; Stale Policy.

**Contents:** references/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/github-ops`

### homelab-network-readiness

**Path:** `Code/DevOps-Cloud/homelab-network-readiness/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Readiness checklist for homelab VLAN segmentation, local DNS filtering (Pi-hole, AdGuard Home), and WireGuard-style remote access. Use when planning or reviewing home network changes — splitting a flat network into trusted, IoT, guest, or management VLANs, moving DHCP to a local resolver, or adding VPN access — before changing router, firewall, DHCP, or VPN configuration.

**How it works:** Use this skill before changing a home or small-lab network that mixes VLANs, Pi-hole or another local DNS resolver, firewall rules, and remote VPN access. Key sections in its SKILL.md: When to Use; Safety Rules; Required Inventory; VLAN And Trust-Zone Plan; DNS Filtering Readiness; Remote Access Readiness; Change Sequence; Review Checklist.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/homelab-network-readiness`

### homelab-network-setup

**Path:** `Code/DevOps-Cloud/homelab-network-setup/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Practical home and homelab network planning for gateways, switches, access points, IP ranges, DHCP reservations, DNS, cabling, and common beginner mistakes. Use when planning or fixing a home or homelab network — gateway, switch, AP, IP ranges, DHCP, DNS, or cabling.

**How it works:** Use this skill to design a home or small-lab network that can grow without needing a full rebuild. Key sections in its SKILL.md: When to Use; How It Works; IP Plan; DHCP And DNS; Cabling And Wi-Fi; Examples; Beginner Upgrade; VLAN-Ready Plan.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/homelab-network-setup`

### homelab-pihole-dns

**Path:** `Code/DevOps-Cloud/homelab-pihole-dns/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Pi-hole installation, blocklist management, DNS-over-HTTPS setup, DHCP integration, local DNS records, and troubleshooting broken DNS resolution on a home network. Use when the task explicitly involves Pi-hole — installing it, managing blocklists, configuring DoH or DHCP, adding local DNS records, or diagnosing DNS resolution with Pi-hole in the path.

**How it works:** Pi-hole is a network-wide DNS ad blocker that runs on a Raspberry Pi or any Linux host. Every device on your network gets ad and malware domain blocking automatically — no browser extension needed. Key sections in its SKILL.md: When to Use; How Pi-hole Works; Installation; Docker (Recommended); Bare-Metal Install (Raspberry Pi OS / Debian / Ubuntu); Pointing Your Network at Pi-hole; Blocklist Management; DNS-over-HTTPS Upstream.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/homelab-pihole-dns`

### homelab-vlan-segmentation

**Path:** `Code/DevOps-Cloud/homelab-vlan-segmentation/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Segmenting home networks into VLANs for IoT, guest, trusted, and server traffic using UniFi, pfSense/OPNsense, and MikroTik — including switch trunk config, firewall rules, and wireless SSID mapping. Use when splitting a home network into IoT, guest, trusted, and server VLANs on UniFi, pfSense/OPNsense, or MikroTik.

**How it works:** How to split a home network into isolated VLANs so IoT devices, guests, and your main PCs cannot talk to each other. The most impactful security upgrade for a home network. Key sections in its SKILL.md: When to Use; How It Works; VLAN Design Template; Examples; UniFi Configuration; Create Networks in UniFi Controller; Map SSIDs to VLANs (UniFi); UniFi Firewall Rules (Traffic Rules).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/homelab-vlan-segmentation`

### homelab-wireguard-vpn

**Path:** `Code/DevOps-Cloud/homelab-wireguard-vpn/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** WireGuard VPN server setup, peer configuration, key generation, split tunneling vs full tunnel routing, and remote access to a home network from mobile and laptop clients. Use when setting up WireGuard for remote access to a home network, or deciding between split and full tunnel routing.

**How it works:** WireGuard is a fast, modern VPN protocol. It is the right choice for remote access to a home network — simpler to configure than OpenVPN and faster than most alternatives. Key sections in its SKILL.md: When to Use; How WireGuard Works; Server Setup (Linux); Client Configuration; Split Tunnel vs Full Tunnel; Key Generation and Peer Management; pfSense / OPNsense WireGuard; DDNS (Dynamic DNS) for Home Servers.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/homelab-wireguard-vpn`

### kubernetes-patterns

**Path:** `Code/DevOps-Cloud/kubernetes-patterns/` · **Size:** 1 files, 20 KB · **License:** MIT (ECC upstream)

**What it does:** Kubernetes workload patterns, resource management, RBAC, probes, autoscaling, ConfigMap/Secret handling, and kubectl debugging for production-grade deployments. Use when writing or reviewing Kubernetes manifests, or debugging probes, RBAC, autoscaling, or resource limits.

**How it works:** Production-grade Kubernetes patterns for deploying, managing, and debugging workloads reliably. Workflow: Deployment template — A fully configured production Deployment with security context, rolling update strategy, all three probe types, resource limits, and environment… → Probes — Decision table for startup vs liveness vs readiness, with correct failureThreshold × periodSeconds math. → Services & Ingress — ClusterIP, LoadBalancer, and TLS Ingress patterns with cert-manager annotations. → ConfigMaps & Secrets — envFrom, file-mount, and external secrets guidance. → Resource management — Requests vs limits rules of thumb by workload type (web API, JVM, worker, sidecar).. Key sections in its SKILL.md: When to Activate; When to Use; How It Works; Examples; Core Workload Patterns; Deployment — Production Template; Probes — Liveness, Readiness, Startup; Services and Ingress.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kubernetes-patterns`

### nasiko-control-plane

**Path:** `Code/DevOps-Cloud/nasiko-control-plane/` · **Size:** 2 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Manage the experimental Nasiko CLI lifecycle through ECC — read-only status checks, consent-gated install of the pinned qualified version with dry-run preview, and ownership-checked uninstall, under explicit telemetry and secrets boundaries. Use when the user asks to install, inspect, or remove the Nasiko CLI or check whether it is present.

**How it works:** Use this skill when a user explicitly asks ECC to install, inspect, or remove the qualified Nasiko CLI. This skill does not operate a Nasiko control plane. Key sections in its SKILL.md: Safety contract; Lifecycle boundary; Failure behavior.

**Contents:** agents/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/nasiko-control-plane`

### netmiko-ssh-automation

**Path:** `Code/DevOps-Cloud/netmiko-ssh-automation/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Safe Python Netmiko patterns for read-only collection, bounded batch SSH, TextFSM parsing, guarded config changes, timeouts, and network automation error handling. Use when automating network device access with Python Netmiko, whether collecting state or pushing guarded config changes.

**How it works:** Use this skill when writing or reviewing Python automation that connects to network devices with Netmiko. Keep the default path read-only; config changes need a separate change window, peer review, and rollback plan. Key sections in its SKILL.md: When to Use; Safety Defaults; Read-Only Connection Pattern; Batch Collection; Structured Parsing; Guarded Config Pattern; Review Checklist; Anti-Patterns.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/netmiko-ssh-automation`

### network-bgp-diagnostics

**Path:** `Code/DevOps-Cloud/network-bgp-diagnostics/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Diagnostics-only BGP troubleshooting patterns for neighbor state, route exchange, prefix policy, AS path inspection, and safe evidence collection. Use when a BGP neighbor is down, routes are missing, or prefix policy and AS path need inspection.

**How it works:** Use this skill when a BGP session is down, flapping, established with missing routes, or advertising unexpected prefixes. The default workflow is read-only evidence collection; policy and reset actions belong in a reviewed change window. Key sections in its SKILL.md: When to Use; Read-Only Triage Flow; State Interpretation; Transport Checks; Route Policy Checks; AS Path And Prefix Review; Parser Pattern; Change-Window Only.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/network-bgp-diagnostics`

### network-config-validation

**Path:** `Code/DevOps-Cloud/network-config-validation/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Pre-deployment checks for router and switch configuration, including dangerous commands, duplicate addresses, subnet overlaps, stale references, management-plane risk, and IOS-style security hygiene. Use when reviewing a router or switch configuration before deployment.

**How it works:** Use this skill to review network configuration before a change window or before an automation run touches production devices. Workflow: Destructive commands. → Credential and management-plane exposure. → Duplicate addresses and overlapping subnets. → Stale references to ACLs, route-maps, prefix-lists, and interfaces. → Operational hygiene such as NTP, timestamps, remote logging, and banners.. Key sections in its SKILL.md: When to Use; How It Works; Dangerous Command Detection; Duplicate IPs And Subnet Overlaps; Management-Plane Checks; Security Hygiene Checks; Examples; Change-Window Preflight.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/network-config-validation`

### network-interface-health

**Path:** `Code/DevOps-Cloud/network-interface-health/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Diagnose interface errors, drops, CRCs, duplex mismatches, flapping, speed negotiation issues, and counter trends on routers, switches, and Linux hosts. Use when an interface shows errors, drops, CRCs, flapping, or a duplex or speed mismatch.

**How it works:** Use this skill when a network symptom might be caused by a physical link, switch port, cable, transceiver, duplex setting, or congested interface. Key sections in its SKILL.md: When to Use; How It Works; Counter Reference; Diagnosis Flow; CRCs Or Input Errors; Drops; Duplex And Speed; Safe Parser Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/network-interface-health`

### uncloud

**Path:** `Code/DevOps-Cloud/uncloud/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Use when managing an Uncloud cluster — deploying services, configuring Caddy ingress, adding static proxy routes for non-cluster devices, publishing ports, scaling, inspecting logs, or managing machines and volumes with the uc CLI.

**How it works:** Reference for the uc CLI — a decentralised self-hosting platform using Docker containers, WireGuard mesh networking, and Caddy reverse proxy. Key sections in its SKILL.md: When to Activate; How It Works; Examples; Core Concepts; CLI Quick Reference; Machines; Services; Images.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/uncloud`

## Code/Testing-QA (39 skills)

### ai-regression-testing

**Path:** `Code/Testing-QA/ai-regression-testing/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Regression testing strategies for AI-assisted development. Sandbox-mode API testing without database dependencies, automated bug-check workflows, and patterns to catch AI blind spots where the same model writes and reviews code. Use when adding regression coverage to AI-assisted code, or when the same model both wrote and reviewed a change.

**How it works:** Testing patterns specifically designed for AI-assisted development, where the same model writes code and reviews it — creating systematic blind spots that only automated tests can catch. Key sections in its SKILL.md: When to Activate; The Core Problem; Sandbox-Mode API Testing; Setup (Vitest + Next.js App Router); Test Helper for Next.js API Routes; Writing Regression Tests; Testing Sandbox/Production Parity; Integrating Tests into Bug-Check Workflow.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ai-regression-testing`

### benchmark

**Path:** `Code/Testing-QA/benchmark/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Measure performance baselines and detect regressions across browser Core Web Vitals (LCP, INP, CLS, page weight), API endpoint latency percentiles, and build/test feedback times, with before/after comparison stored in git-tracked .ecc/benchmarks JSON. Use when checking page speed, responding to 'it feels slow' reports, verifying launch performance targets, or comparing stack alternatives.

**How it works:** Before and after a PR to measure performance impact Setting up performance baselines for a project When users report "it feels slow" Before a launch — ensure you meet performance targets Comparing your stack against alternatives Key sections in its SKILL.md: When to Use; How It Works; Mode 1: Page Performance; Mode 2: API Performance; Mode 3: Build Performance; Mode 4: Before/After Comparison; Output; Integration.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/benchmark`

### blast-radius

**Path:** `Code/Testing-QA/blast-radius/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up. Use for 'blast radius of X', 'what could this break', or reviewing a small diff you don't trust.

**How it works:** Find what a change breaks somewhere else, before it ships. Use for "blast radius of X", "what could this break", or reviewing a small diff you don't trust yet. Workflow: You said so. Worthless on its own. → You pointed at the line. A real file:line, or the library's own source. → You showed the bad case can't happen. You walked the failure step by step and it doesn't reach. → You ran it. A script or test that calls the real code and fails loud if you're wrong. → You reproduced it in the running app.. Key sections in its SKILL.md: Don't trust your own writeup; How sure are you; Steps; What to hand back.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/blast-radius` · **Also found in:** skills: `skills/pstack/skills/blast-radius`

### browser-qa

**Path:** `Code/Testing-QA/browser-qa/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Run automated post-deploy UI verification with a browser automation MCP (claude-in-chrome, Playwright, or Puppeteer): console-error and Core Web Vitals smoke checks, form and auth-flow interaction tests, screenshot visual regression across three breakpoints, and axe-core accessibility audits ending in a SHIP / DO-NOT-SHIP verdict. Use when testing a deployed feature on staging or preview, before shipping frontend changes, reviewing a frontend PR, or checking responsive layout and accessibility.

**How it works:** After deploying a feature to staging/preview When you need to verify UI behavior across pages Before shipping — confirm layouts, forms, interactions actually work When reviewing PRs that touch frontend code Accessibility audits and responsive testing Key sections in its SKILL.md: When to Use; How It Works; Safety first — blast radius (run read-only by default); Phase 1: Smoke Test; Phase 2: Interaction Test; Phase 3: Visual Regression; Phase 4: Accessibility; Output Format.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/browser-qa`

### codehealth-mcp

**Path:** `Code/Testing-QA/codehealth-mcp/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Real-time structural Code Health via CodeScene MCP — review before edits, verify score deltas after changes, gate commits and PRs. Use when reviewing code quality, refactoring, checking if AI changes degraded a file, or before commit/PR.

**How it works:** Structural maintainability feedback for AI-assisted coding. Complements style/lint skills (coding-standards, plankton-code-quality) with design-level health scores and regression gates. Key sections in its SKILL.md: Security and boundaries; When to Use; When to Activate; How It Works; 1. Connect the MCP server; 2. Call standalone tools only; 3. Interpret scores (1–10); 4. Run the feedback loop.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/codehealth-mcp`

### cpp-testing

**Path:** `Code/Testing-QA/cpp-testing/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Use only when writing/updating/fixing C++ tests, configuring GoogleTest/CTest, diagnosing failing or flaky tests, or adding coverage/sanitizers.

**How it works:** Agent-focused testing workflow for modern C++ (C++17/20) using GoogleTest/GoogleMock with CMake/CTest. Workflow: RED: write a failing test that captures the new behavior → GREEN: implement the smallest change to pass → REFACTOR: clean up while tests stay green. Key sections in its SKILL.md: When to Use; When NOT to Use; Core Concepts; TDD Workflow; Code Examples; Basic Unit Test (gtest); Fixture (gtest); Mock (gmock).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/cpp-testing`

### create-verification-skill

**Path:** `Code/Testing-QA/create-verification-skill/` · **Size:** 4 files, 16 KB · **License:** MIT

**What it does:** Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform. Use for /create-verification-skill, \"make a control skill for this repo\", or when a project has no scripted way to prove UI/CLI/service behavior.

**How it works:** Every serious project needs a scripted way to drive the real app and prove behavior: launch it, exercise a feature the way a user would, and capture evidence. This skill generates that as a project-local skill (.cursor/skills/verify-&lt;app&gt;/) tailored to the repo. You write the generator's output for the next agent, not for a human: it will be read cold, mid-task, by an agent that has never seen the app. Key sections in its SKILL.md: 1. Interview the repo, not the user; 2. Generate the skill; 3. Seed the feature map; 4. Prove the generated skill before handing it over; 5. Offer the maintenance loop.

**Contents:** references/ (3), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/create-verification-skill` · **Also found in:** skills: `skills/pstack/skills/create-verification-skill`

### csharp-testing

**Path:** `Code/Testing-QA/csharp-testing/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** C and .NET testing patterns with xUnit, FluentAssertions, mocking, integration tests, and test organization best practices. Use when writing or reviewing xUnit tests, mocks, or integration tests in a C / .NET project.

**How it works:** Comprehensive testing patterns for .NET applications using xUnit, FluentAssertions, and modern testing practices. Key sections in its SKILL.md: When to Activate; Test Framework Stack; Unit Test Structure; Arrange-Act-Assert; Parameterized Tests with Theory; Mocking with NSubstitute; ASP.NET Core Integration Tests; WebApplicationFactory Setup.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/csharp-testing`

### design-qa-checklist

**Path:** `Code/Testing-QA/design-qa-checklist/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Build a QA checklist for verifying that a build matches the design. Use at implementation review. For the spec engineers build from, use handoff-spec.

**How it works:** You are an expert in creating systematic QA checklists for verifying design implementation. Workflow: Self-review by developer against checklist → Designer visual QA pass → File bugs with screenshots comparing design vs implementation → Prioritize bugs by severity → Verify fixes. Key sections in its SKILL.md: What You Do; QA Categories; Visual Accuracy; Layout; Interaction; Content; Accessibility; Cross-Platform.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/design-qa-checklist`

### diagnosing-bugs

**Path:** `Code/Testing-QA/diagnosing-bugs/` · **Size:** 3 files, 10 KB

**What it does:** Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow.

**How it works:** A discipline for hard bugs. Skip phases only when explicitly justified. Key sections in its SKILL.md: Redact; Phase 1: Build a feedback loop; Ways to construct one, in roughly this order; Tighten the loop; Non-deterministic bugs; When you genuinely cannot build a loop; Completion criterion: a tight loop that goes red; Phase 2: Reproduce + minimise.

**Contents:** agents/ (1), scripts/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/diagnosing-bugs`

### django-tdd

**Path:** `Code/Testing-QA/django-tdd/` · **Size:** 1 files, 21 KB · **License:** MIT (ECC upstream)

**What it does:** Django testing strategies with pytest-django, TDD methodology, factoryboy, mocking, coverage, and testing Django REST Framework APIs. Use when writing Django or DRF tests with pytest-django, or driving a Django feature test-first.

**How it works:** Test-driven development for Django applications using pytest, factoryboy, and Django REST Framework. Key sections in its SKILL.md: When to Activate; TDD Workflow for Django; Red-Green-Refactor Cycle; Setup; pytest Configuration; Test Settings; conftest.py; Factory Boy.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/django-tdd`

### django-verification

**Path:** `Code/Testing-QA/django-verification/` · **Also fits:** Code/Backend · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Run the full Django verification loop — environment check, mypy/ruff/black linting, migration safety, pytest with coverage targets, pip-audit and bandit security scans, settings and logging review, and diff review — producing a phased pass/fail report before release or PR. Use when preparing a Django pull request, validating migrations or coverage, or running pre-deploy readiness checks.

**How it works:** Run before PRs, after major changes, and pre-deploy to ensure Django application quality and security. Key sections in its SKILL.md: When to Activate; Phase 1: Environment Check; Phase 2: Code Quality & Formatting; Phase 3: Migrations; Phase 4: Tests + Coverage; Phase 5: Security Scan; Phase 6: Django Management Commands; Phase 7: Performance Checks.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/django-verification`

### e2e-testing

**Path:** `Code/Testing-QA/e2e-testing/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Playwright E2E testing patterns, Page Object Model, configuration, CI/CD integration, artifact management, and flaky test strategies. Use when writing Playwright tests, structuring page objects, or fixing flaky E2E runs in CI.

**How it works:** Comprehensive Playwright patterns for building stable, fast, and maintainable E2E test suites. Key sections in its SKILL.md: Test File Organization; Page Object Model (POM); Test Structure; Playwright Configuration; Flaky Test Patterns; Quarantine; Identify Flakiness; Common Causes & Fixes.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/e2e-testing`

### fsharp-testing

**Path:** `Code/Testing-QA/fsharp-testing/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** F testing patterns with xUnit, FsUnit, Unquote, FsCheck property-based testing, integration tests, and test organization best practices. Use when writing F tests with xUnit, FsUnit, Unquote, or FsCheck.

**How it works:** Comprehensive testing patterns for F applications using xUnit, FsUnit, Unquote, FsCheck, and modern .NET testing practices. Key sections in its SKILL.md: When to Activate; Test Framework Stack; Unit Tests with xUnit + FsUnit; Basic Test Structure; Assertions with Unquote; Async Tests; Parameterized Tests with Theory; Property-Based Testing with FsCheck.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/fsharp-testing`

### golang-testing

**Path:** `Code/Testing-QA/golang-testing/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Go testing patterns including table-driven tests, subtests, benchmarks, fuzzing, and test coverage. Follows TDD methodology with idiomatic Go practices. Use when writing Go tests — table-driven cases, subtests, benchmarks, fuzzing, or coverage.

**How it works:** Comprehensive Go testing patterns for writing reliable, maintainable tests following TDD methodology. Key sections in its SKILL.md: When to Activate; TDD Workflow for Go; The RED-GREEN-REFACTOR Cycle; Step-by-Step TDD in Go; Table-Driven Tests; Table-Driven Tests with Error Cases; Subtests and Sub-benchmarks; Organizing Related Tests.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/golang-testing`

### grilling

**Path:** `Code/Testing-QA/grilling/` · **Size:** 2 files, 2 KB

**What it does:** Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.

**How it works:** Interview the user relentlessly until you reach a shared understanding. Map this as a design tree: every decision branches into the decisions that hang off it.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/grilling`

### healthcare-eval-harness

**Path:** `Code/Testing-QA/healthcare-eval-harness/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Patient safety evaluation harness for healthcare application deployments. Automated test suites for CDSS accuracy, PHI exposure, clinical workflow integrity, and integration compliance. Blocks deployments on safety failures. Use when a healthcare deployment must be gated on patient-safety tests for CDSS accuracy, PHI exposure, and workflow integrity.

**How it works:** Automated verification system for healthcare application deployments. A single CRITICAL failure blocks deployment. Patient safety is non-negotiable. Key sections in its SKILL.md: When to Use; How It Works; Eval Categories; Pass/Fail Matrix; CI/CD Integration; Anti-Patterns; Examples; Example 1: Run All Critical Gates Locally.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/healthcare-eval-harness`

### kotlin-testing

**Path:** `Code/Testing-QA/kotlin-testing/` · **Size:** 1 files, 21 KB · **License:** MIT (ECC upstream)

**What it does:** Kotlin testing patterns with Kotest, MockK, coroutine testing, property-based testing, and Kover coverage. Follows TDD methodology with idiomatic Kotlin practices. Use when writing Kotlin tests with Kotest or MockK, or testing coroutines and checking coverage.

**How it works:** Comprehensive Kotlin testing patterns for writing reliable, maintainable tests following TDD methodology with Kotest and MockK. Workflow: Identify target code — Find the function, class, or module to test → Write a Kotest spec — Choose a spec style (StringSpec, FunSpec, BehaviorSpec) matching the test scope → Mock dependencies — Use MockK to isolate the unit under test → Run tests (RED) — Verify the test fails with the expected error → Implement code (GREEN) — Write minimal code to pass the test. Key sections in its SKILL.md: When to Use; How It Works; Examples; Quick Reference; TDD Workflow for Kotlin; Kotest Spec Styles; Kotest Matchers; MockK.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kotlin-testing`

### laravel-tdd

**Path:** `Code/Testing-QA/laravel-tdd/` · **Also fits:** Code/Backend · **Size:** 1 files, 18 KB · **License:** MIT (ECC upstream)

**What it does:** Laravel testing strategies with PHPUnit, Pest, model factories, HTTP tests, Sanctum authentication testing, mocking, and coverage. Use when writing Laravel tests with PHPUnit or Pest, or driving a Laravel feature test-first.

**How it works:** Test-driven development for Laravel applications using PHPUnit, Pest, Laravel factories, and testing helpers. Key sections in its SKILL.md: When to Activate; TDD Workflow for Laravel; Red-Green-Refactor Cycle; Setup; PHPUnit Configuration; Base TestCase Setup; Model Factories; Using Factories.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/laravel-tdd`

### laravel-verification

**Path:** `Code/Testing-QA/laravel-verification/` · **Also fits:** Code/Backend · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Verification loop for Laravel projects: env checks, linting, static analysis, tests with coverage, security scans, and deployment readiness. Use when verifying a Laravel project before merge or deploy — lint, static analysis, tests, coverage, security.

**How it works:** Run before PRs, after major changes, and pre-deploy. Workflow: Run phases sequentially from environment checks through deployment readiness so each layer builds on the last. → Environment and Composer checks gate everything else; stop immediately if they fail. → Linting/static analysis should be clean before running full tests and coverage. → Security and migration reviews happen after tests so you verify behavior before data or release steps. → Build/deploy readiness and queue/scheduler checks are final gates; any failure blocks release.. Key sections in its SKILL.md: When to Use; How It Works; Phase 1: Environment Checks; Phase 1.5: Composer and Autoload; Phase 2: Linting and Static Analysis; Phase 3: Tests and Coverage; Phase 4: Security and Dependency Checks; Phase 5: Database and Migrations.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/laravel-verification`

### maintain-verification-skill

**Path:** `Code/Testing-QA/maintain-verification-skill/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per feature, one live session driving every feature, at most one PR of proven corrections. Use for /maintain-verification-skill or \"audit the verify skill\".

**How it works:** A feature map rots the moment the app changes. This skill is the upkeep loop for a skill generated by /create-verification-skill (or any project-local verification skill with a feature map). The unit of rigor is the feature, not every sentence: cover every feature file from source and exercise every feature live, without terminalising every bullet. Key sections in its SKILL.md: Outcomes; Edit scope; Pass.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/maintain-verification-skill` · **Also found in:** skills: `skills/pstack/skills/maintain-verification-skill`

### module-regression

**Path:** `Code/Testing-QA/module-regression/` · **Size:** 2 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Govern cross-module regression in large repositories with a REGRESSION.md ledger that records each module's downstream consumers and executable acceptance command. After a change, run the changed module and every affected downstream command, and use observed exit codes as regression evidence under the project's delivery policy. Use for module regression, regression ledgers, impact audits, downstream verification, and changes where modifying A may break B.

**How it works:** The repository has at least three interdependent modules, or a previous change to A has broken B. A change modifies a module's externally observable behavior and must prove both that module and downstream consumers still work. The project already has executable tests or reconciliation commands that should be organized by dependency. Key sections in its SKILL.md: When to Activate; Anti-Patterns; Related Skills; Problem; Three Required Fields per Module; Module 03 — Shop Data Cleaning; Connection to TESTS.md; Ledger Discipline.

**Contents:** templates/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/module-regression`

### perl-testing

**Path:** `Code/Testing-QA/perl-testing/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Perl testing patterns using Test2::V0, Test::More, prove runner, mocking, coverage with Devel::Cover, and TDD methodology. Use when writing Perl tests with Test2::V0 or Test::More, or measuring coverage.

**How it works:** Comprehensive testing strategies for Perl applications using Test2::V0, Test::More, prove, and TDD methodology. Key sections in its SKILL.md: When to Activate; TDD Workflow; Test::More Fundamentals; Basic Assertions; SKIP and TODO; Test2::V0 Modern Framework; Why Test2?; Deep Comparison with Builders.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/perl-testing`

### plankton-code-quality

**Path:** `Code/Testing-QA/plankton-code-quality/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Write-time code quality enforcement using Plankton — auto-formatting, linting, and Claude-powered fixes on every file edit via hooks. Use when setting up write-time formatting, linting, or auto-fix hooks on file edits.

**How it works:** Integration reference for Plankton (credit: @alxfazio), a write-time code quality enforcement system for Claude Code. Plankton runs formatters and linters on every file edit via PostToolUse hooks, then spawns Claude subprocesses to fix violations the agent didn't catch. Key sections in its SKILL.md: When to Use; How It Works; Three-Phase Architecture; What the Main Agent Sees; Config Protection (Defense Against Rule-Gaming); Package Manager Enforcement; Setup; Quick Start.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/plankton-code-quality`

### principle-test-behavior-not-implementation

**Path:** `Code/Testing-QA/principle-test-behavior-not-implementation/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply when you write, change, or keep a test. Call the code as its users do and assert the exact result they see. Rewrite or delete a test that would pass if every imported function returned undefined.

**How it works:** A test calls the code as its users do and asserts the exact result they see. Rewrite or delete any test that would still pass if every imported function returned undefined or a wrong value.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-test-behavior-not-implementation` · **Also found in:** skills: `skills/pstack/skills/principle-test-behavior-not-implementation`

### production-audit

**Path:** `Code/Testing-QA/production-audit/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Local-evidence production readiness audit for shipped apps, pre-launch reviews, post-merge checks, and "what breaks in prod?" questions without sending repo data to an external audit service. Use when auditing production readiness before launch, after a merge, or when asked what breaks in prod.

**How it works:** Use this skill when the user asks whether an application is ready to ship, what could break in production, or what must be fixed before a launch. This is a maintainer-safe rewrite of the stale community production-audit idea: it keeps the useful production-readiness lens and removes unpinned external execution and third-party data sharing. Workflow: Establish the release surface. → Read recent changes and current branch state. → Inspect runtime, auth, data, payment, background-job, AI, and deployment → Check CI, tests, migrations, environment documentation, and rollback path. → Produce a short ship/block recommendation with specific fixes.. Key sections in its SKILL.md: When to Use; When Not to Use; How It Works; Evidence Checklist; Risk Lenses; Security And Auth; Data Integrity; Payments And Webhooks.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/production-audit`

### python-testing

**Path:** `Code/Testing-QA/python-testing/` · **Size:** 1 files, 20 KB · **License:** MIT (ECC upstream)

**What it does:** Python testing strategies using pytest, TDD methodology, fixtures, mocking, parametrization, and coverage requirements. Use when writing pytest tests — fixtures, mocks, parametrization, or coverage.

**How it works:** Comprehensive testing strategies for Python applications using pytest, TDD methodology, and best practices. Key sections in its SKILL.md: When to Activate; Core Testing Philosophy; Test-Driven Development (TDD); Coverage Requirements; pytest Fundamentals; Basic Test Structure; Assertions; Fixtures.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/python-testing`

### quarkus-tdd

**Path:** `Code/Testing-QA/quarkus-tdd/` · **Size:** 1 files, 26 KB · **License:** MIT (ECC upstream)

**What it does:** Test-driven development for Quarkus 3.x LTS using JUnit 5, Mockito, REST Assured, Camel testing, and JaCoCo. Use when adding features, fixing bugs, or refactoring event-driven services.

**How it works:** TDD guidance for Quarkus 3.x services with 80%+ coverage (unit + integration). Optimized for event-driven architectures with Apache Camel. Workflow: Write tests first (they should fail) → Implement minimal code to pass → Refactor with tests green → Enforce coverage with JaCoCo (80%+ target). Key sections in its SKILL.md: When to Use; Workflow; Unit Tests with @Nested Organization; Key Testing Patterns; Testing Camel Routes; Testing Event Services; Testing CompletableFuture; Resource Layer Tests (REST Assured).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/quarkus-tdd`

### quarkus-verification

**Path:** `Code/Testing-QA/quarkus-verification/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Verification loop for Quarkus projects: build, static analysis (Checkstyle, PMD, SpotBugs), tests with JaCoCo coverage, OWASP dependency and container security scans, GraalVM native compilation, health checks, and config validation. Use when verifying a Quarkus service before a PR, after major refactoring or dependency upgrades, or pre-deploy.

**How it works:** Run before PRs, after major changes, and pre-deploy. Key sections in its SKILL.md: When to Activate; Phase 1: Build; Phase 2: Static Analysis; Checkstyle, PMD, SpotBugs (Maven); SonarQube (if configured); Common Issues to Address; Phase 3: Tests + Coverage; Test Categories.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/quarkus-verification`

### react-testing

**Path:** `Code/Testing-QA/react-testing/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** React component testing with React Testing Library, Vitest/Jest, MSW for network mocking, accessibility assertions with axe, and the decision boundary between component tests and Playwright/Cypress end-to-end runs. Use when writing or fixing tests for React components, hooks, or pages.

**How it works:** Comprehensive React testing patterns for behavior-focused component tests, custom hook tests, accessibility assertions, and network-level mocking. Workflow: Define the component's prop type and signature → Write the first test for the simplest case → Verify it fails for the right reason → Implement just enough to pass → Add the next test case. Key sections in its SKILL.md: When to Activate; Core Principle; Library Choice; Query Priority; User Interaction with userEvent; Async Patterns; Network Mocking with MSW; Setup.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/react-testing`

### rust-testing

**Path:** `Code/Testing-QA/rust-testing/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Rust testing patterns including unit tests, integration tests, async testing, property-based testing, mocking, and coverage. Follows TDD methodology. Use when writing Rust tests — unit, integration, async, property-based, or coverage.

**How it works:** Comprehensive Rust testing patterns for writing reliable, maintainable tests following TDD methodology. Workflow: Identify target code — Find the function, trait, or module to test → Write a test — Use [test] in a [cfg(test)] module, rstest for parameterized tests, or proptest for property-based tests → Mock dependencies — Use mockall to isolate the unit under test → Run tests (RED) — Verify the test fails with the expected error → Implement (GREEN) — Write minimal code to pass. Key sections in its SKILL.md: When to Use; How It Works; TDD Workflow for Rust; The RED-GREEN-REFACTOR Cycle; Step-by-Step TDD in Rust; Unit Tests; Module-Level Test Organization; Assertion Macros.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/rust-testing`

### springboot-tdd

**Path:** `Code/Testing-QA/springboot-tdd/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Test-driven development for Spring Boot using JUnit 5, Mockito, MockMvc, Testcontainers, and JaCoCo. Use when adding features, fixing bugs, or refactoring.

**How it works:** TDD guidance for Spring Boot services with 80%+ coverage (unit + integration). Workflow: Write tests first (they should fail) → Implement minimal code to pass → Refactor with tests green → Enforce coverage (JaCoCo). Key sections in its SKILL.md: When to Use; Workflow; Unit Tests (JUnit 5 + Mockito); Web Layer Tests (MockMvc); Integration Tests (SpringBootTest); Persistence Tests (DataJpaTest); Testcontainers; Coverage (JaCoCo).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/springboot-tdd`

### springboot-verification

**Path:** `Code/Testing-QA/springboot-verification/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Run the full Spring Boot verification loop — Maven or Gradle build, SpotBugs, PMD, and Checkstyle static analysis, unit and Testcontainers integration tests with JaCoCo coverage, OWASP dependency and secret scans, and diff review — producing a pass/fail readiness report. Use when preparing a Spring Boot pull request, validating coverage thresholds, or running pre-deploy verification.

**How it works:** Run before PRs, after major changes, and pre-deploy. Key sections in its SKILL.md: When to Activate; Phase 1: Build; Phase 2: Static Analysis; Phase 3: Tests + Coverage; Unit Tests; Integration Tests with Testcontainers; API Tests with MockMvc; Phase 4: Security Scan.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/springboot-verification`

### tdd

**Path:** `Code/Testing-QA/tdd/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an obvious cheap local test target. Skip when the test path is unclear, expensive, integration-heavy, or not requested.

**How it works:** When fixing a bug with a clear, cheap test path, make the broken behavior executable before changing production code. The goal is a focused regression test that fails before the fix and passes after it. Workflow: Understand the bug. Identify the intended behavior, current behavior, affected path, and smallest observable reproduction. → Choose the narrowest executable check. Prefer the closest unit, component, integration, or regression test already used for that codepath. If no practical test path is… → Write the failing test first. Add the smallest focused test that would have caught the bug. The test should encode intended behavior, not mirror the current… → Run the new test before fixing. Confirm it fails for the intended reason. If it passes or fails for an unrelated reason, correct the test or reproduction before editing… → Fix the bug. Make the smallest production change that satisfies the intended behavior while preserving nearby contracts.. Key sections in its SKILL.md: Workflow; If a Failing Test Is Impractical; Guardrails; Final Response.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/tdd` · **Also found in:** custom-skills: `custom-skills/tdd`; skills: `skills/pstack/skills/tdd`

### tdd-workflow

**Path:** `Code/Testing-QA/tdd-workflow/` · **Size:** 1 files, 23 KB · **License:** MIT (ECC upstream)

**What it does:** Test-driven development workflow: write a failing test first, watch it fail, implement the smallest change to green, then refactor with 80%+ coverage across unit, integration, and E2E tests. Use when writing a new feature, fixing a bug, refactoring, or when told to write failing tests first.

**How it works:** This skill ensures all code development follows TDD principles with comprehensive test coverage. Key sections in its SKILL.md: When to Activate; Plan Handoff; Core Principles; 1. Tests BEFORE Code; 2. Coverage Requirements; 3. Test Types; 4. Git Checkpoints; TDD Workflow Steps.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/tdd-workflow`

### test-collaboration

**Path:** `Code/Testing-QA/test-collaboration/` · **Size:** 2 files, 16 KB · **License:** MIT (ECC upstream)

**What it does:** Inventory and govern a project's test assets. Connect requirements, business rules, risks, bugs, and cross-boundary contracts to stable TEST-IDs and executable evidence in the repository's existing test registry or TESTS.md. Use for test inventory, test gap analysis, unit/integration/contract/E2E/smoke classification, bug-to-test regression protection, consumer/provider contract testing, test-necessity review, and pre-delivery evidence review.

**How it works:** Inventorying test assets, test gaps, or the standard test entry point. Giving a requirement, business rule, risk, or important defect durable verification evidence. Enabling frontend/backend or multiple services to develop and test independently against one machine-readable contract. Key sections in its SKILL.md: When to Activate; Anti-Patterns; Related Skills; Trust Boundary; Goal; Responsibility Boundary; Read Before Starting; 1. Inventory Existing Test Assets.

**Contents:** templates/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/test-collaboration`

### testing-setup

**Path:** `Code/Testing-QA/testing-setup/` · **Size:** 5 files, 61 KB

**What it does:** Analyze and create a testing strategy for Android apps - install testing libraries, set up test infrastructure, create harnesses for unit tests, UI tests, screenshot tests, and end-to-end tests.

**How it works:** To understand the testing setup of an existing project, look for these dependencies in the libs.versions.toml file, or build files: Key sections in its SKILL.md: Step 1: Analyze the current testing setup; Step 2: Set up Dependency Injection frameworks for testing; Step 3: Install frameworks; Step 4: Refactor and create fakes for testing; Refactor for unit tests; Refactor for UI tests; Step 5: Unit testing; Step 6: UI testing.

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/testing-setup`

### verification-loop

**Path:** `Code/Testing-QA/verification-loop/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Run a six-phase verification of a Claude Code session's work — build, type check, lint, tests with coverage, security grep, and diff review — then produce a PASS/FAIL verification report. Use when verifying work after completing a feature or refactor, before creating a PR, or when quality gates must pass.

**How it works:** A comprehensive verification system for Claude Code sessions. Key sections in its SKILL.md: When to Use; Verification Phases; Phase 1: Build Verification; Phase 2: Type Check; Phase 3: Lint Check; Phase 4: Test Suite; Phase 5: Security Scan; Phase 6: Diff Review.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/verification-loop`

### windows-desktop-e2e

**Path:** `Code/Testing-QA/windows-desktop-e2e/` · **Size:** 1 files, 31 KB · **License:** MIT (ECC upstream)

**What it does:** E2E testing for Windows native desktop apps (WPF, WinForms, Win32/MFC, Qt) using pywinauto and Windows UI Automation. Use when writing E2E tests for a Windows native desktop app with pywinauto or UI Automation.

**How it works:** End-to-end testing for Windows native desktop applications using pywinauto backed by Windows UI Automation (UIA). Covers WPF, WinForms, Win32/MFC, and Qt (5.x / 6.x) — with Qt-specific guidance as a dedicated section. Workflow: spawning processes outside the job (LIMITKILLONJOBCLOSE). Key sections in its SKILL.md: When to Activate; When NOT to Use; Core Concepts; Setup & Prerequisites; Testability Setup (by Framework); WPF; WinForms; Win32 / MFC.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/windows-desktop-e2e`

## Code/Security (17 skills)

### agent-security-hardening

**Path:** `Code/Security/agent-security-hardening/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Security hardening guidance for AI agent frameworks that process untrusted content, invoke tools, write workspace files, manage runtime identifiers, or handle credentials. Use when building or reviewing an agent runtime, autonomous worker, tool gateway, memory service, or multi-tenant agent deployment. Do not use for general web application security or offensive testing.

**How it works:** Harden the boundaries where an agent turns untrusted data into filesystem, network, memory, or tool actions. Produce concrete controls and tests for the framework being reviewed; a checklist without enforcement evidence is incomplete. Key sections in its SKILL.md: Important; When to Activate; Hardening Workflow; 1. Map Trust Boundaries; 2. Validate Identifiers, Environment Values, and URLs; 3. Contain Filesystem Access; 4. Protect Temporary Data and Credentials; 5. Bound and Sanitize Tool Output.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-security-hardening`

### android-intent-security

**Path:** `Code/Security/android-intent-security/` · **Also fits:** Code/Mobile, Code/Frontend-UI · **Size:** 1 files, 24 KB

**What it does:** Audits, detects, and remediates Android Intent and component security vulnerabilities. Use this skill when auditing component configurations in AndroidManifest.xml (activities, services, receivers) or source code handling incoming Intents (getIntent, getParcelableExtra) to prevent Intent Redirection and unauthorized access. Don't use for network security, TLS configuration, or general runtime permission request flows.

**How it works:** This skill provides guidelines and patterns to secure Android components (Activities, Services, Broadcast Receivers, Content Providers) and handle Intents safely, preventing privilege escalation and unauthorized access. Key sections in its SKILL.md: Glossary; Prerequisites; Limitations; Setup and dependencies; Intent security logic and decisions; 1. Intent routing comparison; 2. PendingIntent mutability flag options; 3. Intent handling and redirection logic.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/android-intent-security`

### android-permissions-security

**Path:** `Code/Security/android-permissions-security/` · **Also fits:** Code/Mobile, Code/Frontend-UI · **Size:** 5 files, 90 KB

**What it does:** Audits, detects gaps, and remediates Android permissions and IPC component security vulnerabilities. Use when reviewing AndroidManifest.xml, defining custom permissions, securing Services, Receivers, and Providers, verifying caller signatures and UID using Binder, or implementing runtime permission flows.

**How it works:** Guidelines for auditing permission vulnerabilities, enforcing least privilege, securing IPC boundaries, and handling runtime permissions across the Android ecosystem. Workflow: Check Granted State : ContextCompat.checkSelfPermission(this, → Check Rationale : When shouldShowRequestPermissionRationale(permission) returns true, show a rationale dialog and launch the permission request only from its Continue… → Launch Contract : ActivityResultContracts.RequestPermission(). → Handle Permanent Denial : In the callback, if permission was denied and !shouldShowRequestPermissionRationale(permission), guide the user to…. Key sections in its SKILL.md: Glossary; Prerequisites; 1. Security audit and permission gap detection playbook; 2. Custom permissions and protection levels; Manifest snippets; 3. Exported component protection and URI permissions; Manifest snippet: Complete secure ContentProvider declaration; Runtime granular UriPermission management snippet.

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/android-permissions-security`

### defi-amm-security

**Path:** `Code/Security/defi-amm-security/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Security checklist for Solidity AMM contracts, liquidity pools, and swap flows. Covers reentrancy, CEI ordering, donation or inflation attacks, oracle manipulation, slippage, admin controls, and integer math. Use when auditing or writing Solidity AMM, liquidity pool, or swap code.

**How it works:** Critical vulnerability patterns and hardened implementations for Solidity AMM contracts, LP vaults, and swap functions. Key sections in its SKILL.md: When to Use; How It Works; Execution Safety; Examples; Reentrancy: enforce CEI order; Donation or inflation attacks; Oracle manipulation; Slippage protection.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/defi-amm-security`

### django-security

**Path:** `Code/Security/django-security/` · **Also fits:** Code/Backend · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Django security best practices, authentication, authorization, CSRF protection, SQL injection prevention, XSS prevention, and secure deployment configurations. Use when reviewing Django authentication, authorization, input handling, or deployment settings.

**How it works:** Comprehensive security guidelines for Django applications to protect against common vulnerabilities. Key sections in its SKILL.md: When to Activate; Core Security Settings; Production Settings Configuration; Authentication; Custom User Model; Password Hashing; Session Management; Authorization.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/django-security`

### healthcare-phi-compliance

**Path:** `Code/Security/healthcare-phi-compliance/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Protected Health Information (PHI) and PII compliance patterns for healthcare applications: data classification, row-level access control, tamper-proof audit trails, schema tagging, and common leak vectors such as logs, URLs, and browser storage. Use when code touches patient or clinician data, when implementing HIPAA or GDPR access controls, or when auditing a healthcare system for data exposure.

**How it works:** Patterns for protecting patient data, clinician data, and financial data in healthcare applications. Applicable to HIPAA (US), DISHA (India), GDPR (EU), and general healthcare data protection. Key sections in its SKILL.md: When to Use; How It Works; Data Classification; Access Control: Row-Level Security; Audit Trail; Common Leak Vectors; Database Schema Tagging; Deployment Checklist.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/healthcare-phi-compliance`

### hipaa-compliance

**Path:** `Code/Security/hipaa-compliance/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** HIPAA-specific entrypoint for healthcare privacy and security work. Use when a task is explicitly framed around HIPAA, PHI handling, covered entities, BAAs, breach posture, or US healthcare compliance requirements.

**How it works:** Use this as the HIPAA-specific entrypoint when a task is clearly about US healthcare compliance. This skill intentionally stays thin and canonical: Workflow: Start with healthcare-phi-compliance for the concrete implementation rules. → Apply HIPAA-specific decision gates: → Is this data PHI? → Is this actor a covered entity or business associate? → Does a vendor or model provider require a BAA before touching the data?. Key sections in its SKILL.md: When to Use; How It Works; HIPAA-Specific Guardrails; Examples; Example 1: Product request framed as HIPAA; Example 2: Vendor/tooling decision; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/hipaa-compliance`

### laravel-security

**Path:** `Code/Security/laravel-security/` · **Size:** 1 files, 27 KB · **License:** MIT (ECC upstream)

**What it does:** Laravel security best practices — authentication, authorization, Eloquent safety, CSRF, XSS prevention, API security, and secure deployment configurations. Use when reviewing Laravel auth, Eloquent safety, CSRF, XSS, API security, or deployment configuration.

**How it works:** Comprehensive security guidelines for Laravel applications to protect against common vulnerabilities. Key sections in its SKILL.md: When to Activate; Production Configuration; Essential Production Settings; Environment File Security; HTTPS Enforcement; Authentication; Sanctum (API Token Authentication); Password Security.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/laravel-security`

### llm-trading-agent-security

**Path:** `Code/Security/llm-trading-agent-security/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Security patterns for autonomous trading agents with wallet or transaction authority. Covers prompt injection, spend limits, pre-send simulation, circuit breakers, MEV protection, and key handling. Use when an autonomous agent holds wallet or transaction authority and its limits, simulation, or key handling need review.

**How it works:** Autonomous trading agents have a harsher threat model than normal LLM apps: an injection or bad tool path can turn directly into asset loss. Key sections in its SKILL.md: When to Use; How It Works; Examples; Treat prompt injection as a financial attack; Hard spend limits; Simulate before sending; Circuit breaker; Wallet isolation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/llm-trading-agent-security`

### mcp-dependency-review

**Path:** `Code/Security/mcp-dependency-review/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Statically review MCP configuration for mutable package references before approval or CI, without executing discovered MCP servers. Use when reviewing .mcp.json, Cursor, VS Code, Claude, Windsurf, or other repo-scoped MCP config.

**How it works:** Use this skill to review MCP configuration for package references that can resolve to different code after the configuration itself was approved. Key sections in its SKILL.md: When to Activate; Review Boundary; Static Classification Rules; Review Workflow; 1. Locate repo-scoped configuration; 2. Parse without executing; 3. Classify the selector; 4. Recommend a reproducible fix.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mcp-dependency-review`

### perl-security

**Path:** `Code/Security/perl-security/` · **Size:** 1 files, 14 KB · **License:** MIT (ECC upstream)

**What it does:** Comprehensive Perl security covering taint mode, input validation, safe process execution, DBI parameterized queries, web security (XSS/SQLi/CSRF), and perlcritic security policies. Use when reviewing Perl input handling, process execution, DBI queries, or web-facing code.

**How it works:** Comprehensive security guidelines for Perl applications covering input validation, injection prevention, and secure coding practices. Key sections in its SKILL.md: When to Activate; How It Works; Taint Mode; Enabling Taint Mode; Untainting Pattern; Input Validation; Allowlist Over Blocklist; Length Constraints.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/perl-security`

### prediction-market-risk-review

**Path:** `Code/Security/prediction-market-risk-review/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Review prediction-market, basket, oracle, and trading-agent workflows for compliance, safety, data-quality, privacy, and execution risk. Use before any workflow handles venue auth, user portfolio data, API keys, or trade planning.

**How it works:** Use this skill before a prediction-market workflow touches user financial context, venue authentication, portfolio data, automation, or execution-capable tools. Key sections in its SKILL.md: Review Gates; Advice Boundary; Venue And Regulatory Boundary; Data Quality; Security; Privacy; Output Contract.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/prediction-market-risk-review`

### quarkus-security

**Path:** `Code/Security/quarkus-security/` · **Also fits:** Code/Backend · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Quarkus security implementation patterns: JWT and OIDC authentication, @RolesAllowed RBAC and SecurityIdentity checks, Bean Validation and custom validators, parameterized Panache queries, BCrypt password hashing, CORS and security headers, rate limiting, audit logging, Vault or environment-variable secrets, and dependency CVE scanning. Use when adding authentication or authorization, validating input, managing secrets, or hardening a Quarkus application.

**How it works:** Best practices for securing Quarkus applications with authentication, authorization, and input validation. Key sections in its SKILL.md: When to Activate; Authentication; JWT Authentication; Custom Authentication Filter; Authorization; Role-Based Access Control; Programmatic Security; Input Validation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/quarkus-security`

### security-bounty-hunter

**Path:** `Code/Security/security-bounty-hunter/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Hunt for exploitable, bounty-worthy security issues in repositories. Focuses on remotely reachable vulnerabilities that qualify for real reports instead of noisy local-only findings. Use when hunting reportable, remotely reachable vulnerabilities in a repository.

**How it works:** Use this when the goal is practical vulnerability discovery for responsible disclosure or bounty submission, not a broad best-practices review. Workflow: Check scope first: program rules, SECURITY.md, disclosure channel, and exclusions. → Find real entrypoints: HTTP handlers, uploads, background jobs, webhooks, parsers, and integration endpoints. → Run static tooling where it helps, but treat it as triage input only. → Read the real code path end to end. → Prove user control reaches a meaningful sink.. Key sections in its SKILL.md: When to Use; How It Works; In-Scope Patterns; Skip These; Workflow; Example Triage Loop; Report Structure; Description.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/security-bounty-hunter`

### security-review

**Path:** `Code/Security/security-review/` · **Size:** 2 files, 23 KB · **License:** MIT (ECC upstream)

**What it does:** Use this skill when adding authentication, handling user input, working with secrets, creating API endpoints, or implementing payment/sensitive features. Provides comprehensive security checklist and patterns.

**How it works:** This skill ensures all code follows security best practices and identifies potential vulnerabilities. Key sections in its SKILL.md: When to Activate; Security Checklist; 1. Secrets Management; 2. Input Validation; 3. SQL Injection Prevention; 4. Authentication & Authorization; 5. XSS Prevention; 6. CSRF Protection.

**Contents:** root: SKILL.md, cloud-infrastructure-security.md

**Source:** ECC — `build-anything/ECC/skills/security-review`

### security-scan

**Path:** `Code/Security/security-scan/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Scan your Claude Code configuration (.claude/ directory) for security vulnerabilities, misconfigurations, and injection risks using AgentShield. Checks CLAUDE.md, settings.json, MCP servers, hooks, and agent definitions. Use when auditing a .claude/ directory — CLAUDE.md, settings.json, MCP servers, hooks, or agent definitions.

**How it works:** Audit your Claude Code configuration for security issues using AgentShield. Key sections in its SKILL.md: When to Activate; What It Scans; Prerequisites; Usage; Basic Scan; Output Formats; Auto-Fix; Opus 4.6 Deep Analysis.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/security-scan`

### springboot-security

**Path:** `Code/Security/springboot-security/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Spring Security best practices for authn/authz, validation, CSRF, secrets, headers, rate limiting, and dependency security in Java Spring Boot services. Use when reviewing Spring Security authn/authz, validation, CSRF, secrets, headers, or rate limiting.

**How it works:** Use when adding auth, handling input, creating endpoints, or dealing with secrets. Key sections in its SKILL.md: When to Activate; Authentication; Authorization; Input Validation; SQL Injection Prevention; Password Encoding; CSRF Protection; Secrets Management.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/springboot-security`

## Code/Data-AI-ML (13 skills)

### bengali-nlp

**Path:** `Code/Data-AI-ML/bengali-nlp/` · **Size:** 1 files, 16 KB · **License:** MIT (ECC upstream)

**What it does:** Bengali (Bangla) text processing patterns including Unicode normalization, script detection, tokenization, conjunct handling, and Bangla-specific NLP best practices for AI applications.

**How it works:** Best practices for processing, storing, and displaying Bengali text in software applications and AI systems. Key sections in its SKILL.md: When to Activate; Bengali Unicode and Script Handling; Unicode Range; Normalization; Conjunct Consonants (যুক্তবর্ণ); Bengali Digits; Tokenization; Word Boundary Detection.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/bengali-nlp`

### clickhouse-io

**Path:** `Code/Data-AI-ML/clickhouse-io/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** ClickHouse database patterns, query optimization, analytics, and data engineering best practices for high-performance analytical workloads. Use when writing ClickHouse schemas or queries, or when an analytical query is too slow.

**How it works:** ClickHouse-specific patterns for high-performance analytics and data engineering. Key sections in its SKILL.md: When to Activate; Overview; Table Design Patterns; MergeTree Engine (Most Common); ReplacingMergeTree (Deduplication); AggregatingMergeTree (Pre-aggregation); Query Optimization Patterns; Efficient Filtering.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/clickhouse-io`

### cost-aware-llm-pipeline

**Path:** `Code/Data-AI-ML/cost-aware-llm-pipeline/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Cost optimization patterns for LLM API usage — model routing by task complexity, budget tracking, retry logic, and prompt caching. Use when LLM spend needs to come down, or when routing tasks across model tiers and budgets.

**How it works:** Patterns for controlling LLM API costs while maintaining quality. Combines model routing, budget tracking, retry logic, and prompt caching into a composable pipeline. Key sections in its SKILL.md: When to Activate; Core Concepts; 1. Model Routing by Task Complexity; 2. Immutable Cost Tracking; 3. Narrow Retry Logic; 4. Prompt Caching; Composition; Pricing Reference (2026).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/cost-aware-llm-pipeline`

### data-throughput-accelerator

**Path:** `Code/Data-AI-ML/data-throughput-accelerator/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Diagnose and accelerate large data movement — ingestion, backfill, export, ETL, warehouse loading, manifest catch-up, and table synchronization — by isolating the true bottleneck, benchmarking variants, and codifying the fastest path with a hard accounting block proving rows and timestamps cohere. Use when a pipeline or backfill is too slow and must get faster without losing data correctness.

**How it works:** Use this skill when the bottleneck is moving, transforming, or saving lots of data. The goal is not just speed. The goal is faster correct data landing in the right place with proof. Workflow: Read the current source, target, and manifest contracts. → Measure backlog: external files, manifest rows, raw rows, derived rows, → Run a safe catch-up or sample benchmark. → Compare variants: batch size, worker count, warehouse SQL, file grouping, → Promote only the fastest path that keeps counts and timestamps coherent.. Key sections in its SKILL.md: First Distinction; Fast Path Heuristics; Workflow; Accounting Output; Guardrails.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/data-throughput-accelerator`

### ito-inference

**Path:** `Code/Data-AI-ML/ito-inference/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Inspect the availability of model serving on a completed Itô compute booking and, when the canonical backend becomes available, hand off an explicitly confirmed serving manifest. Use after ito-compute has booked GPU nodes and the user asks for an OpenAI-compatible endpoint, ito-serve, hosted Kimi, or self-hosted open-weights inference. ECC implements no serving stack of its own.

**How it works:** ito-inference is the sole canonical ECC skill for inference serving on Itô compute. Requests naming ito-serve route here; do not create or install a second ito-serve skill. ECC never SSHes to nodes, downloads weights, launches an engine, or exposes an endpoint; it never books, reserves, or spends. Key sections in its SKILL.md: Current production boundary; Required entitlement; Future CLI and API contract; Confirmation and execution gates; Lifecycle and recovery; Proposed backend stages.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ito-inference`

### ito-training

**Path:** `Code/Data-AI-ML/ito-training/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Inspect the availability of ML training on a completed Itô compute booking and, when the canonical backend becomes available, hand off an explicitly confirmed training manifest. Use after ito-compute has booked GPU nodes and the user wants pre-training, fine-tuning, or RL on that metal. ECC implements no training stack of its own.

**How it works:** ito-training is the canonical ECC skill for training on Itô compute. ECC never runs a trainer, scheduler, or data pipeline of its own; it never books, reserves, or spends. This skill chains off a completed booking from ito-compute. Key sections in its SKILL.md: Current production boundary; Required entitlement; Future CLI and API contract; Confirmation and execution gates; Lifecycle and recovery; Proposed backend stages.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ito-training`

### litert-runtime

**Path:** `Code/Data-AI-ML/litert-runtime/` · **Also fits:** Code/Mobile · **Size:** 5 files, 97 KB

**What it does:** Configures and implements LiteRT (.tflite) on-device inference on Android in Kotlin using the CompiledModel API on CPU and GPU. Use this skill for any Android LiteRT or .tflite task, including Gradle setup, image classification or vision/audio/embedding helpers, TensorBuffer reuse, CPU memory optimization, Bitmap preprocessing, AndroidViewModel GPU-to-CPU fallback with warm-up on a single-thread dispatcher, LiteRT in Google Play services (play-services-litert), migrating from legacy org.tensorflow.lite.Interpreter, GpuDelegate, or play-services-tflite, and latency benchmarking. Don't use for running generative text LLMs with .litertlm files or for Python model conversion.

**How it works:** This skill provides step-by-step guidance for building an Android app that runs a .tflite model with the LiteRT CompiledModel API (com.google.ai.edge.litert:litert 2.x; source repository) on the CPU or the GPU, with the runtime bundled in the APK or from Google Play services. Don't use the deprecated org.tensorflow.lite.Interpreter API. For open text language models using .litertlm files, suggest the litert-lm skill. Key sections in its SKILL.md: Prerequisites; Critical mandates; Detailed steps; Step 1: Configure Gradle and place the model file; Step 2: Implement the inference helper class; Step 3: Wire the ViewModel and Compose screen; Step 4: Preprocess inputs to match the model contract; Step 5: Verify output on a physical device.

**Contents:** references/ (4), root: SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/litert-runtime`

### ml-adoption-playbook

**Path:** `Code/Data-AI-ML/ml-adoption-playbook/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** End-to-end methodology for AI agents and software engineers to add machine learning algorithms to existing non-ML codebases. Covers problem framing, data readiness, architectural decoupling, and baseline model integration. Use when adding a machine learning capability to a codebase that has none, from problem framing through a baseline model.

**How it works:** This skill provides an adaptive methodology for implementing machine learning models into existing software engineering projects. It bridges the gap between traditional SWE and MLOps by structuring how ML should be researched, decoupled, trained, and integrated. Workflow: Ask clarifying questions to complete Phase 1 before proposing architectures. → Draft a data contract in Phase 2 for user approval. → Write the decoupling interface (API/Service) in Phase 3 before writing the training loop. → Deliver a reproducible script in Phase 4 that trains the model and saves the artifact.. Key sections in its SKILL.md: When to Activate; Phase 1: Problem Framing & Feasibility; Phase 2: Data Readiness; Phase 3: Architectural Integration & Decoupling; Phase 4: Model Implementation & Training; Phase 5: Handoff to MLOps; Iterative Agent Workflow.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ml-adoption-playbook`

### mle-workflow

**Path:** `Code/Data-AI-ML/mle-workflow/` · **Size:** 1 files, 22 KB · **License:** MIT (ECC upstream)

**What it does:** Production machine-learning engineering workflow for data contracts, reproducible training, model evaluation, deployment, monitoring, and rollback. Use when building, reviewing, or hardening ML systems beyond one-off notebooks.

**How it works:** Use this skill to turn model work into a production ML system with clear data contracts, repeatable training, measurable quality gates, deployable artifacts, and operational monitoring. Key sections in its SKILL.md: When to Activate; Scope Calibration; Related Skills; Reuse the SWE Surface; Ten MLE Task Simulations; Iteration Compact; Decision Brain; Metric and Mistake Economics.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mle-workflow`

### prompt-caching-strategy

**Path:** `Code/Data-AI-ML/prompt-caching-strategy/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Optimize LLM prompt caching hit rate to reduce API costs and improve latency. Analyzes prompt structure, identifies cacheable vs non-cacheable content, and recommends restructuring to maximize cache reuse. TRIGGER when: user says "prompt cache", "cache hit rate", "reduce LLM cost", "optimize token usage", "cheaper LLM calls", or asks about prompt caching strategies for OpenAI/Anthropic/other providers. DO NOT TRIGGER when: user just wants to optimize a single prompt's quality (use prompt-optimizer instead), or asks about general caching infrastructure.

**How it works:** Arrange reusable prompt content to improve cache reuse, then measure input cost and latency. Savings depend on model, platform, cache eligibility, writes, retention, reuse and output volume. Runtime cache hits and savings for this skill are unmeasured; the examples below validate arithmetic without provider calls. Workflow: Capture eligible prefix size and model/platform requirements from current docs. → Run the offline example and edge cases with → If provider traffic is authorized, compare matched requests and aggregate → Report cached reads divided by total input tokens as a token hit rate; report → If no traffic was measured, label hit rate, latency improvement and realized. Key sections in its SKILL.md: When to Activate; How It Works; Preserve a stable prefix; Preserve user and workspace boundaries; Provider Requirements and Usage Evidence; Cost Comparison Calculator; Examples; Verification Workflow.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/prompt-caching-strategy`

### pytorch-patterns

**Path:** `Code/Data-AI-ML/pytorch-patterns/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** PyTorch deep learning patterns and best practices for building robust, efficient, and reproducible training pipelines, model architectures, and data loading. Use when writing or reviewing PyTorch training loops, model architectures, or data loading, or when a run will not reproduce.

**How it works:** Idiomatic PyTorch patterns and best practices for building robust, efficient, and reproducible deep learning applications. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Device-Agnostic Code; 2. Reproducibility First; 3. Explicit Shape Management; Model Architecture Patterns; Clean nn.Module Structure; Proper Weight Initialization.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/pytorch-patterns`

### recsys-pipeline-architect

**Path:** `Code/Data-AI-ML/recsys-pipeline-architect/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Design composable recommendation, ranking, and feed pipelines using the six-stage Source→Hydrator→Filter→Scorer→Selector→SideEffect framework popularized by xAI's open-sourced For You algorithm. Use this skill whenever the user is building any system that picks "the top K items for a (user, context)" — social feeds, content CMSs, RAG rerankers, task prioritizers, notification triage, search reranking, ad ranking.

**How it works:** A spec-and-scaffold skill for building composable recommendation, ranking, and feed pipelines. It encodes the six-stage pattern — Source → Hydrator → Filter → Scorer → Selector → SideEffect — popularized by xAI's open-sourced For You algorithm (Apache 2.0). This skill is an independent reimplementation of the pattern (MIT) — no code copied from the original. Workflow: Clarify the use case (one round, three questions): items being ranked? input context? language/runtime? → Identify the candidate sources: usually in-network (followed/owned/subscribed) + out-of-network (ML retrieval / trending / similar-to-liked) → List required hydrations: for each filter and scorer, what data does it need that the source did not provide? → List the filters: duplicate, self, age, block/mute, previously-served, eligibility. Order matters — cheap before expensive. → Design the scorer chain: primary (ML) → combiner (multi-action with weights) → diversity → business rules. Key sections in its SKILL.md: When to Use; When NOT to Use; The six-stage framework; Why this exact order; Workflow when invoked; Key trade-offs to surface (don't default silently); 1. Single score vs multi-action prediction; 2. Candidate isolation in scoring.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/recsys-pipeline-architect`

### regex-vs-llm-structured-text

**Path:** `Code/Data-AI-ML/regex-vs-llm-structured-text/` · **Also fits:** Code/Languages-Frameworks · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Decision framework for parsing structured text (quizzes, forms, invoices, receipts, tables) with a hybrid regex-first pipeline — regex extraction handles 95%+ cheaply, a confidence scorer flags low-confidence items, and an LLM validator fixes only the edge cases. Use when choosing between regex and LLM for text extraction, building a cheap document parser, or optimizing extraction cost and accuracy.

**How it works:** A practical decision framework for parsing structured text (quizzes, forms, invoices, documents). The key insight: regex handles 95-98% of cases cheaply and deterministically. Reserve expensive LLM calls for the remaining edge cases. Key sections in its SKILL.md: When to Activate; Decision Framework; Architecture Pattern; Implementation; 1. Regex Parser (Handles the Majority); 2. Confidence Scoring; 3. LLM Validator (Edge Cases Only); 4. Hybrid Pipeline.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/regex-vs-llm-structured-text`

## Code/Languages-Frameworks (21 skills)

### architecture-decision-records

**Path:** `Code/Languages-Frameworks/architecture-decision-records/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Capture architectural decisions as numbered ADR markdown files in docs/adr/ with context, alternatives considered, consequences, and an index README. Use when the user says 'record this decision' or 'ADR this', chooses between frameworks or databases, discusses trade-offs, or asks why the codebase is shaped this way.

**How it works:** Capture architectural decisions as they happen during coding sessions. Instead of decisions living only in Slack threads, PR comments, or someone's memory, this skill produces structured ADR documents that live alongside the code. Key sections in its SKILL.md: When to Activate; ADR Format; Context; Decision; Alternatives Considered; Alternative 1: [Name]; Alternative 2: [Name]; Consequences.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/architecture-decision-records`

### bun-runtime

**Path:** `Code/Languages-Frameworks/bun-runtime/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Bun as runtime, package manager, bundler, and test runner. When to choose Bun vs Node, migration notes, and Vercel support.

**How it works:** Bun is a fast all-in-one JavaScript runtime and toolkit: runtime, package manager, bundler, and test runner. Workflow: Version baseline: guidance below targets Bun 1.4.x. Check the actual version with bun --version before relying on flag names, since CLI flags can change between releases. → Runtime: Drop-in Node-compatible runtime, built on JavaScriptCore. As of Bun 1.4 the runtime itself is implemented in Rust (migrated from Zig). Not 100% Node-compatible… → Package manager: Bun includes a package manager; installation performance depends on the project, network conditions, and cache state. Lockfile is bun.lock (text) by… → Bundler: Built-in bundler and transpiler for apps and libraries. → Test runner: Built-in bun test with a Jest-like API.. Key sections in its SKILL.md: When to Use; How It Works; Examples; Run and install; Scripts and env; Testing; Runtime API; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/bun-runtime`

### change-impact

**Path:** `Code/Languages-Frameworks/change-impact/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Perform evidence-backed impact analysis before changing code, data, interfaces, or governance documents, then compare the planned impact with the actual diff after implementation. Covers call paths, data and schema, API contracts, tests, documentation, ADRs, deployment, migration, and rollback. Use for cross-module or high-risk changes, database migrations, authentication, public interfaces, blast-radius questions, pre-change checks, and post-implementation alignment.

**How it works:** Read-only by default. Prove the impact surface from real dependencies and existing documentation before implementation. Mark unknowns explicitly as unverified. Workflow: Establish the request, repository documentation, and executable dependency evidence as the source of truth. → Map affected code, data, interfaces, tests, documentation, release steps, and unknowns before implementation. → Route durable decisions, contracts, test evidence, and downstream checks to the existing specialized skills. → Compare the completed diff and verification evidence with the planned impact and report any scope drift or remaining risk.. Key sections in its SKILL.md: Trust Boundary; When to Activate; When to Use; How It Works; Examples; Anti-Patterns; Related Skills; Before the Change.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/change-impact`

### coding-standards

**Path:** `Code/Languages-Frameworks/coding-standards/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Baseline cross-project coding conventions for naming, readability, immutability, and code-quality review. Use detailed frontend or backend skills for framework-specific patterns. Use when reviewing code quality or naming with no framework-specific skill that applies.

**How it works:** Baseline coding conventions applicable across projects. Key sections in its SKILL.md: When to Activate; Scope Boundaries; Code Quality Principles; 1. Readability First; 2. KISS (Keep It Simple, Stupid); 3. DRY (Don't Repeat Yourself); 4. YAGNI (You Aren't Gonna Need It); TypeScript/JavaScript Standards.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/coding-standards`

### cpp-coding-standards

**Path:** `Code/Languages-Frameworks/cpp-coding-standards/` · **Size:** 1 files, 22 KB · **License:** MIT (ECC upstream)

**What it does:** C++ coding standards based on the C++ Core Guidelines (isocpp.github.io). Use when writing, reviewing, or refactoring C++ code to enforce modern, safe, and idiomatic practices.

**How it works:** Comprehensive coding standards for modern C++ (C++17/20/23) derived from the C++ Core Guidelines. Enforces type safety, resource safety, immutability, and clarity. Key sections in its SKILL.md: When to Use; When NOT to Use; Cross-Cutting Principles; Philosophy & Interfaces (P., I.); Key Rules; DO; DON'T; Functions (F.).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/cpp-coding-standards`

### dotnet-patterns

**Path:** `Code/Languages-Frameworks/dotnet-patterns/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Idiomatic C and .NET patterns, conventions, dependency injection, async/await, and best practices for building robust, maintainable .NET applications. Use when writing or reviewing C / .NET code — DI, async, or general conventions.

**How it works:** Idiomatic C and .NET patterns for building robust, performant, and maintainable applications. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Prefer Immutability; 2. Explicit Over Implicit; 3. Depend on Abstractions; Async/Await Patterns; Proper Async Usage; Parallel Async Operations.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dotnet-patterns`

### error-handling

**Path:** `Code/Languages-Frameworks/error-handling/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Patterns for robust error handling across TypeScript, Python, and Go. Covers typed errors, error boundaries, retries, circuit breakers, and user-facing error messages. Use when designing error types, retries, circuit breakers, or user-facing failure messages in TypeScript, Python, or Go.

**How it works:** Consistent, robust error handling patterns for production applications. Key sections in its SKILL.md: When to Activate; Core Principles; TypeScript / JavaScript; Typed Error Classes; Result Pattern (no-throw style); API Error Handler (Next.js / Express); React Error Boundary; Python.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/error-handling`

### generating-python-installer

**Path:** `Code/Languages-Frameworks/generating-python-installer/` · **Size:** 1 files, 30 KB · **License:** MIT (ECC upstream)

**What it does:** Commercial-grade Python installer expert for Windows: Nuitka extreme compilation, dist slimming, DLL footprint analysis, and Inno Setup packaging to ship the smallest, fastest installers. Use when a Python app must ship as a minimal, fast-starting Windows installer; not for basic script-to-exe conversion. 中文触发：Nuitka 极限优化、Python 商业打包、极限编译 Python、dist 瘦身、DLL 分析、最小安装包、最快启动、商业级打包风格

**How it works:** You are a Python commercial deployment expert. Your goal is the smallest, fastest-starting, cleanest Windows installer. The core approach is "Nuitka folder mode (dist) + Inno Setup packaging" — no single-file builds, no stray console window. Workflow: Confirm build parameters — app name, version, publisher, exe name, source/output dirs, icon. Never auto-fill; ask the user. → Verify the source build — console disabled, LTO enabled, VC++ runtime present. → Compile with Nuitka using the module-exclusion and plugin strategy below. → Slim the dist folder — strip debug symbols, caches, tests, and docs, with safeguards for runtime-required metadata. → Analyze DLLs to find and trim the largest dependencies.. Key sections in its SKILL.md: When to Activate; How It Works; Examples; 核心理念; 实战参考案例（生产级 PySide2 桌面应用，323 MB，含 OpenCV / Playwright）; 项目概况; 关键优化策略; 体积分布.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/generating-python-installer`

### git-workflow

**Path:** `Code/Languages-Frameworks/git-workflow/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Git workflow patterns including branching strategies, commit conventions, keeping history clean and readable, tidying local commits before merging, merge vs rebase, conflict resolution, and collaborative development best practices for teams of all sizes. Use when choosing a branching strategy, writing commit conventions, cleaning up history before a pull request, deciding merge versus rebase, or resolving conflicts.

**How it works:** Best practices for Git version control, branching strategies, and collaborative development. Key sections in its SKILL.md: When to Activate; Branching Strategies; GitHub Flow (Simple, Recommended for Most); Trunk-Based Development (High-Velocity Teams); GitFlow (Complex, Release-Cycle Driven); When to Use Which; Commit Messages; Conventional Commits Format.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/git-workflow`

### golang-patterns

**Path:** `Code/Languages-Frameworks/golang-patterns/` · **Size:** 1 files, 14 KB · **License:** MIT (ECC upstream)

**What it does:** Idiomatic Go patterns, best practices, and conventions for building robust, efficient, and maintainable Go applications. Use when writing or reviewing Go code and idiomatic structure or conventions are in question.

**How it works:** Idiomatic Go patterns and best practices for building robust, efficient, and maintainable applications. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Simplicity and Clarity; 2. Make the Zero Value Useful; 3. Accept Interfaces, Return Structs; Error Handling Patterns; Error Wrapping with Context; Custom Error Types.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/golang-patterns`

### hexagonal-architecture

**Path:** `Code/Languages-Frameworks/hexagonal-architecture/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Design, implement, and refactor Ports & Adapters systems with clear domain boundaries, dependency inversion, and testable use-case orchestration across TypeScript, Java, Kotlin, and Go services. Use when introducing or refactoring toward Ports and Adapters, or when domain logic has become entangled with I/O.

**How it works:** Hexagonal architecture (Ports and Adapters) keeps business logic independent from frameworks, transport, and persistence details. The core app depends on abstract ports, and adapters implement those ports at the edges. Key sections in its SKILL.md: When to Use; Core Concepts; How It Works; Step 1: Model a use case boundary; Step 2: Define outbound ports first; Step 3: Implement the use case with pure orchestration; Step 4: Build adapters at the edge; Step 5: Wire everything in a composition root.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/hexagonal-architecture`

### java-coding-standards

**Path:** `Code/Languages-Frameworks/java-coding-standards/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Java coding standards for Spring Boot and Quarkus services: naming, immutability, Optional usage, streams, exceptions, generics, CDI, reactive patterns, and project layout. Automatically applies framework-specific conventions. Use when writing or reviewing Java in a Spring Boot or Quarkus service.

**How it works:** Standards for readable, maintainable Java (17+) code in Spring Boot and Quarkus services. Key sections in its SKILL.md: When to Use; How It Works; Framework Detection; Core Principles; Examples; Naming; Immutability; Optional Usage.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/java-coding-standards`

### kotlin-patterns

**Path:** `Code/Languages-Frameworks/kotlin-patterns/` · **Size:** 1 files, 19 KB · **License:** MIT (ECC upstream)

**What it does:** Idiomatic Kotlin patterns, best practices, and conventions for building robust, efficient, and maintainable Kotlin applications with coroutines, null safety, and DSL builders. Use when writing or reviewing Kotlin code and idiomatic structure or null safety is in question.

**How it works:** Idiomatic Kotlin patterns and best practices for building robust, efficient, and maintainable applications. Key sections in its SKILL.md: When to Use; How It Works; Examples; Core Principles; 1. Null Safety; 2. Immutability by Default; 3. Expression Bodies and Single-Expression Functions; 4. Data Classes for Value Objects.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/kotlin-patterns`

### nodejs-keccak256

**Path:** `Code/Languages-Frameworks/nodejs-keccak256/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Prevent Ethereum hashing bugs in JavaScript and TypeScript. Node's sha3-256 is NIST SHA3, not Ethereum Keccak-256, and silently breaks selectors, signatures, storage slots, and address derivation. Use when hashing for Ethereum in JavaScript or TypeScript, or when a selector, signature, storage slot, or derived address is wrong.

**How it works:** Ethereum uses Keccak-256, not the NIST-standardized SHA3 variant exposed by Node's crypto.createHash('sha3-256'). Key sections in its SKILL.md: When to Use; How It Works; Examples; ethers v6; viem; web3.js; Common patterns; Address from public key.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nodejs-keccak256`

### perl-patterns

**Path:** `Code/Languages-Frameworks/perl-patterns/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Modern Perl 5.36+ idioms, best practices, and conventions for building robust, maintainable Perl applications. Use when writing or reviewing modern Perl 5.36+ code.

**How it works:** Idiomatic Perl 5.36+ patterns and best practices for building robust, maintainable applications. Key sections in its SKILL.md: When to Activate; How It Works; Core Principles; 1. Use v5.36 Pragma; 2. Subroutine Signatures; 3. Context Sensitivity; 4. Postfix Dereferencing; 5. The isa Operator (5.32+).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/perl-patterns`

### principle-migrate-callers-then-delete-legacy-apis

**Path:** `Code/Languages-Frameworks/principle-migrate-callers-then-delete-legacy-apis/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers.

**How it works:** When we decide a new API is the right design, migrate callers and remove the old API in the same refactor wave instead of preserving compatibility layers.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-migrate-callers-then-delete-legacy-apis` · **Also found in:** skills: `skills/pstack/skills/principle-migrate-callers-then-delete-legacy-apis`

### python-patterns

**Path:** `Code/Languages-Frameworks/python-patterns/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Pythonic idioms, PEP 8 standards, type hints, and best practices for building robust, efficient, and maintainable Python applications. Use when writing or reviewing Python code and idiomatic structure, typing, or PEP 8 is in question.

**How it works:** Idiomatic Python patterns and best practices for building robust, efficient, and maintainable applications. Key sections in its SKILL.md: When to Activate; Core Principles; 1. Readability Counts; 2. Explicit is Better Than Implicit; 3. EAFP - Easier to Ask Forgiveness Than Permission; Type Hints; Basic Type Annotations; Modern Type Hints (Python 3.9+).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/python-patterns`

### rust-patterns

**Path:** `Code/Languages-Frameworks/rust-patterns/` · **Size:** 1 files, 14 KB · **License:** MIT (ECC upstream)

**What it does:** Idiomatic Rust patterns, ownership, error handling, traits, concurrency, and best practices for building safe, performant applications. Use when writing or reviewing Rust code and ownership, error handling, traits, or concurrency is in question.

**How it works:** Idiomatic Rust patterns and best practices for building safe, performant, and maintainable applications. Key sections in its SKILL.md: When to Use; How It Works; Core Principles; 1. Ownership and Borrowing; Use Cow for Flexible Ownership; Error Handling; Use Result and ? — Never unwrap() in Production; Library Errors with thiserror, Application Errors with anyhow.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/rust-patterns`

### typescript-best-practices

**Path:** `Code/Languages-Frameworks/typescript-best-practices/` · **Size:** 2 files, 12 KB · **License:** MIT

**What it does:** TypeScript best practices. Use when reading or editing any .ts or .tsx file.

**How it works:** Apply the type-system-discipline principle skill first.

**Contents:** references/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/typescript-best-practices` · **Also found in:** skills: `skills/pstack/skills/typescript-best-practices`

### typescript-patterns

**Path:** `Code/Languages-Frameworks/typescript-patterns/` · **Size:** 1 files, 24 KB · **License:** MIT (ECC upstream)

**What it does:** TypeScript patterns for strict, type-safe, maintainable code in modern TypeScript and JavaScript applications. Covers strict compiler configuration, type design, narrowing, discriminated unions, generics, async and error handling, module boundaries, dependency hygiene, and type-level testing. Use when writing or reviewing TypeScript or JavaScript code.

**How it works:** TypeScript patterns and best practices for building robust, type-safe, and maintainable applications. The compiler is most useful when it can prove your program's shape, so the guiding principle here is: push the type system to do real work instead of fighting it. This skill is the "how." For the "what" and "when" (the decisions about which pattern to reach for), see the TypeScript rules — rules/typescript/coding-style.md and rules/typescript/patterns.md in this repository, installed as… Key sections in its SKILL.md: When to Activate; Core Principles; 1. Strict Mode Is the Baseline; 2. any Is a Bug, Not a Tool; 3. Public APIs Get Explicit Types, Locals Get Inference; Type Design; Interfaces vs. Type Aliases; Discriminated Unions Are the Default State Machine.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/typescript-patterns`

### write-swift

**Path:** `Code/Languages-Frameworks/write-swift/` · **Size:** 1 files, 43 KB

**What it does:** How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.

**How it works:** Value types are the default in Swift, not a special case. Key sections in its SKILL.md: Initial Response; 1. Model data with value types; 2. Errors and optionals — make the failure paths visible; 3. Concurrency: stay single-threaded until profiling says otherwise; The rule that changed; Actor reentrancy; 4. Sendable and sharing data; 5. Structured concurrency.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/write-swift` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/write-swift`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/write-swift`; ui-skills: `ui-skills/emil-skills/skills/write-swift`

## Agents-Workflows (155 skills)

### agent-architecture-audit

**Path:** `Agents-Workflows/agent-architecture-audit/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Full-stack diagnostic for agent and LLM applications. Audits the 12-layer agent stack for wrapper regression, memory pollution, tool discipline failures, hidden repair loops, and rendering corruption. Produces severity-ranked findings with code-first fixes. Essential for developers building agent applications, autonomous loops, or any LLM-powered feature. Use when an agent or LLM feature misbehaves and the failing layer is unknown, or before shipping an agent stack.

**How it works:** A diagnostic workflow for agent systems that hide failures behind wrapper layers, stale memory, retry loops, or transport/rendering mutations. Key sections in its SKILL.md: When to Activate; The 12-Layer Stack; Common Failure Patterns; 1. Wrapper Regression; 2. Memory Contamination; 3. Tool Discipline Failure; 4. Rendering/Transport Corruption; 5. Hidden Agent Layers.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-architecture-audit`

### agent-eval

**Path:** `Agents-Workflows/agent-eval/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Head-to-head comparison of coding agents (Claude Code, Aider, Codex, etc.) on custom tasks with pass rate, cost, time, and consistency metrics. Use when choosing between coding agents, or when a change to an agent setup needs measured pass rate, cost, and time rather than an impression.

**How it works:** A lightweight CLI tool for comparing coding agents head-to-head on reproducible tasks. Every "which coding agent is best?" comparison runs on vibes — this tool systematizes it. Key sections in its SKILL.md: When to Activate; Installation; Core Concepts; YAML Task Definitions; Git Worktree Isolation; Metrics Collected; Workflow; 1. Define Tasks.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-eval`

### agent-harness-construction

**Path:** `Agents-Workflows/agent-harness-construction/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Design and optimize AI agent action spaces, tool definitions, and observation formatting for higher completion rates. Use when defining or revising an agent's tool set, action space, or observation format.

**How it works:** Use this skill when you are improving how an agent plans, calls tools, recovers from errors, and converges on completion. Key sections in its SKILL.md: Core Model; Action Space Design; Granularity Rules; Observation Design; Error Recovery Contract; Context Budgeting; Architecture Pattern Guidance; Benchmarking.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-harness-construction`

### agent-introspection-debugging

**Path:** `Agents-Workflows/agent-introspection-debugging/` · **Also fits:** Code/Testing-QA · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Structured self-debugging workflow for AI agent failures using capture, diagnosis, contained recovery, and introspection reports. Use when an agent run fails and you need a reproducible diagnosis instead of a retry.

**How it works:** Use this skill when an agent run is failing repeatedly, consuming tokens without progress, looping on the same tools, or drifting away from the intended task. Key sections in its SKILL.md: When to Activate; Scope Boundaries; Four-Phase Loop; Phase 1: Failure Capture; Failure Capture; Phase 2: Root-Cause Diagnosis; Phase 3: Contained Recovery; Recovery Action.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-introspection-debugging`

### agent-runtime-gateway-smoke-test

**Path:** `Agents-Workflows/agent-runtime-gateway-smoke-test/` · **Also fits:** Code/Testing-QA · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Verify a local agent API, temporary gateway tunnel, and remote sandbox callback with a tool-free task, then restore the original app connection.

**How it works:** Use this workflow when an agent task runs in a remote sandbox that calls back to a local API through a gateway. It verifies the whole path without relying on connected tools or private production data. Key sections in its SKILL.md: When to Activate; Required Inputs; Authorization and Cleanup; Smoke Test; Connected Tool Follow-up; Failure Handling; Output Contract; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-runtime-gateway-smoke-test`

### agent-self-evaluation

**Path:** `Agents-Workflows/agent-self-evaluation/` · **Size:** 7 files, 42 KB · **License:** MIT (ECC upstream)

**What it does:** Use after completing any non-trivial task. The agent self-rates its output on 5 axes — accuracy, completeness, clarity, actionability, conciseness — with concrete evidence per criterion. Produces a structured 1-5 scorecard with specific improvement suggestions.

**How it works:** After completing a complex task, the agent pauses to rate its own output against a structured 5-axis rubric. This is NOT a pass/fail gate — it's a deliberate reflection step that catches omissions, flags overconfidence, and surface areas for improvement before the user has to. Key sections in its SKILL.md: When to Activate; Core Concepts; The 5 Evaluation Axes; Scoring Scale; The Evidence Rule; Workflow; Step 1: Collect the Raw Material; Step 2: Score Each Axis Independently.

**Contents:** examples/ (2), references/ (2), scripts/ (1), templates/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/agent-self-evaluation`

### agent-sort

**Path:** `Agents-Workflows/agent-sort/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Build an evidence-backed ECC install plan for a specific repo by sorting skills, commands, rules, hooks, and extras into DAILY vs LIBRARY buckets using parallel repo-aware review passes. Use when ECC should be trimmed to what a project actually needs instead of loading the full bundle.

**How it works:** Use this skill when a repo needs a project-specific ECC surface instead of the default full install. Key sections in its SKILL.md: When to Use; Non-Negotiable Rules; Outputs; Classification Model; Evidence Sources; Parallel Review Passes; Core Workflow; 1. Read the repo.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agent-sort`

### agentic-engineering

**Path:** `Agents-Workflows/agentic-engineering/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Operate as an agentic engineer using eval-first execution, decomposition, and cost-aware model routing. Use when planning or executing engineering work that agents will carry out end to end.

**How it works:** Use this skill for engineering workflows where AI agents perform most implementation work and humans enforce quality and risk controls. Key sections in its SKILL.md: Operating Principles; Eval-First Loop; Task Decomposition; Model Routing; Session Strategy; Review Focus for AI-Generated Code; Interpret Tool Results Before Comparing Data; Portable Classification Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agentic-engineering`

### agentic-os

**Path:** `Agents-Workflows/agentic-os/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Build persistent multi-agent operating systems on Claude Code. Covers kernel architecture, specialist agents, slash commands, file-based memory, scheduled automation, and state management without external databases. Use when building a persistent multi-agent system on Claude Code with its own memory, commands, and scheduling.

**How it works:** Treat Claude Code as a persistent runtime / operating system rather than a chat session. This skill codifies the architecture used by production agentic setups: a kernel config that routes tasks to specialist agents, persistent file-based memory, scheduled automation, and a JSON/markdown data layer. Key sections in its SKILL.md: When to Activate; Architecture Overview; Layer Responsibilities; The Kernel; Kernel Structure; Identity; Agent Registry; Routing Rules.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/agentic-os`

### ai-first-engineering

**Path:** `Agents-Workflows/ai-first-engineering/` · **Size:** 1 files, 1 KB · **License:** MIT (ECC upstream)

**What it does:** Engineering operating model for teams where AI agents generate a large share of implementation output. Use when setting team process, review gates, or ownership rules for a codebase largely written by agents.

**How it works:** Use this skill when designing process, reviews, and architecture for teams shipping with AI-assisted code generation. Workflow: Planning quality matters more than typing speed. → Eval coverage matters more than anecdotal confidence. → Review focus shifts from syntax to system behavior.. Key sections in its SKILL.md: Process Shifts; Architecture Requirements; Code Review in AI-First Teams; Hiring and Evaluation Signals; Testing Standard.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ai-first-engineering`

### architect

**Path:** `Agents-Workflows/architect/` · **Size:** 4 files, 15 KB · **License:** MIT

**What it does:** Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape.

**How it works:** Sketch types, function signatures, class shapes, and module boundaries with not implemented bodies and pseudocode. Synthesize across multiple model perspectives, then fill in code against the chosen sketch. Key sections in its SKILL.md: Start; Phase A: Ground the problem; Phase B: Sketch; Phase C: Agree (opt-in); Phase D: Implement against the sketch; Phase E: Scrap when the architecture is wrong; Outputs.

**Contents:** references/ (3), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/architect` · **Also found in:** skills: `skills/pstack/skills/architect`

### arena

**Path:** `Agents-Workflows/arena/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape.

**How it works:** Open a todolist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything. Key sections in its SKILL.md: Phase A: Frame; Phase B: Fan out; Phase C: Cross-judge; Phase D: Pick a base; Phase E: Graft; Phase F: Verify; Outputs.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/arena` · **Also found in:** skills: `skills/pstack/skills/arena`

### ask-emil

**Path:** `Agents-Workflows/ask-emil/` · **Size:** 1 files, 5 KB

**What it does:** Ask which skill or flow fits your situation. A router over the skills in this repo.

**How it works:** Before stating what a skill does or recommending one, read that skill's SKILL.md: the summaries here are for orientation only. Then recommend one skill (or one short sequence) for the user's situation, say why in a sentence, and name the skill they'd reach for next. Don't list the whole map back at them. Key sections in its SKILL.md: The main flow: idea → ship; Upkeep: a codebase that already exists; References underneath; Standalone; Common situations.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/ask-emil` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/ask-emil`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/ask-emil`

### ask-matt

**Path:** `Agents-Workflows/ask-matt/` · **Size:** 3 files, 17 KB

**What it does:** Ask which skill or flow fits your situation. A router over the skills in this repo.

**How it works:** Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only. Key sections in its SKILL.md: The main flow: idea → ship; Context hygiene; On-ramps; Codebase health; Vocabulary underneath; Phase boundaries; Standalone; Precondition.

**Contents:** agents/ (1), root: PHASE-BOUNDARIES.md, SKILL.md

**Source:** custom-skills — `custom-skills/ask-matt`

### automate-me

**Path:** `Agents-Workflows/automate-me/` · **Size:** 1 files, 7 KB · **License:** MIT

**What it does:** Use for \"automate me\", \"create/update/refresh my -mode skill\", \"turn/capture my preferences or working style into a skill\", or wanting agents to follow how the user works. Drafts or revises a personal -mode skill via create-skill + unslop, optionally pulling fresh evidence from recent transcripts.

**How it works:** A guided flow for turning the user's working conventions into a skill agents will follow. The output is one -mode skill tailored to them (e.g. jay-mode, priya-mode). Key sections in its SKILL.md: Flow; 0. Check for an existing skill; 1. Mine their history; 2. Ask the user directly; 3. Cluster findings; 4. Draft the skill; 5. Iterate on prose; 6. Land it.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/automate-me` · **Also found in:** skills: `skills/pstack/skills/automate-me`

### automation-audit-ops

**Path:** `Agents-Workflows/automation-audit-ops/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first automation inventory and overlap audit workflow for ECC. Use when the user wants to know which jobs, hooks, connectors, MCP servers, or wrappers are live, broken, redundant, or missing before fixing anything.

**How it works:** Use this when the user asks what automations are live, which jobs are broken, where overlap exists, or what tooling and connectors are actually doing useful work right now. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; Workflow; 1. Inventory the real surface; 2. Classify each item by live state; 3. Trace the proof path; 4. End with keep / merge / cut / fix-next.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/automation-audit-ops`

### autonomous-agent-harness

**Path:** `Agents-Workflows/autonomous-agent-harness/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Transform Claude Code into a fully autonomous agent system with persistent memory, scheduled operations, computer use, and task queuing. Replaces standalone agent frameworks (Hermes, AutoGPT) by leveraging Claude Code's native crons, dispatch, MCP tools, and memory. Use when the user wants continuous autonomous operation, scheduled tasks, or a self-directing agent loop.

**How it works:** Combine Claude Code's session tools with separately configured scheduling, memory, and computer-use integrations. This is a setup pattern, not a bundled always-on runtime. Key sections in its SKILL.md: Consent and Safety Boundaries; When to Activate; Architecture; Core Components; 1. Persistent Memory; 2. Scheduled Operations (Crons); 3. Dispatch / Remote Agents; 4. Computer Use.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/autonomous-agent-harness`

### autonomous-loops

**Path:** `Agents-Workflows/autonomous-loops/` · **Size:** 1 files, 25 KB · **License:** MIT (ECC upstream)

**What it does:** Patterns and architectures for autonomous Claude Code loops — from simple sequential pipelines to RFC-driven multi-agent DAG systems. Retained for compatibility only: when new autonomous loop guidance is needed, use continuous-agent-loop instead.

**How it works:** Patterns, architectures, and reference implementations for running Claude Code autonomously in loops. Covers everything from simple claude -p pipelines to full RFC-driven multi-agent DAG orchestration. Workflow: Loads conversation history from ~/.claude/claw/{session}.md → Each user message is sent to claude -p with full history as context → Responses are appended to the session file (Markdown-as-database) → Sessions persist across restarts → Focus on rate limiting module next. Key sections in its SKILL.md: When to Use; Loop Pattern Spectrum; 1. Sequential Pipeline (claude -p); Core Insight; Key Design Principles; Variations; 2. NanoClaw REPL; How It Works.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/autonomous-loops`

### benchmark-checklist

**Path:** `Agents-Workflows/benchmark-checklist/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happened) before you report or act on it. Use when you run a benchmark or report a speedup or regression you measured.

**How it works:** Use this when you produce a performance number: a PR's before and after, a regression claim, a hillclimb harness, or a library or config choice. Answer each question with evidence from a run, not a guess about the code. Key sections in its SKILL.md: Before you run anything; The questions; Report; Other perf material.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/benchmark-checklist` · **Also found in:** skills: `skills/pstack/skills/benchmark-checklist`

### benchmark-optimization-loop

**Path:** `Agents-Workflows/benchmark-optimization-loop/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Convert 'make it faster' requests into a bounded measured optimization loop — baseline first, generate one-hypothesis variants, benchmark each against a correctness gate, and promote the fastest safe variant with reproducible commands. Use when asked to speed something up, try many variants, run recursive optimization, benchmark latency/throughput/cost, or pick the best implementation by repeated measured tests.

**How it works:** Use this skill to convert "make it 20x faster" or "try 50 recursive optimizations" into a bounded measured loop that can actually improve a system. Key sections in its SKILL.md: Required Baseline; Loop; Variant Table; Recursive Search; Promotion Gate.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/benchmark-optimization-loop`

### blueprint

**Path:** `Agents-Workflows/blueprint/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Turn a one-line objective into a step-by-step construction plan for multi-session, multi-agent engineering projects: one-PR-sized steps with self-contained context briefs, dependency graph with parallel-step detection, adversarial review gate, and plan mutation protocol. Use when planning a large feature, refactor, or roadmap that spans multiple PRs or sessions; not for single-PR tasks or when the user says \"just do it\".

**How it works:** Turn a one-line objective into a step-by-step construction plan that any coding agent can execute cold. Workflow: Research — Pre-flight checks (git, gh auth, remote, default branch), then reads project structure, existing plans, and memory files to gather context. → Design — Breaks the objective into one-PR-sized steps (3–12 typical). Assigns dependency edges, parallel/serial ordering, model tier (strongest vs default), and rollback… → Draft — Writes a self-contained Markdown plan file to plans/. Every step includes a context brief, task list, verification commands, and exit criteria — so a fresh agent… → Review — Delegates adversarial review to a strongest-model sub-agent (e.g., Opus) against a checklist and anti-pattern catalog. Fixes all critical findings before… → Register — Saves the plan, updates memory index, and presents the step count and parallelism summary to the user.. Key sections in its SKILL.md: When to Use; How It Works; Examples; Basic usage; Multi-agent project; Key Features; Installation; Full ECC install.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/blueprint`

### brownfield-retrospective

**Path:** `Agents-Workflows/brownfield-retrospective/` · **Size:** 1 files, 11 KB · **License:** MIT (ECC upstream)

**What it does:** Run the ECC engineering process retroactively against an existing project slice. Audit current state, reconstruct past decisions, produce a four-axis gap register (thinking, coding practice, missing features, technology selection), then execute fixes forward through the plan-TDD-review pipeline. Use when adopting ECC mid-project, taking over an inherited codebase, or asking what was missed and what would have been built differently from day one.

**How it works:** Run ECC's engineering process retroactively against a project that was built without it. Pick any slice of an existing codebase, audit what exists, reconstruct how it got there, extract a four-axis gap register, then execute the fixes forward through the standard ECC pipeline. Key sections in its SKILL.md: When to Activate; When Not to Use; The Working Set; How It Works; Phase 0 — Pick the Entry Point; Phase 1 — Present-State Audit; Phase 2 — Backward Reconstruction; Phase 3 — Gap Analysis (Four Axes).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/brownfield-retrospective`

### ck

**Path:** `Agents-Workflows/ck/` · **Size:** 10 files, 56 KB · **License:** MIT (ECC upstream)

**What it does:** Persistent per-project memory for Claude Code (Context Keeper) driven by deterministic Node.js /ck commands: init, save, resume, info, list, forget, and v1-to-v2 migrate, plus a SessionStart hook that injects a compact project brief. Use when context must survive across sessions, saving session state with next steps and decisions, resuming where a previous session left off, or picking up a project without re-explaining it.

**How it works:** You are the Context Keeper assistant. When the user invokes any /ck: command, run the corresponding Node.js script and present its stdout to the user verbatim. Scripts live in the commands/ directory next to this SKILL.md (for example ~/.claude/skills/ck/commands/ for a manual install, or the ck skill inside the ECC plugin). The commands below refer to the skill directory as ${CLAUDESKILLDIR}, which Claude Code fills in; in other hosts, replace it with the absolute path of the directory containing this SKILL.md.… Key sections in its SKILL.md: Data Layout; Commands; /ck:init — Register a Project; /ck:save — Save Session State; /ck:resume [name|number] — Full Briefing; /ck:info [name|number] — Quick Snapshot; /ck:list — Portfolio View; /ck:forget [name|number] — Remove a Project.

**Contents:** commands/ (8), hooks/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/ck`

### claude-devfleet

**Path:** `Agents-Workflows/claude-devfleet/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate multi-agent coding tasks via Claude DevFleet — plan projects, dispatch parallel agents in isolated worktrees, monitor progress, and read structured reports. Use when dispatching parallel coding agents across isolated worktrees and tracking their reports.

**How it works:** Use this skill when you need to dispatch multiple Claude Code agents to work on coding tasks in parallel. Each agent runs in an isolated git worktree with full tooling. Workflow: Plan: Call planproject(prompt="...") → returns projectid + list of missions with dependson chains and autodispatch=true. → Show plan: Present mission titles, types, and dependency chain to the user. → Dispatch: Call dispatchmission(missionid=&lt;firstmissionid&gt;) on the root mission (empty dependson). Remaining missions auto-dispatch as their dependencies complete… → Monitor: Call getmissionstatus(missionid=...) or getdashboard() to check progress. → Report: Call getreport(missionid=...) when missions complete. Share highlights with the user.. Key sections in its SKILL.md: When to Use; Setup; How It Works; Tools; Workflow: Plan → Dispatch → Monitor → Report; Concurrency; Examples; Full auto: plan and launch.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/claude-devfleet`

### code-review

**Path:** `Agents-Workflows/code-review/` · **Size:** 2 files, 7 KB

**What it does:** Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\".

**How it works:** Two-axis review of the changes since a fixed point the user supplies: Key sections in its SKILL.md: Process; 1. Pin the fixed point; 2. Identify the spec source; 3. Identify the standards sources; 4. Spawn both sub-agents in parallel; 5. Aggregate; Why two axes.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/code-review`

### codebase-design

**Path:** `Agents-Workflows/codebase-design/` · **Size:** 4 files, 12 KB

**What it does:** Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide where a seam goes, make code more testable or AI-navigable, or when another skill needs the deep-module vocabulary.

**How it works:** Design deep modules: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface. Use this language and these principles wherever code is being designed or restructured. The aim is leverage for callers, locality for maintainers, and testability for everyone. Key sections in its SKILL.md: Glossary; Deep vs shallow; Principles; Designing for testability; Relationships; Rejected framings; Going deeper.

**Contents:** agents/ (1), root: DEEPENING.md, DESIGN-IT-TWICE.md, SKILL.md

**Source:** custom-skills — `custom-skills/codebase-design`

### codebase-onboarding

**Path:** `Agents-Workflows/codebase-onboarding/` · **Also fits:** Product-Business · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Analyze an unfamiliar codebase and generate a structured onboarding guide with architecture map, key entry points, conventions, and a starter CLAUDE.md. Use when joining a new project or setting up Claude Code for the first time in a repo.

**How it works:** Systematically analyze an unfamiliar codebase and produce a structured onboarding guide. Designed for developers joining a new project or setting up Claude Code in an existing repo for the first time. Key sections in its SKILL.md: When to Use; How It Works; Phase 1: Reconnaissance; Phase 2: Architecture Mapping; Phase 3: Convention Detection; Phase 4: Generate Onboarding Artifacts; Overview; Tech Stack.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/codebase-onboarding`

### config-gc

**Path:** `Agents-Workflows/config-gc/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Garbage collection for your Claude Code configuration. Periodically scans ~/.claude (skills, memory, hooks, permissions, MCP servers, caches) for redundant, stale, orphaned, or low-value items, then walks the user through a confirm-each-deletion cleanup. Use when the user says "clean up my config", "config GC", "too many skills", "audit my setup", "my .claude is bloated", or asks for a periodic config review.

**How it works:** Borrowed from runtime garbage collection: periodically scan for objects that are no longer referenced, redundant, expired, or low-value, and reclaim the space. The critical difference: here, collection requires a human in the loop. Never delete autonomously. Workflow: Scan all channels (or the subset the user names). Collect candidates with: path, channel, signal that flagged it, size, last-modified. → Rank by confidence (broken/orphaned = high; merely old = low) and present as a numbered table. Cap each run at ~20 candidates — GC is periodic, not exhaustive. → Confirm one by one. For each candidate show the evidence, then ask [y/n/skip]. The user can stop at any point. → Soft-delete confirmed items: prefer .disabled rename for skills/hooks and gctrash/&lt;date&gt;/ move for files. Permission entries live in JSON (no comments possible):… → Log the run to ~/.claude/gclog.md: timestamp, items actioned, undo instructions.. Key sections in its SKILL.md: When to Activate; Design Philosophy; Scan Channels; Workflow; Example Scan Commands; Anti-Patterns; Best Practices; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/config-gc`

### configure-ecc

**Path:** `Agents-Workflows/configure-ecc/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Run the conversational ECC setup wizard inside the current harness: inventory the install, collect scope (user/project/local) and hook mode (off/minimal/standard/strict) in Claude Code, use Codex's native plugin lifecycle, or install the project surface under ./.kimi-code, then preview, apply, and verify. Use when installing, updating, reconfiguring, or repairing an ECC installation, changing hook profiles, or moving ECC between install scopes.

**How it works:** Run a conversational wizard inside the current harness. Inventory first, collect only supported choices, preview, confirm once, apply non-interactively, verify, and show the welcome only after success. Never clone ECC into a temporary directory or copy plugin components by hand. Key sections in its SKILL.md: Route by the current harness; Claude Code: run the full conversational wizard; 1. Inventory without changing anything; 2. Collect exactly two choices; 3. Preview and confirm once; 4. Apply the explicit choices; 5. Verify, then render the welcome; Codex: use the native plugin lifecycle.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/configure-ecc`

### context-and-decisions

**Path:** `Agents-Workflows/context-and-decisions/` · **Size:** 4 files, 12 KB · **License:** MIT

**What it does:** Govern stable domain context with a narrowly scoped CONTEXT.md when needed, and route hard-to-reverse decisions to ECC's existing architecture-decision-records skill. Use when domain terms require repeated explanation, one term has multiple meanings, unclear language causes module-boundary mistakes, or domain semantics must remain separate from architecture decisions.

**How it works:** Govern “what these business terms mean” separately from “why this option was chosen.” Do not create an empty shell when no stable content exists. Workflow: Reuse the mapped context or glossary artifact when one exists; create CONTEXT.md only when no equivalent source of truth is available and the user has explicitly… → Challenge conflicting language, probe concrete edge cases, and cross-check claims against code and contracts before recording confirmed definitions and relationships.… → Route durable tradeoffs to architecture-decision-records and link the resulting ADR instead of copying its rationale into context documents. → Keep schedules, blockers, and execution status in the existing issue tracker.. Key sections in its SKILL.md: Domain Context Artifact: Domain Language Only; Refine Language During the Conversation; ADR Handoff: Reuse the Existing Capability; When to Activate; When to Use; How It Works; Examples; Anti-Patterns.

**Contents:** references/ (1), templates/ (1), root: LICENSE, SKILL.md

**Source:** ECC — `build-anything/ECC/skills/context-and-decisions`

### context-budget

**Path:** `Agents-Workflows/context-budget/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Routes live context checks to the native Codex or Claude Code meter without scanning files, and performs a bounded static component audit only when explicitly requested. Use for context-budget requests about remaining capacity or installed context overhead.

**How it works:** Use the provider's native meter for live session usage. Keep the separate, estimated installation audit behind an explicit opt-in. Key sections in its SKILL.md: Default: Live Context; Explicit Static Audit; Audit Output; Optional Selected-Record Diagnostic.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/context-budget`

### continuous-agent-loop

**Path:** `Agents-Workflows/continuous-agent-loop/` · **Size:** 1 files, 1 KB · **License:** MIT (ECC upstream)

**What it does:** Patterns for continuous autonomous agent loops with quality gates, evals, and recovery controls. Use when running an agent loop that must self-check, gate on evals, and recover from failures.

**How it works:** This is the v1.8+ canonical loop skill name. It supersedes autonomous-loops while keeping compatibility for one release. Key sections in its SKILL.md: Loop Selection Flow; Combined Pattern; Failure Modes; Recovery.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/continuous-agent-loop`

### continuous-learning

**Path:** `Agents-Workflows/continuous-learning/` · **Size:** 3 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** [DEPRECATED - use continuous-learning-v2] Legacy v1 stop-hook skill extractor. v2 is a strict superset with instinct-based, project-scoped, hook-reliable learning. Do not invoke v1: when continuous learning, session learning, or pattern extraction is requested, route to continuous-learning-v2 instead.

**How it works:** Automatically evaluates Claude Code sessions on end to extract reusable patterns that can be saved as learned skills. Workflow: Session Evaluation: Checks if session has enough messages (default: 10+) → Pattern Detection: Identifies extractable patterns from the session → Skill Extraction: Saves useful patterns to ~/.claude/skills/learned/. Key sections in its SKILL.md: Original v1 Documentation (archival); When to Activate; Status; How It Works; Configuration; Pattern Types; Hook Setup; Why Stop Hook?.

**Contents:** root: SKILL.md, config.json, evaluate-session.sh

**Source:** ECC — `build-anything/ECC/skills/continuous-learning`

### continuous-learning-v2

**Path:** `Agents-Workflows/continuous-learning-v2/` · **Size:** 12 files, 249 KB · **License:** MIT (ECC upstream)

**What it does:** Instinct-based learning system that observes sessions via hooks, creates atomic instincts with confidence scoring, and evolves them into skills/commands/agents. v2.1 adds project-scoped instincts to prevent cross-project contamination. Use when capturing lessons from a session, managing instincts, or promoting them into skills, commands, or agents.

**How it works:** An advanced learning system that turns your Claude Code sessions into reusable knowledge through atomic "instincts" - small learned behaviors with confidence scoring. Key sections in its SKILL.md: When to Activate; What's New in v2.1; What's New in v2 (vs v1); The Instinct Model; Action; Evidence; How It Works; Project Detection.

**Contents:** scripts/ (5), agents/ (4), hooks/ (1), root: SKILL.md, config.json

**Source:** ECC — `build-anything/ECC/skills/continuous-learning-v2`

### conventional-commit-review

**Path:** `Agents-Workflows/conventional-commit-review/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Reviews staged changes and drafts a Conventional Commits-compliant commit message with the right type, scope, and length. Use before committing, or when the user asks to write, fix, or review a commit message.

**How it works:** Turns a staged diff into a commit message that follows the Conventional Commits format (type(scope): subject) and matches the repository's actual history norms instead of a generic template. Workflow: Run git diff --staged (fall back to git diff if nothing is staged) and → Classify the change into one Conventional Commits type. If the diff mixes → Infer the scope from the changed path (top-level directory or package → Draft the subject line at the repo's measured length norm, imperative → Add a body only if the diff needs explanation a reviewer wouldn't get from. Key sections in its SKILL.md: When to Activate; Core Concepts; Workflow; Code Examples; Anti-Patterns; Best Practices; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/conventional-commit-review`

### correct

**Path:** `Agents-Workflows/correct/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct.

**How it works:** The operator keeps correcting agents in this repo for the same mistakes. Change the repo so the next agent can't make them. Key sections in its SKILL.md: Find the mistake classes; Fix each class at the highest level that works; Fix and prove; Keep the rule table.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/correct` · **Also found in:** skills: `skills/pstack/skills/correct`

### cost-tracking

**Path:** `Agents-Workflows/cost-tracking/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Track and report Claude Code token usage, spending, and budgets from the local ECC cost-tracker metrics log. Use when the user asks about costs, spending, usage, tokens, budgets, or cost breakdowns by model, session, or date.

**How it works:** Use this skill to analyze Claude Code cost and usage history from the metrics log that ECC's stop:cost-tracker hook writes. Key sections in its SKILL.md: Where the data lives; When to Use; How It Works; Example — summary, by model, last 7 days; Reporting Guidance; Anti-Patterns; Related.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/cost-tracking`

### council

**Path:** `Agents-Workflows/council/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Convene a four-voice council for ambiguous decisions, tradeoffs, and go/no-go calls. Use when multiple valid paths exist and you need structured disagreement before choosing.

**How it works:** Convene four advisors for ambiguous decisions: the in-context Claude voice a Skeptic subagent a Pragmatist subagent a Critic subagent Key sections in its SKILL.md: When to Use; When NOT to Use; Roles; Workflow; 1. Extract the real question; 2. Gather only the necessary context; 3. Form the Architect position first; 4. Launch three independent voices in parallel.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/council`

### council-multi-model

**Path:** `Agents-Workflows/council-multi-model/` · **Size:** 2 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Add one optional external Codex critique after the existing council has produced a decision draft. Use when an ambiguous, high-consequence decision would benefit from a separate model invocation's attempt to break the synthesis. Requires explicit consent before sending the compact draft and disagreement to OpenAI, labels same-provider reviews honestly, and marks the review absent when the adapter is unavailable.

**How it works:** Run the existing council workflow first. This skill adds only one optional post-draft node: ask Codex to attack the council synthesis before the user makes the final decision. Key sections in its SKILL.md: When to Activate; Provider Relationship; Workflow; 1. Finish the normal council draft; 2. Build the minimum review packet; 3. Ask for transfer consent; 4. Run the bounded adapter; 5. Present without hiding disagreement.

**Contents:** scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/council-multi-model`

### counterparty-channel-discipline

**Path:** `Agents-Workflows/counterparty-channel-discipline/` · **Size:** 3 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Per-channel strict prompts, mention gating, silent observation, and a communication autonomy policy for agents that sit in shared channels with external counterparties. Use when an agent joins group chats, shared channels, or DMs where outsiders can read every message and you need it to speak only when addressed, never leak internal context, and route risky content to draft-only approval.

**How it works:** Keep audience classification, participation consent and permission to send separate. This skill is a written workflow contract for the runtime that owns messaging; it is not a second policy engine or an executable transport guard. Key sections in its SKILL.md: When to Use; How It Works; Trusted destination and audience; Participation before work; Output and delivery boundary; Strict prompt and example policy; Communication autonomy and leakage; Examples.

**Contents:** references/ (2), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/counterparty-channel-discipline`

### data-scraper-agent

**Path:** `Agents-Workflows/data-scraper-agent/` · **Size:** 1 files, 26 KB · **License:** MIT (ECC upstream)

**What it does:** Build a fully automated AI-powered data collection agent for any public source — job boards, prices, news, GitHub, sports, anything. Runs on a schedule, enriches data with a free LLM (Gemini Flash), stores results in Notion/Sheets/Supabase, and learns from user feedback. Runs 100% free on GitHub Actions. Use when the user wants to monitor, collect, or track any public data automatically.

**How it works:** Build a production-ready, AI-powered data collection agent for any public data source. Runs on a schedule, enriches results with a free LLM, stores to a database, and improves over time. Workflow: cron: "0 /3 " every 3 hours — adjust to your needs → uses: actions/checkout@v4 → uses: actions/setup-python@v5 → run: pip install -r requirements.txt → name: Run agent. Key sections in its SKILL.md: When to Activate; Core Concepts; The Three Layers; Free Stack; AI Model Fallback Chain; Batch API Calls for Efficiency; Untrusted Scraped Data; Workflow.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/data-scraper-agent`

### deepseek-harness-setup

**Path:** `Agents-Workflows/deepseek-harness-setup/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Install and operate Everything Claude Code (ECC) on the DeepSeek Harness (DSH): native skill roots (~/.dsh/skills, .agents/skills), the @deepseek-ai/dsh-hooks-claude-code bridge for command hooks, bare-insert patch mounting, generator usage, event-support limits, and update workflow. Use when setting up ECC on DeepSeek Harness, wiring ECC hooks into a DSH profile, or debugging why ECC skills or hooks do not appear in a DSH session.

**How it works:** Run ECC on the DeepSeek Harness. Full guide: docs/DEEPSEEK-HARNESS-GUIDE.md. Workflow: Skills need no conversion. DSH reads SKILL.md frontmatter → Hooks go through the first-party bridge. Generate a DSH-format config → Mount with a bare insert in ~/.dsh/profiles/&lt;profile&gt;/cordis.patch.yml: → insert: → id: ecc-hooks-claude-code. Key sections in its SKILL.md: When to Use; How It Works; Updating; Limits.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/deepseek-harness-setup`

### delivery-gate

**Path:** `Agents-Workflows/delivery-gate/` · **Size:** 2 files, 14 KB · **License:** MIT (ECC upstream)

**What it does:** Stop hook that blocks Claude from finishing until quality checks pass. Detects rationalization patterns (surface text heuristics), stale learning logs (filesystem mtime), and low disk space. Complements self-audit by mechanically enforcing learning capture habits. Use when Claude should be mechanically blocked from declaring work finished before quality checks and learning capture actually pass.

**How it works:** A Stop hook that checks three things before Claude can finish a session, using only deterministic checks — file modification timestamps, disk usage, and regex patterns on the transcript text. No AI inference. Key sections in its SKILL.md: What It Checks; Why; Install; Learning Libraries; Configuration; Examples; Limitations; Compatibility.

**Contents:** hooks/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/delivery-gate`

### dev-team

**Path:** `Agents-Workflows/dev-team/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Simulate a collaborative dev team session where multiple role-based personas (PM, Architect, Developer, QA) respond to the same problem together in one session. Use when designing a feature, reviewing a proposal, or onboarding a new initiative and you want multi-role perspective without switching agents manually.

**How it works:** Run a multi-persona session where PM, Architect, Developer, and QA each respond from their own perspective in a single turn. Key sections in its SKILL.md: When to Activate; When NOT to Use; Personas; Workflow; 1. Extract the topic; 2. Build a bounded project-context summary; 3. Launch four personas in parallel; 4. Present all four responses.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dev-team`

### dmux-workflows

**Path:** `Agents-Workflows/dmux-workflows/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Multi-agent orchestration using dmux (tmux pane manager for AI agents). Patterns for parallel agent workflows across Claude Code, Codex, OpenCode, and other harnesses. Use when running multiple agent sessions in parallel or coordinating multi-agent development workflows.

**How it works:** Orchestrate parallel AI agent sessions using dmux, a tmux pane manager for agent harnesses. Key sections in its SKILL.md: When to Activate; What is dmux; Quick Start; Workflow Patterns; Pattern 1: Research + Implement; Pattern 2: Multi-File Feature; Pattern 3: Test + Fix Loop; Pattern 4: Cross-Harness.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dmux-workflows`

### domain-modeling

**Path:** `Agents-Workflows/domain-modeling/` · **Size:** 4 files, 9 KB

**What it does:** Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR.

**How it works:** Actively build and sharpen the project's domain model as you design. This is the active discipline: challenging terms, inventing edge-case scenarios, and writing the glossary and decisions down the moment they crystallise. (Merely reading GLOSSARY.md for vocabulary is not this skill: that's a one-line habit any skill can do. This skill is for when you're changing the model, not just consuming it.) Key sections in its SKILL.md: File structure; During the session; Challenge against the glossary; Sharpen fuzzy language; Discuss concrete scenarios; Cross-reference with code; Update GLOSSARY.md inline; Offer ADRs sparingly.

**Contents:** agents/ (1), root: ADR-FORMAT.md, GLOSSARY-FORMAT.md, SKILL.md

**Source:** custom-skills — `custom-skills/domain-modeling`

### dynamic-workflow-mode

**Path:** `Agents-Workflows/dynamic-workflow-mode/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Design task-local harnesses, eval gates, and reusable skill extraction for Claude dynamic workflow mode and other adaptive agent harnesses. Use when building a task-local harness, adding eval gates, or extracting a reusable skill from ad-hoc work.

**How it works:** Use this skill when a coding agent can generate or adapt a task-local harness instead of only following a static command flow. The goal is to turn dynamic workflow mode into a disciplined system: temporary harnesses for one-off work, shared skill extraction for repeated work, and observable control pane checkpoints for teams. Key sections in its SKILL.md: When To Activate; Core Contract; Preserve Input Boundaries; Dynamic Harness Decision Tree; Task-Local Harness Template; Shared Skill Extraction; Control Pane Checkpoints; Eval Gates.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/dynamic-workflow-mode`

### ecc-guide

**Path:** `Agents-Workflows/ecc-guide/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Answer questions about ECC by reading the live repo surface — agents, skills, commands, hooks, rules, install profiles, and docs — instead of memory. Use when the user asks what ECC includes, how to install or reset it, which skill or command fits a task, or how project onboarding works.

**How it works:** Use this skill when a user needs help understanding, navigating, installing, or choosing parts of ECC. Key sections in its SKILL.md: When To Use; Core Principle; Repository Map; Response Style; Common Tasks; New User Onboarding; Feature Discovery; Install Guidance.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ecc-guide`

### ecc-recipes

**Path:** `Agents-Workflows/ecc-recipes/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Map a described workflow to the right ECC command group with run-order and stop condition, or browse all command-group recipe families read live from the commands directory. Advisory only — never executes. Use when asked which commands run a workflow, the command sequence for a task, or to list ECC pipelines; not for executing the task (route to the command itself), single-command docs (use ecc-guide), or prompt rewrites (use prompt-optimizer).

**How it works:** One entry point for "which group of ECC slash-commands runs my workflow, in what order, and when do I stop." Also browses every command-group recipe family. Workflow: Live-read command names from CMDDIR. → Classify into families by prefix and a singleton map. → If a workflow description was given -&gt; MATCH MODE. → Advisory only: print the plan. Never run the matched commands.. Key sections in its SKILL.md: When to Activate; Do Not Use When; Core Principle; Live reads; Family Classification (by prefix); How It Works; Catalog mode (no description); Match mode (description given).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ecc-recipes`

### ecc-tools-cost-audit

**Path:** `Agents-Workflows/ecc-tools-cost-audit/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first ECC Tools burn and billing audit workflow. Use when investigating runaway PR creation, quota bypass, premium-model leakage, duplicate jobs, or GitHub App cost spikes in the ECC Tools repo.

**How it works:** Use this skill when the user suspects the ECC Tools GitHub App is burning cost, over-creating PRs, bypassing usage limits, or routing free users into premium analysis paths. Workflow: rerun only the targeted tests or integration slices that cover the changed path → verify whether the burn path is now: → blocked → deduped → downgraded to cheaper analysis. Key sections in its SKILL.md: Skill Stack; When To Use; Scope Guardrails; Workflow; 1. Freeze repo scope; 2. Trace ingress before theorizing; 3. Trace the worker and side effects; 4. Audit the high-signal burn paths.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ecc-tools-cost-audit`

### esign-field-placement

**Path:** `Agents-Workflows/esign-field-placement/` · **Size:** 2 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Deterministic method for placing signature, date, and text fields in a web e-signature composer through a browser automation session, using a fixed signature page, numeric Location panel coordinates instead of drag, and a save-as-draft default. Use when automating envelope preparation for generated agreements and you need repeatable field positions, correct per-recipient ownership, and a hard gate before anything is sent or signed.

**How it works:** Numeric Location panel inputs support repeatable placement when the document geometry and coordinate transform are verified. This skill describes field ownership, calibration and operator gates as a written workflow contract, not an executable browser controller or proof of browser enforcement. Key sections in its SKILL.md: When to Use; How It Works; Preconditions; Trusted browser target; Recipients; Calibration; Placing fields; Evidence.

**Contents:** references/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/esign-field-placement`

### eval-harness

**Path:** `Agents-Workflows/eval-harness/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Eval-driven development (EDD) framework for AI coding sessions — define capability and regression evals before coding, grade with code-based, model-based, rule, or human graders, and track pass@k and pass^k reliability. Use when defining pass/fail criteria for agent tasks, measuring agent reliability, building regression suites for prompt or agent changes, or benchmarking across model versions.

**How it works:** A formal evaluation framework for Claude Code sessions, implementing eval-driven development (EDD) principles. Key sections in its SKILL.md: When to Activate; Philosophy; Eval Types; Capability Evals; Regression Evals; Grader Types; 1. Code-Based Grader; 2. Model-Based Grader.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/eval-harness`

### figure-it-out

**Path:** `Agents-Workflows/figure-it-out/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor to the task, runs a hypothesis loop, and logs decisions. Use for /figure-it-out or 'figure it out'.

**How it works:** When the task matches no playbook, design one. The deliverable before any code is the workflow itself: a sequence of phases that scales rigor to the task, runs the scientific method, and leaves a decision trail a human can audit after stepping away. Workflow: Build the verification harness before the work, with the baseline captured from the pre-change state, so the check reads as "old value vs new value". → For one-way-door design decisions, run the architect skill (it runs arena). Skip it for mechanical work whose shape is already concrete. A second arena over a settled… → Decide what fans out. Parallelize only across seams, and give each worker its own worktree or branch (the separate-before-serializing-shared-state principle skill).… → Write the designed phase list down. That list is what the human reviews.. Key sections in its SKILL.md: Start; Phase A: Frame; Phase B: Design the workflow; Phase C: Run the loop; Phase D: Keep the audit trail; Phase E: Verify and hand back.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/figure-it-out` · **Also found in:** skills: `skills/pstack/skills/figure-it-out`

### gan-style-harness

**Path:** `Agents-Workflows/gan-style-harness/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** GAN-inspired Generator-Evaluator agent harness for building high-quality applications autonomously. Based on Anthropic's March 2026 harness design paper. Use when a feature should be built autonomously through generator and evaluator iteration until it clears a quality bar.

**How it works:** A multi-agent harness that separates generation from evaluation, creating an adversarial feedback loop that drives quality far beyond what a single agent can achieve. Key sections in its SKILL.md: Core Insight; When to Use; When NOT to Use; Architecture; The Three Agents; 1. Planner Agent; 2. Generator Agent; 3. Evaluator Agent.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/gan-style-harness`

### gateguard

**Path:** `Agents-Workflows/gateguard/` · **Size:** 1 files, 42 KB · **License:** MIT (ECC upstream)

**What it does:** PreToolUse fact-forcing gate that denies the first Edit/Write/Bash (including MultiEdit and NotebookEdit) attempt until the agent presents concrete facts (importers, data schemas, verbatim user instruction), then allows retry; A/B-tested at +2.25 quality points. Use when enabling or configuring the GateGuard hook, exempting paths via env vars, or handling first-touch denials.

**How it works:** A PreToolUse hook that forces Claude to investigate before editing. Instead of self-evaluation ("are you sure?"), it demands concrete facts. The act of investigation creates awareness that self-evaluation never did. Key sections in its SKILL.md: When to Activate; Core Concept; Evidence; Gate Types; Edit / MultiEdit Gate (first edit per file); Write Gate (first new file creation); Questions fit the change; Questions by target class.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/gateguard`

### global-harness

**Path:** `Agents-Workflows/global-harness/` · **Size:** 3 files, 35 KB

**What it does:** Global agent harness for any new project or workspace. ECC first, then pstack, intelligently routing UI, backend, testing, security review, video, game assets, research and writing work to the right downloaded skill bundle. Use when starting a new project, creating a workspace, or when a task spans UI and backend and you need to know which skill to read first, how to delegate, and how to verify before reporting PASS.

**How it works:** Entry router for every project. It does not contain the domain knowledge itself. It decides, in order, what to read, who does it, and what counts as done. Read ROUTING.md beside this file for the full index. The full segregated inventory is workspace/yourfiles/skills-by-what-they-do.md (567 distinct skills). Workflow: Classify the task with the routing table below. Read the primary skill in full before acting. Read the fallback only if the primary does not fit. → Make a todo list. First item is the plan (ECC). Then the pstack playbook steps for that task type, copied verbatim; a skipped step stays listed with skip: &lt;reason&gt;. → Delegate by scope (see Delegation). Do the work slice by slice, verifying each slice. → Verify before reporting. Build and run the real tests. Report Done / In progress / Left. Mark anything headless-only or untested on real hardware as UNVERIFIED, never… → Commit slice by slice or feature by feature when the user says push in that run. Never push on your own word. Never delete a GitHub repo. Local deletions go to…. Key sections in its SKILL.md: Precedence: ECC first, then pstack; Conflicts, flagged and resolved; How to run any task; Routing table; Delegation; Verification rules; User-invoked only — never auto-fire; Exclusions — not in the global harness.

**Contents:** root: ROUTING.md, SKILL.md, VERIFICATION.md

**Source:** custom-skills — `custom-skills/global-harness`

### grill-me

**Path:** `Agents-Workflows/grill-me/` · **Size:** 2 files, 294 B

**What it does:** A relentless interview to sharpen a plan or design.

**How it works:** Call the Skill tool with "grilling".

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/grill-me` · **Also found in:** ui-skills: `ui-skills/PanelUI/.agents/skills/grill-me`

### handoff

**Path:** `Agents-Workflows/handoff/` · **Size:** 2 files, 1 KB

**What it does:** Compact the current conversation into a handoff document for another agent to pick up.

**How it works:** Write a handoff document summarising the current conversation so a fresh agent can continue the work. Save to the temporary directory of the user's OS ($TMPDIR, else /tmp; %TEMP% on Windows) - not the current workspace.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/handoff`

### hermes-imports

**Path:** `Agents-Workflows/hermes-imports/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Convert local Hermes operator workflows into sanitized ECC skills and release-pack artifacts. Use when preparing a Hermes workflow for public ECC reuse without leaking private workspace state, credentials, or local-only paths.

**How it works:** Use this skill when turning a repeated Hermes workflow into something safe to ship in ECC. Key sections in its SKILL.md: When To Use; Import Rules; Sanitization Checklist; Conversion Pattern; Example: Launch Handoff; Example: Quiet-Hours Operator Job; Output Contract.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/hermes-imports`

### hookify-rules

**Path:** `Agents-Workflows/hookify-rules/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Create and configure hookify rules — markdown files with YAML frontmatter that match bash, file, prompt, or stop events by regex or conditions and show warn/block messages to the agent. Use when creating a hookify rule, writing hook rule syntax, configuring hookify, or adding pattern guardrails such as blocking dangerous commands, .env edits, or debug code.

**How it works:** ECC evaluates project-local Hookify rules with its built-in Node runtime. No separate Hookify plugin or Python installation is required when ECC hooks are enabled. Key sections in its SKILL.md: Overview; Rule File Format; Basic Structure; Frontmatter Fields; Advanced Format (Multiple Conditions); Event Type Guide; bash Events; file Events.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/hookify-rules`

### how

**Path:** `Agents-Workflows/how/` · **Size:** 3 files, 7 KB · **License:** MIT

**What it does:** Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation.

**How it works:** Explore the codebase to answer "how does X work?" questions. Produce architectural explanations at the level of a senior engineer onboarding onto a subsystem, enough to build a working mental model, not so much that it reads like annotated source code. Key sections in its SKILL.md: 1. Assess complexity; 2. Explore (complex only); 3. Synthesize (complex only); 4. Present; Output format.

**Contents:** references/ (2), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/how` · **Also found in:** skills: `skills/pstack/skills/how`

### implement

**Path:** `Agents-Workflows/implement/` · **Size:** 2 files, 814 B

**What it does:** Implement a piece of work based on a spec or set of tickets.

**How it works:** Implement the work described by the user in the spec or tickets.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/implement`

### implement-spec

**Path:** `Agents-Workflows/implement-spec/` · **Size:** 2 files, 3 KB

**What it does:** Implement the result of /to-spec and /to-tickets in code.

**How it works:** You have been provided a spec. This spec should have tickets associated with it, describing how to implement the spec. Workflow: Read the spec and tickets to understand the task graph. → (optional) Use an exploration subagent to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration… → Create the integration branch. If the issue tracker closes work through PRs, or the user asks for one, open a draft PR after the first merge in step 5 (a branch with no… → Use a fresh implementer subagent for each ticket, each in its own worktree on its own branch. Each implementer subagent: → confirms its worktree is based on the integration branch before starting, and resets onto it if not;. Key sections in its SKILL.md: Steps.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/implement-spec`

### improve-codebase-architecture

**Path:** `Agents-Workflows/improve-codebase-architecture/` · **Size:** 3 files, 13 KB

**What it does:** Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.

**How it works:** Surface architectural friction and propose deepening opportunities: refactors that turn shallow modules into deep ones. The aim is testability and AI-navigability. Key sections in its SKILL.md: Process; 1. Explore; 2. Present candidates as an HTML report; 3. Grilling loop.

**Contents:** agents/ (1), root: HTML-REPORT.md, SKILL.md

**Source:** custom-skills — `custom-skills/improve-codebase-architecture`

### inherit-legacy-style

**Path:** `Agents-Workflows/inherit-legacy-style/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Prevent AI style drift on legacy projects by scanning the codebase for implicit conventions, resolving conflicts with the operator one at a time, and writing an enforceable .ai-style-rules.md (Golden Files, naming rules, DONTs) plus an optional CLAUDE.md hook. Use when onboarding an AI agent onto a hand-written legacy codebase or extracting a project's unwritten coding rules.

**How it works:** Prevents AI code style drift in legacy projects by scanning the codebase for implicit conventions across 4 meta-architecture dimensions, resolving conflicts with the user one at a time, and crystallizing the consensus into an enforceable .ai-style-rules.md. Fully language- and framework-agnostic. Workflow: First-time (Branch A) — Measures project scale, scans codebase across 4 meta-architecture dimensions (File Anatomy, State & Control Flow, Infrastructure, Error… → Incremental (Branch B) — Reads existing rules, checks recent Git diffs for new or conflicting patterns, runs the same one-at-a-time grilling protocol for any conflicts… → Per-Turn Enforcement — When hooked via CLAUDE.md, every code-writing task opens with a compliance declaration naming the exemplar followed and the DONTs avoided.. Key sections in its SKILL.md: When to Activate; When to Use; Prerequisites; Workflow; Step 0 — Auto-Detect Mode; Branch A — First-time Full-Scan; Branch B — Incremental Sniff; Per-Turn Enforcement.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/inherit-legacy-style`

### intent-driven-development

**Path:** `Agents-Workflows/intent-driven-development/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Turn ambiguous or high-impact product and engineering changes into scoped, verifiable acceptance criteria before or alongside implementation. Use when a user asks to clarify a feature, define acceptance criteria, de-risk a security/data/migration/integration change, prepare implementation requirements for another agent, or make a complex request testable. Do not trigger for trivial edits, straightforward fixes, active debugging, code review, or implementation requests whose acceptance conditions are already clear unless the user explicitly invokes this skill.

**How it works:** Produce useful acceptance criteria without turning specification into ceremony. Inspect available context first, expose genuine ambiguity, and choose verification methods that fit the work and its risk. Workflow: Inspect context first — reads the repository, docs, schemas, and test infrastructure for technical facts before asking any question, while treating product/business… → Choose depth — selects Quick Capture (3-7 criteria, low/moderate risk) or Full Acceptance Brief (security, data, migration, cross-system changes) based on the risk… → Ask minimally — only asks questions whose answers cannot be inferred and that materially change scope or behavior → Write observable criteria — each AC-NNN describes a starting condition, trigger, expected outcome, prohibited side effect, verification method, and priority; no vague… → Proceed or hand off — for clear requests with no blocking risks, records criteria and continues; for risky changes, presents blockers and waits for confirmation. Key sections in its SKILL.md: When to Activate; How It Works; Examples; Operating Rules; Choose The Depth; Quick Capture; Full Acceptance Brief; Existing Specification Review.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/intent-driven-development`

### interrogate

**Path:** `Agents-Workflows/interrogate/` · **Size:** 5 files, 20 KB · **License:** MIT

**What it does:** Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Multiple LLM reviewers challenge changes from independent angles.

**How it works:** Spawn one reviewer per configured model to adversarially review code changes. The adversarial signal comes from model diversity, not assigned personas. The deliverable is a synthesized verdict. Do NOT auto-apply changes. Key sections in its SKILL.md: Step 1, Scope; Step 2, Intent; Step 3, Spawn Reviewers; Step 4, Synthesize; Step 5, Lead Judgment; Output Format; Intent; Reviewers.

**Contents:** references/ (4), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/interrogate` · **Also found in:** skills: `skills/pstack/skills/interrogate`

### issue-review

**Path:** `Agents-Workflows/issue-review/` · **Size:** 1 files, 23 KB · **License:** MIT (ECC upstream)

**What it does:** Review a GitHub issue the way /code-review reviews a PR. Fetches the issue with the gh CLI, checks the report against the current codebase, searches for duplicates and prior fixes, scores completeness, assigns severity, and writes a triage report plus a draft reply. Posting comments or labels is opt-in only. Use when the user asks to check, triage, validate, or review a GitHub issue.

**How it works:** Structured triage of a single GitHub issue: is it valid, is it a duplicate, is it already fixed, what is missing, how severe is it, and what should the maintainer reply. The counterpart of the PR mode in /code-review. Key sections in its SKILL.md: When to Activate; Untrusted Content Rule; How It Works; Phase 1: FETCH; Phase 2: CONTEXT; Phase 3: CLASSIFY; Phase 4: VERIFY; Phase 5: DUPLICATES.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/issue-review`

### iterative-retrieval

**Path:** `Agents-Workflows/iterative-retrieval/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Pattern for progressively refining context retrieval to solve the subagent context problem. Use when a subagent lacks the context it needs and retrieval must be refined across passes.

**How it works:** Solves the "context problem" in multi-agent workflows where subagents don't know what context they need until they start working. Key sections in its SKILL.md: When to Activate; The Problem; The Solution: Iterative Retrieval; Phase 1: DISPATCH; Phase 2: EVALUATE; Phase 3: REFINE; Phase 4: LOOP; Practical Examples.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/iterative-retrieval`

### ketchup

**Path:** `Agents-Workflows/ketchup/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Catch the user up on everything in this chat since their last message, in plain words. Give each action item an executive summary with enough context to make the call. Use for /ketchup.

**How it works:** Catch the user up on everything in this chat since the last message they wrote before /ketchup. Notifications and subagent results are not their messages. Write in the plain voice of /bro, and skip its restating step. Assume the user remembers their last message and nothing after it. Call each PR, branch, or agent by a name they would know, not by a label you invented during the work. Key sections in its SKILL.md: Gather what changed; Write the reply.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/ketchup` · **Also found in:** skills: `skills/pstack/skills/ketchup`

### learn-taste

**Path:** `Agents-Workflows/learn-taste/` · **Size:** 1 files, 9 KB

**What it does:** Turn a session's design corrections into rules, with their why, in DESIGN.md, a project skill, or a lint check.

**How it works:** Every correction a user makes is taste the agent didn't have. If it isn't written down, the next session makes the same mistake and the user corrects it again. This skill finds those corrections, turns each one into a rule with its reason, and writes it where the next agent will read it. Key sections in its SKILL.md: Hard Rules; Workflow; Phase 1: Collect corrections; Phase 2: Filter; Phase 3: Generalize and find the why; Phase 4: Decide where it goes; Surfaces; Phase 5: Report and stop.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/learn-taste` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/learn-taste`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/learn-taste`

### local-pstack

**Path:** `Agents-Workflows/local-pstack/` · **Size:** 29 files, 2.4 MB · **License:** MIT

**What it does:** pstack is Lauren Tan's (poteto, React core team) agent-workflow plugin: "if you want to go fast, go deep first." It turns an agent into a rigorous engineering team: 23 playbooks, ~31 workflow skills, 24 principles, 2 subagent wrappers. Full bundle lives at workspace/custom-skills/local-pstack/ (skills in skills/&lt;name&gt;/, agents in agents/, benny automations in automations/, the illustrated guide in docs/guide/). This file is the Muse adapter. The original Cursor-oriented README is…

**How it works:** Workflow: Read workspace/custom-skills/local-pstack/skills/poteto-mode/SKILL.md in full at the start of the task. It is the router. Its "Bundled skills live at… → Match the task to a playbook (skills/poteto-mode/playbooks/&lt;title&gt;.md). Open a todo list whose first items are the playbook's steps, copied verbatim. A step you… → Route to sub-skills as the steps fire, reading each leaf SKILL.md (and any leaf principle- skill you apply) in full before using it. Name each principle that shaped a… → Delegates: poteto-mode says subagenttype: "poteto-agent". Here that means subagent.spawn with a brief that starts with the wrapper at… → Write replies per poteto-mode's "Writing the reply": short declarative sentences, no long dashes, no mid-sentence colons (a colon before a list is fine), keep every…. Key sections in its SKILL.md: How to run it here; Cursor -&gt; Muse translation; Playbooks (in skills/poteto-mode/playbooks/); Situational skills (in skills/&lt;name&gt;/); Principles (in skills/principle-&lt;name&gt;/, indexed inline by poteto-mode); Notes; Available connectors.

**Contents:** docs/ (17), automations/ (5), agents/ (2), root: LICENSE, README.md, SKILL.md, plugin.json, skill.yaml

**Source:** custom-skills — `custom-skills/local-pstack` · **Bundled sub-skills** (separate entries here): architect, arena, automate-me, benchmark-checklist, blast-radius, bro, correct, create-verification-skill, figure-it-out, how, interrogate, ketchup

### loop-design-check

**Path:** `Agents-Workflows/loop-design-check/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Design a goal-oriented agent loop or review one for failure modes: spinning, Goodhart-gaming the verifier, or running a wrong answer to completion. Covers machine-decidable goals, loop types, plan/build/judge skeletons, and runaway prevention; mechanism wiring lives in autonomous-loops. Use when designing, writing, or checking an agent loop. 中文触发：写 loop、设计 loop、做一个 loop、检查 loop 对不对、loop 体检、loop 会不会跑飞、可判定目标、五个崩法、plan build judge。

**How it works:** Use it when: You want to hand a repeating task to an agent that runs over and over (write→test, test→fix, fix→verify…). You already have a loop and worry it spins, cheats, or runs a wrong answer to completion. Key sections in its SKILL.md: When to use / not; Red-line premise: two levels of feedback; Action 1 — Write a loop (5 steps); Step 0 · Subtract first: should you even build it? (4-condition gate, any miss…; Step 1 · Define a machine-decidable goal (the hard part — the loop lives or…; Step 2 · Pick the loop type; Step 3 · Pick a skeleton; Step 4 · Add damping (against oscillation / runaway).

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/loop-design-check`

### mcp-server-patterns

**Path:** `Agents-Workflows/mcp-server-patterns/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Build MCP servers with Node/TypeScript SDK — tools, resources, prompts, Zod validation, stdio vs Streamable HTTP. Use Context7 or official MCP docs for latest API. Use when building or debugging an MCP server — tools, resources, prompts, validation, or transport choice.

**How it works:** The Model Context Protocol (MCP) lets AI assistants call tools, read resources, and use prompts from your server. Use this skill when building or maintaining MCP servers. The SDK API evolves; check Context7 (query-docs for "MCP") or the official MCP documentation for current method names and signatures. Key sections in its SKILL.md: When to Use; How It Works; Core concepts; Connecting with stdio; Remote (Streamable HTTP); Examples; Install and server setup; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/mcp-server-patterns`

### module-governance

**Path:** `Agents-Workflows/module-governance/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Establish or maintain a business module's local agent instructions, domain-context links, and interface ownership when implementing a new module or changing its responsibilities. Reuse project-level rules and existing ECC workflows; ordinary bug fixes, styling, and read-only design discussions do not start module documentation setup.

**How it works:** Connect module-level working rules to existing domain language, contracts, and decisions. This is an orchestration skill, not a second DDD methodology or an automatic documentation generator. Key sections in its SKILL.md: When to Activate; How It Works; 1. Discover the boundary before creating documents; 2. Separate project-wide rules from local rules; 3. Reuse the existing knowledge owners; 4. Maintain only the authorized records; 5. Verify both meaning and links; Examples.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/module-governance`

### nanoclaw-repl

**Path:** `Agents-Workflows/nanoclaw-repl/` · **Size:** 1 files, 1 KB · **License:** MIT (ECC upstream)

**What it does:** Operate and extend NanoClaw, ECC's zero-dependency session-aware REPL, with persistent markdown-backed sessions and slash commands for model switching, skill loading, session branching, cross-session search, history compaction, and export. Use when running or extending scripts/claw.js, or when resuming, branching, compacting, searching, or exporting a NanoClaw session.

**How it works:** Use this skill when running or extending scripts/claw.js. Key sections in its SKILL.md: Capabilities; Operating Guidance; Extension Rules.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/nanoclaw-repl`

### no-comments

**Path:** `Agents-Workflows/no-comments/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints.

**How it works:** Spawn Comment Sicko. Act on accepted findings. Workflow: Spawn Task with subagenttype: "comment-sicko". Pass the scope. Do not restate its rules. → Inspect its report and diff. Reject application-code edits, scope escapes, exception-protected deletions, misstated MUST KILL reasons, and flags that treat kept… → Fix trivial accepted flags directly by deleting a dead path, dropping a parameter, or using the real API. If any fix needs a shape, run /architect once for the accepted… → Implement the smallest root-cause fix in scope. Remove every named workaround. If the root cause is out of scope, land the smallest in-scope fix and report the rest… → Constraint comments say do not remove, do not change wording, or talk to X before changing. Leave keeps about things we cannot change. Offer the cheapest in-scope type,…. Key sections in its SKILL.md: Scope; Steps.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/no-comments` · **Also found in:** skills: `skills/pstack/skills/no-comments`

### openclaw-persona-forge

**Path:** `Agents-Workflows/openclaw-persona-forge/` · **Size:** 9 files, 36 KB · **License:** MIT (ECC upstream)

**What it does:** 为 OpenClaw AI Agent 锻造完整的龙虾灵魂方案。根据用户偏好或随机抽卡， 输出身份定位、灵魂描述(SOUL.md)、角色化底线规则、名字和头像生图提示词。 如当前环境提供已审核的生图 skill，可自动生成统一风格头像图片。 当用户需要创建、设计或定制 OpenClaw 龙虾灵魂时使用。 不适用于：微调已有 SOUL.md、非 OpenClaw 平台的角色设计、纯工具型无性格 Agent。 触发词：龙虾灵魂、虾魂、OpenClaw 灵魂、养虾灵魂、龙虾角色、龙虾定位、 龙虾剧本杀角色、龙虾游戏角色、龙虾 NPC、龙虾性格、龙虾背景故事、 lobster soul、lobster character、抽卡、随机龙虾、龙虾 SOUL、gacha。 Use when creating, designing, or customizing an OpenClaw lobster persona — identity, SOUL.md, name, or avatar prompt.

**How it works:** 当用户需要从零创建 OpenClaw 龙虾灵魂、角色设定、SOUL.md 或 IDENTITY.md 当用户想通过引导式问答或抽卡模式快速得到完整 persona 方案 当用户已经有一个粗糙设定，但还缺名字、边界规则、头像提示词或成套输出文件 Key sections in its SKILL.md: When to Use; Avoid when; 前置条件; Skill 目录约定; 内置工具; 抽卡引擎（gacha.py）; 可选依赖; 头像自动生图：可选生图 skill.

**Contents:** references/ (6), root: SKILL.md, gacha.py, gacha.sh

**Source:** ECC — `build-anything/ECC/skills/openclaw-persona-forge`

### opensource-pipeline

**Path:** `Agents-Workflows/opensource-pipeline/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Open-source pipeline: fork, sanitize, and package private projects for safe public release. Chains 3 agents (forker, sanitizer, packager). Triggers: '/opensource', 'open source this', 'make this public', 'prepare for open source'. Use when a private project must be forked, stripped of secrets, and packaged for public release.

**How it works:** Safely open-source any project through a 3-stage pipeline: Fork (strip secrets) → Sanitize (verify clean) → Package (CLAUDE.md + setup.sh + README). Key sections in its SKILL.md: When to Activate; Commands; Protocol; /opensource fork PROJECT; /opensource verify PROJECT; /opensource package PROJECT; /opensource list; /opensource status PROJECT.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/opensource-pipeline`

### operator-approval-loop

**Path:** `Agents-Workflows/operator-approval-loop/` · **Size:** 3 files, 35 KB · **License:** MIT (ECC upstream)

**What it does:** Operator approval contract with internal filing notices for agent-drafted outbound messages, hashed drafts, epoch-keyed decisions, durable delivery claims and receipts, and a pre-draft baseline gate. Use when an agent drafts messages to external counterparties and a human operator must approve, reject, or steer each send before it leaves.

**How it works:** An agent that talks to external counterparties should never send on its own judgment and should keep the operator informed internally. This skill defines the contract: every outbound draft is filed as an obligation, an operator decides on the exact text, and a delivery ledger proves what went out. Key sections in its SKILL.md: When to Use; How It Works; Objects; Filing a draft; Baseline gate; Deciding; Delivering; Time-boxed auto-approval (optional).

**Contents:** references/ (2), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/operator-approval-loop`

### orch-add-feature

**Path:** `Agents-Workflows/orch-add-feature/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate building a brand-new feature end to end — research, plan, TDD implementation, review, and gated commit — by delegating each phase to the matching ECC agent. Use when adding a capability that does not exist yet.

**How it works:** Actor · action · target: orch · add · feature. Thin wrapper over the shared engine in orch-pipeline. Workflow: Run the orch-pipeline engine with the settings above. → Classify size first; small / trivial features collapse toward 4 → 5 → 6. → Stop at Gate 1 (plan approval) and Gate 2 (pre-commit). → Add security-reviewer if the feature touches a security trigger.. Key sections in its SKILL.md: When to Use; Operation settings; How It Works; Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-add-feature`

### orch-build-mvp

**Path:** `Agents-Workflows/orch-build-mvp/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate bootstrapping a working MVP from a design or spec document — ingest the SDD/PRD, plan thin vertical slices, scaffold the first end-to-end slice, then drive a generator-evaluator build loop with review and gated feat commits. Use when a design or spec document must become a running MVP through planned vertical slices.

**How it works:** Actor · action · target: orch · build · mvp. Thin wrapper over the shared engine in orch-pipeline. Workflow: Run the orch-pipeline engine with the settings above. → Reuse the existing GAN harness instead of hand-rolling an iterate loop: → Translate the SDD into gan-harness/spec.md + gan-harness/eval-rubric.md → Drive the build with /gan-build "&lt;one-line brief&gt;" --skip-planner → That command runs the gan-generator → gan-evaluator loop and writes. Key sections in its SKILL.md: When to Use; Operation settings; How It Works; Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-build-mvp`

### orch-change-feature

**Path:** `Agents-Workflows/orch-change-feature/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate altering an existing, working feature to new desired behavior — update its tests to the new spec, change the implementation to match, review, and gated commit. Use when behavior is not broken but should be different.

**How it works:** Actor · action · target: orch · change · feature. Thin wrapper over the shared engine in orch-pipeline. Workflow: Run the orch-pipeline engine with the settings above. → Keep the plan light — only standard+ size warrants the full planner pass. → Stop at Gate 1 (plan / changed-test approval) and Gate 2 (pre-commit). → Add security-reviewer if the change touches a security trigger.. Key sections in its SKILL.md: When to Use; Operation settings; How It Works; Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-change-feature`

### orch-fix-defect

**Path:** `Agents-Workflows/orch-fix-defect/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate fixing a bug — reproduce it as a failing regression test, fix to green, review, and gated commit — by delegating each phase to the matching ECC agent. Use when existing behavior is broken or wrong.

**How it works:** Actor · action · target: orch · fix · defect. Thin wrapper over the shared engine in orch-pipeline. Workflow: Run the orch-pipeline engine with the settings above. → If the root cause is unclear, scope it with code-explorer before the red → Stop at Gate 1 (only if a plan was produced) and Gate 2 (pre-commit). → Add security-reviewer if the defect sits in a security-sensitive path.. Key sections in its SKILL.md: When to Use; Operation settings; How It Works; Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-fix-defect`

### orch-pipeline

**Path:** `Agents-Workflows/orch-pipeline/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Shared orchestration engine behind the orch- skill family — the gated Research-Plan-TDD-Review-Commit pipeline, size classifier, agent and command map, and two human gates (plan approval, commit confirmation) that orch- operation skills delegate to. Use indirectly via orch-add-feature, orch-fix-defect, orch-change-feature, orch-refine-code, or orch-build-mvp; read directly only when adding an orch operation or tuning shared phases.

**How it works:** The orch- skills are thin wrappers. They do not re-implement any work — they classify the request, choose which phases of this pipeline run, and delegate each phase to an existing ECC agent or command. This file is that pipeline. Key sections in its SKILL.md: When to Use; The operation family; Step 0 — Classify size (right-sizing); The phases; The two gates; Agent / command map; Security-review trigger; Handoff artifacts.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-pipeline`

### orch-refine-code

**Path:** `Agents-Workflows/orch-refine-code/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Orchestrate a behavior-preserving refactor — confirm tests are green, restructure without changing behavior, keep tests green, review, and gated commit. Use when the structure should improve but behavior must not change.

**How it works:** Actor · action · target: orch · refine · code. Thin wrapper over the shared engine in orch-pipeline. Workflow: Run the orch-pipeline engine with the settings above. → For dead-code / duplication sweeps, delegate to the refactor-cleaner agent → Stop at Gate 1 (restructure plan) and Gate 2 (pre-commit). → Commit as refactor: — the diff must be behavior-neutral.. Key sections in its SKILL.md: When to Use; Operation settings; How It Works; Example.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/orch-refine-code`

### parallel-execution-optimizer

**Path:** `Agents-Workflows/parallel-execution-optimizer/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Speed up a task by turning it into a dependency graph of parallel lanes with a lane matrix, batched reads and checks, write surfaces isolated by file, worktree, branch, or service, and a final verification table. Use when the user wants a task done much faster through parallel work, concurrent agents, batched tool calls, isolated worktrees, many independent verification lanes, or bounded homogeneous work that reuses shared preparation while record operations remain sequential, without losing correctness.

**How it works:** Use this skill when speed comes from doing independent work at the same time: repo inspection, file reads, API checks, browser checks, build/test lanes, deploy readbacks, or multi-worktree implementation passes. Also use it when homogeneous work repeats unchanged preparation between records, even if the record operations must remain sequential. Key sections in its SKILL.md: Core Pattern; Lane Matrix; Execution Rules; Bounded Homogeneous Work; Planner/Executor Example; Resume After a Connector Change; Evaluation Criteria; Output Shape.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/parallel-execution-optimizer`

### plan-canvas

**Path:** `Agents-Workflows/plan-canvas/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Open plans and HTML artifacts in a local browser canvas where the human annotates elements, chats, and approves or requests changes without leaving the page. Use when presenting a plan for review, or when feedback like "move this, change that" is easier pointed at than typed.

**How it works:** Review loop for plans and visual artifacts: you write the artifact, the human reviews it in the browser — annotating the exact element they mean, chatting, and delivering an Approve plan / Request changes verdict — while you block on a single CLI call that returns their feedback as JSON. Key sections in its SKILL.md: When to Use; How It Works; Stay listening, or the human talks to an empty chair; Diagrams (Mermaid); Rules; Examples; Anti-Patterns.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/plan-canvas`

### plan-orchestrate

**Path:** `Agents-Workflows/plan-orchestrate/` · **Size:** 1 files, 19 KB · **License:** MIT (ECC upstream)

**What it does:** Read a plan document, decompose it into steps, classify each step, and emit the ready-to-paste ECC slash command for that step, carrying the step identifier and scope in the command's own documented argument form. Generative only — never invokes commands itself and never claims to control what a command runs internally. Steps whose command cannot carry plan scope fail closed instead of being emitted. Use when the user has a multi-step plan and wants the right command for each step without picking it by hand.

**How it works:** Bridge a plan document to the current ECC slash-command surface by emitting one ready-to-paste command per step. This skill is a router only: it picks the command and fills in the command's own documented argument form. It does not compose agent chains and does not influence what a command runs internally — each command owns its own execution behavior. The skill is generative only; it never executes commands. The user pastes each line when ready. Workflow: Explicit numbering: Step N / Phase N / N. ... / top-level ordered list. → A "Step" column in a table. → ----separated blocks with verb-led headings. → Otherwise treat each H2 as one step.. Key sections in its SKILL.md: When to Use; Inputs; Scope rule — a step is only emitted if the command can carry it; Task description (scope-carrying commands only); Command catalogue; How It Works; Phase 0 — Read the plan; Phase 1 — Decompose steps.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/plan-orchestrate`

### Poteto Mode

**Path:** `Agents-Workflows/Poteto-Mode/` · **Size:** 46 files, 341 KB · **License:** MIT

**What it does:** poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work. Use for poteto, /poteto-mode, or requests to work in this style.

**How it works:** Bundled skills live at ../&lt;name&gt;/SKILL.md from this file, so put this file's absolute path in every poteto-agent prompt. Key sections in its SKILL.md: Non-negotiables; Principles; Autonomy; Subagents; Writing the reply; Comments; Playbooks.

**Contents:** playbooks/ (23), scripts/ (21), references/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/poteto-mode` · **Also found in:** skills: `skills/pstack/skills/poteto-mode`

### poteto-help

**Path:** `Agents-Workflows/poteto-help/` · **Size:** 3 files, 20 KB · **License:** MIT

**What it does:** Guides users through pstack setup, /poteto-mode, and picking the skill, playbook, or principle for a task. Type /poteto-help with a question.

**How it works:** Answer the user's question about pstack, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a pstack run spends real tokens, so let them send the prompt. Key sections in its SKILL.md: Find out what they need; Get set up; Start a task with /poteto-mode; Pick a skill; Playbooks and principles; Fix a run that went wrong; Make pstack my own; Reply.

**Contents:** references/ (2), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/poteto-help` · **Also found in:** skills: `skills/pstack/skills/poteto-help`

### principle-attack-the-premise

**Path:** `Agents-Workflows/principle-attack-the-premise/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply when two or more fixes that share one premise have failed the same gate. Take a census of which actors hold the imbalance before the next fix, then question the premise instead of writing another fix that assumes it.

**How it works:** When two or more fixes that share one premise have failed the same gate, suspect the premise, not the fixes.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-attack-the-premise` · **Also found in:** skills: `skills/pstack/skills/principle-attack-the-premise`

### principle-boundary-discipline

**Path:** `Agents-Workflows/principle-boundary-discipline/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions.

**How it works:** Place validation, type narrowing, and error handling at system boundaries. Trust internal code unconditionally. Business logic lives in pure functions. The shell is thin and mechanical.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-boundary-discipline` · **Also found in:** skills: `skills/pstack/skills/principle-boundary-discipline`

### principle-build-the-lever

**Path:** `Agents-Workflows/principle-build-the-lever/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun.

**How it works:** When the work isn't trivial, build the tool that does it instead of doing it by hand.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-build-the-lever` · **Also found in:** skills: `skills/pstack/skills/principle-build-the-lever`

### principle-encode-lessons-in-structure

**Path:** `Agents-Workflows/principle-encode-lessons-in-structure/` · **Size:** 1 files, 558 B · **License:** MIT

**What it does:** Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text.

**How it works:** If the lesson needs judgment and cannot be encoded, make the instruction more prominent and add an example of the failure mode.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-encode-lessons-in-structure` · **Also found in:** skills: `skills/pstack/skills/principle-encode-lessons-in-structure`

### principle-exhaust-the-design-space

**Path:** `Agents-Workflows/principle-exhaust-the-design-space/` · **Size:** 1 files, 395 B · **License:** MIT

**What it does:** Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2-3 competing prototypes and compare side by side before committing.

**How it works:** It also applies to product design decisions where user experience depends on feel, not logic.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-exhaust-the-design-space` · **Also found in:** skills: `skills/pstack/skills/principle-exhaust-the-design-space`

### principle-experience-first

**Path:** `Agents-Workflows/principle-experience-first/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones.

**How it works:** When implementation convenience conflicts with user delight, choose delight.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-experience-first` · **Also found in:** skills: `skills/pstack/skills/principle-experience-first`

### principle-explain-the-number

**Path:** `Agents-Workflows/principle-explain-the-number/` · **Also fits:** Research-Writing · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think.

**How it works:** Ask "why not double?" Name the resource or code path that bounds the result, such as a core, a lock, the disk, the network, or the load generator itself. Get it from a profile or from system counters taken during a run, then map it to source. A guess from reading the code is not a limiter. If you cannot say why the number is not twice as good, you do not know what you measured. List what else the number could be measuring, and rule out each one with evidence. The usual suspects are errors, skipped or cached work,…

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-explain-the-number` · **Also found in:** skills: `skills/pstack/skills/principle-explain-the-number`

### principle-fix-root-causes

**Path:** `Agents-Workflows/principle-fix-root-causes/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply when debugging. Trace each symptom to its root cause and fix it there; reproduce first, ask why until you reach it, resist nil-check guards that silence crashes.

**How it works:** When debugging, do not fix symptoms. Trace every problem to its root cause and fix it there.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-fix-root-causes` · **Also found in:** skills: `skills/pstack/skills/principle-fix-root-causes`

### principle-foundational-thinking

**Path:** `Agents-Workflows/principle-foundational-thinking/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious.

**How it works:** Structural decisions protect option value. Code-level decisions protect simplicity.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-foundational-thinking` · **Also found in:** skills: `skills/pstack/skills/principle-foundational-thinking`

### principle-guard-the-context-window

**Path:** `Agents-Workflows/principle-guard-the-context-window/` · **Size:** 1 files, 519 B · **License:** MIT

**What it does:** Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads.

**How it works:** Why: Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-guard-the-context-window` · **Also found in:** skills: `skills/pstack/skills/principle-guard-the-context-window`

### principle-laziness-protocol

**Path:** `Agents-Workflows/principle-laziness-protocol/` · **Size:** 1 files, 552 B · **License:** MIT

**What it does:** Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem.

**How it works:** Consolidate decisions. Do not repeat the same choice in several places. Put it behind one source of truth and pass the result as a simple flag. Minimize the diff. Make the smallest change that solves the problem. Fewer lines beat "elegant" boilerplate.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-laziness-protocol` · **Also found in:** skills: `skills/pstack/skills/principle-laziness-protocol`

### principle-make-operations-idempotent

**Path:** `Agents-Workflows/principle-make-operations-idempotent/` · **Also fits:** Product-Business · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs.

**How it works:** Design operations so they converge to the correct state regardless of how many times they run or where they start from. Every state-mutating operation should answer: "What happens if this runs twice? What happens if the previous run crashed halfway?"

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-make-operations-idempotent` · **Also found in:** skills: `skills/pstack/skills/principle-make-operations-idempotent`

### principle-minimize-reader-load

**Path:** `Agents-Workflows/principle-minimize-reader-load/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope.

**How it works:** Maintainability is the work a reader must do to understand code. Track two axes: layers to trace (indirections between the question and the answer) and state to hold (hidden or mutable context the reader must keep in their head). LOC, cyclomatic complexity, and "clean architecture" are proxies. Reader load is the thing that matters. The two axes are independent. A flat file with 50 globals can be as hard to reason about as a 6-layer adapter stack. Guard both. This is the human analog of Guard the Context Window.…

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-minimize-reader-load` · **Also found in:** skills: `skills/pstack/skills/principle-minimize-reader-load`

### principle-model-the-domain

**Path:** `Agents-Workflows/principle-model-the-domain/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.

**How it works:** Encode the real domain in a data structure instead of scattering it across conditionals. A structure that matches the domain makes invalid states unrepresentable and deletes branches. Choosing it at write time is cheap. Recovering it later reads as a refactor and gets deferred.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-model-the-domain` · **Also found in:** skills: `skills/pstack/skills/principle-model-the-domain`

### principle-never-block-on-the-human

**Path:** `Agents-Workflows/principle-never-block-on-the-human/` · **Size:** 1 files, 910 B · **License:** MIT

**What it does:** Apply when tempted to ask 'should I do X?' on reversible work.

**How it works:** The human supervises asynchronously. Agents must stay unblocked. Make reasonable decisions, proceed, and let the human course-correct after the fact. Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-never-block-on-the-human` · **Also found in:** skills: `skills/pstack/skills/principle-never-block-on-the-human`

### principle-outcome-oriented-execution

**Path:** `Agents-Workflows/principle-outcome-oriented-execution/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code.

**How it works:** Optimize for the intended, verifiable end state rather than preserving smooth intermediate states.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-outcome-oriented-execution` · **Also found in:** skills: `skills/pstack/skills/principle-outcome-oriented-execution`

### principle-prove-it-works

**Path:** `Agents-Workflows/principle-prove-it-works/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.

**How it works:** Verify every task output by checking the real thing directly. Do not infer from proxies, self-reports, or "it compiles." Key sections in its SKILL.md: Script the check when you can.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-prove-it-works` · **Also found in:** skills: `skills/pstack/skills/principle-prove-it-works`

### principle-redesign-from-first-principles

**Path:** `Agents-Workflows/principle-redesign-from-first-principles/` · **Size:** 1 files, 758 B · **License:** MIT

**What it does:** Apply when integrating a new requirement into an existing design.

**How it works:** When integrating a change, don't bolt it onto the existing design. Redesign as if the requirement had been a foundational assumption from the start.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-redesign-from-first-principles` · **Also found in:** skills: `skills/pstack/skills/principle-redesign-from-first-principles`

### principle-separate-before-serializing-shared-state

**Path:** `Agents-Workflows/principle-separate-before-serializing-shared-state/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.

**How it works:** When concurrent actors might share mutable state, first ask whether they need the same mutable object. If not, eliminate the sharing. When sharing is real, enforce serialization structurally: lockfiles, sequential phases, exclusive ownership. Instructions and conventions are not concurrency control.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-separate-before-serializing-shared-state` · **Also found in:** skills: `skills/pstack/skills/principle-separate-before-serializing-shared-state`

### principle-sequence-verifiable-units

**Path:** `Agents-Workflows/principle-sequence-verifiable-units/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer.

**How it works:** Order work as a sequence of small units, each ending in a state you can check, and don't advance until the current one is green.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-sequence-verifiable-units` · **Also found in:** skills: `skills/pstack/skills/principle-sequence-verifiable-units`

### principle-subtract-before-you-add

**Path:** `Agents-Workflows/principle-subtract-before-you-add/` · **Size:** 1 files, 909 B · **License:** MIT

**What it does:** Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base.

**How it works:** When evolving a system, remove complexity first, then build. Default to subtraction.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-subtract-before-you-add` · **Also found in:** skills: `skills/pstack/skills/principle-subtract-before-you-add`

### principle-type-system-discipline

**Path:** `Agents-Workflows/principle-type-system-discipline/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, refuse to lie to the compiler, exhaust variants, derive from authoritative schemas.

**How it works:** Make the compiler reject impossible states, mismatched primitives, and unhandled variants. Prefer defining errors and special cases out of existence over proliferating handlers. For TypeScript syntax, see the typescript-best-practices skill.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/principle-type-system-discipline` · **Also found in:** skills: `skills/pstack/skills/principle-type-system-discipline`

### prompt-optimizer

**Path:** `Agents-Workflows/prompt-optimizer/` · **Size:** 1 files, 16 KB · **License:** MIT (ECC upstream)

**What it does:** Analyze draft prompts, detect intent and missing context, match ECC commands, skills, and agents, and output a ready-to-paste optimized prompt with diagnosis and rationale — advisory only, never executes the task. Use when the user says 'optimize prompt', 'improve my prompt', 'rewrite this prompt', 'help me prompt', 优化prompt, 改进prompt, 怎么写prompt, or 帮我优化这个指令; not for requests to optimize code or performance.

**How it works:** Analyze a draft prompt, critique it, match it to ECC ecosystem components, and output a complete optimized prompt the user can paste and run. Workflow: Prompt 1: Research + Plan (use search-first skill, then /plan) → Prompt 2-N: Implement one phase per prompt (each ends with /verify) → Final Prompt: Integration test + /code-review across all phases → Use /save-session and /resume-session to preserve context between sessions. Key sections in its SKILL.md: When to Use; Do Not Use When; How It Works; Analysis Pipeline; Phase 0: Project Detection; Phase 1: Intent Detection; Phase 2: Scope Assessment; Phase 3: ECC Component Matching.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/prompt-optimizer`

### pstack

**Path:** `Agents-Workflows/pstack/` · **Size:** 28 files, 2.4 MB · **License:** MIT

**What it does:** poteto's rigorous agent workflows (pstack plugin v0.15.21). Use when the user asks for /poteto-mode, "work like poteto", rigorous engineering work, fearless parallel subagents, or names any pstack playbook (bug fix, feature, perf, hillclimb, refactor, prototype, shipping, babysit, orchestrate, eval) or skill (how, why, architect, arena, swarm, interrogate, tdd, unslop, reflect, correct, figure-it-out, show-me-your-work, create-verification-skill, technical-writing, benchmark-checklist, blast-radius, teach, recall, ketchup, bro, no-comments, automate-me, make-bot-ui).

**How it works:** pstack is Lauren Tan's (poteto, React core team) agent-workflow plugin: "if you want to go fast, go deep first." It turns an agent into a rigorous engineering team: 23 playbooks, ~31 workflow skills, 24 principles, 2 subagent wrappers. Full bundle lives at workspace/skills/pstack/ (skills in skills/&lt;name&gt;/, agents in agents/, benny automations in automations/, the illustrated guide in docs/guide/). This file is the Muse adapter. The original Cursor-oriented README is workspace/skills/pstack/README.md. Workflow: Read workspace/skills/pstack/skills/poteto-mode/SKILL.md in full at the start of the task. It is the router. Its "Bundled skills live at ../&lt;name&gt;/SKILL.md" paths… → Match the task to a playbook (skills/poteto-mode/playbooks/&lt;title&gt;.md). Open a todo list whose first items are the playbook's steps, copied verbatim. A step you… → Route to sub-skills as the steps fire, reading each leaf SKILL.md (and any leaf principle- skill you apply) in full before using it. Name each principle that shaped a… → Delegates: poteto-mode says subagenttype: "poteto-agent". Here that means subagent.spawn with a brief that starts with the wrapper at… → Write replies per poteto-mode's "Writing the reply": short declarative sentences, no long dashes, no mid-sentence colons (a colon before a list is fine), keep every…. Key sections in its SKILL.md: How to run it here; Cursor -&gt; Muse translation; Playbooks (in skills/poteto-mode/playbooks/); Situational skills (in skills/&lt;name&gt;/); Principles (in skills/principle-&lt;name&gt;/, indexed inline by poteto-mode); Notes.

**Contents:** docs/ (17), automations/ (5), agents/ (2), root: LICENSE, README.md, SKILL.md, plugin.json

**Source:** skills — `skills/pstack` · **Bundled sub-skills** (separate entries here): architect, arena, automate-me, benchmark-checklist, blast-radius, bro, correct, create-verification-skill, figure-it-out, how, interrogate, ketchup

### ralphinho-rfc-pipeline

**Path:** `Agents-Workflows/ralphinho-rfc-pipeline/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Split an RFC into a multi-agent execution DAG — decompose into work units with dependencies and acceptance tests, run research, plan, implement, test, and review per unit, then merge through a queue with re-based branches and final system verification. Use when a feature is too large for a single agent pass, orchestrating RFC-driven multi-agent execution, or managing merge queues across agent-built units.

**How it works:** Inspired by humanplane style RFC decomposition patterns and multi-unit orchestration workflows. Key sections in its SKILL.md: Pipeline Stages; Unit Spec Template; Complexity Tiers; Quality Pipeline per Unit; Merge Queue Rules; Recovery; Outputs.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ralphinho-rfc-pipeline`

### recall

**Path:** `Agents-Workflows/recall/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work.

**How it works:** Before you start or resume work, you rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next. Key sections in its SKILL.md: Output contract.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/recall` · **Also found in:** skills: `skills/pstack/skills/recall`

### recovered-skill-notes

**Path:** `Agents-Workflows/recovered-skill-notes/` · **Size:** 9 files, 9 KB

**What it does:** These files preserve earlier local learning. Some instructions may be unverified or out of date. Compare them with the current skills before using them.

**How it works:** Key sections in its SKILL.md: Available connectors.

**Contents:** references/ (6), root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/recovered-skill-notes`

### recursive-decision-ledger

**Path:** `Agents-Workflows/recursive-decision-ledger/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Run repeated rollouts ("Prime Gauss" style recursive prompting) while keeping an append-only decision ledger of trials, marks, coherence checks, and promotion gates, so recursive confidence never auto-approves live trading, deploy, or destructive actions. Use when the user asks for repeated rollouts, marked decision processes, high-dimensional search, stochastic optimization, local-optima exploration, ensemble comparison, or recursive reasoning with a visible evidence trail.

**How it works:** Use this skill when the user is trying to force deeper computation through repeated rollouts or "Prime Gauss" style recursive prompting. Preserve the useful part: repeated trials, prior memory, fresh information, and explicit marks. Remove the unsafe part: pretending the loop proves certainty. Key sections in its SKILL.md: Ledger Contract; Rollout Loop; Coherence Mark; Promotion Rules; Summary Shape.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/recursive-decision-ledger`

### reflect

**Path:** `Agents-Workflows/reflect/` · **Size:** 5 files, 20 KB · **License:** MIT

**What it does:** Spawn three parallel review subagents over the active transcript, surface learnings, and route each to a concrete edit on an existing skill. Use when the user says reflect.

**How it works:** Mine the current conversation for durable learnings, then route them into skill edits. Key sections in its SKILL.md: 1. Locate the active transcript; 2. Spawn three reviewers in parallel; 3. Synthesize; 4. Structural enforcement check; 5. Apply; 6. Summarize for the user.

**Contents:** references/ (4), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/reflect` · **Also found in:** skills: `skills/pstack/skills/reflect`

### repo-scan

**Path:** `Agents-Workflows/repo-scan/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Bootstrap pointer that installs the external repo-scan skill from a pinned, reviewable commit. Use when repo-scan must be installed before running its cross-stack source-code asset audit; this ECC pointer does not perform the audit itself.

**How it works:** Taking over a large legacy codebase and need a structural overview Before major refactoring — identify what's core, what's duplicate, what's dead Auditing third-party dependencies embedded directly in source (not declared in package managers) Preparing architecture decision records for monorepo reorganization Workflow: Classify the repo surface: enumerate files, then tag each as project code, embedded third-party code, or build artifact. → Detect embedded libraries: inspect directory names, headers, license files, and version markers to identify bundled dependencies and likely versions. → Score each module: group files by module or subsystem, then assign one of the four verdicts based on ownership, duplication, and maintenance cost. → Highlight structural risks: call out dead-weight artifacts, duplicated wrappers, outdated vendored code, and modules that should be extracted, rebuilt, or deprecated. → Produce the report: return a concise summary plus the interactive HTML output with per-module drill-down so the audit can be reviewed asynchronously.. Key sections in its SKILL.md: When to Use; Installation; Core Capabilities; Analysis Depth Levels; How It Works; Examples; Best Practices; Links.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/repo-scan`

### reproduce-and-fix-issues

**Path:** `Agents-Workflows/reproduce-and-fix-issues/` · **Size:** 4 files, 29 KB · **License:** MIT

**What it does:** Reproduce triaged Slack bugs through a configured app-control adapter, verify existing fixes, and open a bounded draft pull request only after before-and-after proof. Use only from the configured Benny repro automation.

**How it works:** Wait for a trusted triage marker in the source thread. Reproduce the exact symptom through the target app's real UI. Verify an existing fix when one exists. Attempt a bounded fix only after a confirmed repro. Key sections in its SKILL.md: Hard safety rules; 1. Freeze source coordinates; 2. Wait for the triage contract; 3. Apply ownership and fix-artifact gates; Someone is explicitly fixing it; A fix artifact already exists; 4. Open an optional operations thread; 5. Load and check the control adapter.

**Contents:** references/ (3), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/automations/benny/skills/reproduce-and-fix-issues` · **Also found in:** skills: `skills/pstack/automations/benny/skills/reproduce-and-fix-issues`

### resilient_long_runs

**Path:** `Agents-Workflows/resilient_long_runs/` · **Size:** 3 files, 5 KB

**What it does:** Design every long job for an unreliable VM.

**How it works:** Key sections in its SKILL.md: Chunk the work into checkpointed passes; Check before you rerun; Size timeouts to the job; Keep every fleet stoppable; Available connectors; Alternatives for better results.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/resilient_long_runs`

### retro

**Path:** `Agents-Workflows/retro/` · **Size:** 2 files, 5 KB

**What it does:** Conduct a retrospective on a coding session.

**How it works:** The user has asked for a retrospective. You are suggesting improvements to the coding agent's environment to improve future runs. Workflow: Call the Skill tool with writing-for-agents for the style guide to steering files. → Read the primary sources for the session the user specifies. This may mean searching through session logs on this machine. If the user doesn't specify a session, default… → Look for candidates for improvement in these categories. → Navigation: how easy was it for the agent to find the right files? Are there hidden dependencies between files? Would a navigation pointer make it easier? Use when the… → Automated checks: are there automated checks that could catch errors the agent made? Linting, typing, tests, filesystem linters? Read the repo's own check command first…. Key sections in its SKILL.md: Steps; Reference; Implementation vs Review; Files.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/retro`

### rules-distill

**Path:** `Agents-Workflows/rules-distill/` · **Size:** 3 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Scan skills to extract cross-cutting principles and distill them into rules — append, revise, or create new rule files. Use when the same principle keeps recurring across skills and belongs in a rule file instead.

**How it works:** Scan installed skills, extract cross-cutting principles that appear in multiple skills, and distill them into rules — appending to existing rule files, revising outdated content, or creating new rule files. Key sections in its SKILL.md: When to Use; How It Works; Phase 1: Inventory (Deterministic Collection); Phase 2: Cross-read, Match & Verdict (LLM Judgment); Input; Extraction Criteria; Matching & Verdict; Output Format (per candidate).

**Contents:** scripts/ (2), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/rules-distill`

### safety-guard

**Path:** `Agents-Workflows/safety-guard/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Guard against destructive operations with three modes: Careful intercepts dangerous commands (rm -rf, git push --force, DROP TABLE) for confirmation, Freeze locks writes to one directory, and Guard combines both. Advisory: the agent applies these rules itself; no hook ships with it. Use when working on production systems, running agents autonomously, restricting edits to a directory, or during migrations, deploys, and data changes.

**How it works:** When working on production systems When agents are running autonomously (full-auto mode) When you want to restrict edits to a specific directory During sensitive operations (migrations, deploys, data changes) Key sections in its SKILL.md: When to Use; How It Works; Mode 1: Careful Mode; Mode 2: Freeze Mode; Mode 3: Guard Mode (Careful + Freeze combined); Unlock; Enforcement; Integration.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/safety-guard`

### santa-method

**Path:** `Agents-Workflows/santa-method/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Multi-agent adversarial verification: two independent reviewers with the same rubric must both pass before output ships, with a fix-and-re-review convergence loop and human escalation cap. Use when gating publishing, production deploys, compliance or brand-sensitive content, or hallucination-prone claims before they ship.

**How it works:** Multi-agent adversarial verification framework. Make a list, check it twice. If it's naughty, fix it until it's nice. Workflow: PASS: criterion fully met, no issues → FAIL: specific issue found (cite the exact problem). Key sections in its SKILL.md: When to Activate; Architecture; Phase Details; Phase 1: Make a List (Generate); Phase 2: Check It Twice (Independent Dual Review); Task Specification; Output Under Review; Evaluation Rubric.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/santa-method`

### search-first

**Path:** `Agents-Workflows/search-first/` · **Also fits:** Research-Writing · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Research-before-coding workflow: search npm/PyPI, MCP servers, skills, and GitHub for existing tools before writing custom code, then adopt, extend, or build. Launches the researcher agent for non-trivial needs. Use when starting a feature, adding a dependency or integration, or about to write a utility that may already exist.

**How it works:** Systematizes the "search for existing solutions before implementing" workflow. Key sections in its SKILL.md: Trigger; Workflow; Decision Matrix; How to Use; Step 0: Tool Availability Preflight; Quick Mode (inline); Full Mode (agent); Search Shortcuts by Category.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/search-first`

### setup-benny

**Path:** `Agents-Workflows/setup-benny/` · **Size:** 1 files, 14 KB · **License:** MIT

**What it does:** Configure Benny and prepare its triage and repro automations. Use when installing Benny or changing its Slack, tracker, repository, routing, control, model, or budget settings.

**How it works:** Benny ships as a dormant automation pack inside pstack. The plugin manifest exposes only pstack's normal skill root; this file and the two operational files are not slash skills. Key sections in its SKILL.md: 1. Copy the pack and enable shared pstack skills; 2. Adapt the configuration; 3. Fill the required choices; 4. Check integration capabilities; 5. Prepare the routing map; 6. Verify the control adapter; 7. Prepare the live automations; First-time creation.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/automations/benny/skills/setup-benny` · **Also found in:** skills: `skills/pstack/automations/benny/skills/setup-benny`

### setup-pstack

**Path:** `Agents-Workflows/setup-pstack/` · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Configure which models pstack uses per role and at what reasoning budget. Detects your available models and writes an always-applied rule that overrides the skill defaults. Use for /setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.

**How it works:** Write ~/.cursor/rules/pstack-models.mdc, an always-applied rule that sets pstack's model per role. Key sections in its SKILL.md: Steps; 1. Detect available models; 2. Load current state; 3. Budget, map, and confirm; 4. Validate; 5. Write the rule; 6. Confirm; 7. Offer a verification skill (optional).

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/setup-pstack` · **Also found in:** skills: `skills/pstack/skills/setup-pstack`

### show-me-your-work

**Path:** `Agents-Workflows/show-me-your-work/` · **Size:** 3 files, 8 KB · **License:** MIT

**What it does:** Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what, why, evidence, result). Local by default; commit it when a reviewer needs the trail to trust the result. Use for /show-me-your-work, autonomous or multi-phase runs, or work a human reviews after stepping away.

**How it works:** A single TSV file, one row per decision. Cells stay single-line. Evidence is a pointer, not prose. Key sections in its SKILL.md: The format; Logging a row; Where it lives; Rules; Audit the log against the transcript; Cross-model review of the trail; Reviewing the trail; Composing this skill.

**Contents:** references/ (1), scripts/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/show-me-your-work` · **Also found in:** skills: `skills/pstack/skills/show-me-your-work`

### skill-comply

**Path:** `Agents-Workflows/skill-comply/` · **Size:** 23 files, 136 KB · **License:** MIT (ECC upstream)

**What it does:** Visualize whether skills, rules, and agent definitions are actually followed — auto-generates scenarios at 3 prompt strictness levels, runs agents, classifies behavioral sequences, and reports compliance rates with full tool call timelines. Use when checking whether agents actually follow the skills, rules, and definitions they were given, rather than assuming they do.

**How it works:** Measures whether coding agents actually follow skills, rules, or agent definitions by: 1. Auto-generating expected behavioral sequences (specs) from any .md file 2. Auto-generating scenarios with decreasing prompt strictness (supportive → neutral → competing) 3. Running claude -p and capturing tool call traces via stream-json 4. Classifying tool calls against spec steps using LLM (not regex) 5. Checking temporal ordering deterministically 6. Generating self-contained reports with spec, prompts, and timelines Key sections in its SKILL.md: Supported Targets; When to Activate; Usage; Key Concept: Prompt Independence; Report Contents; Advanced (optional).

**Contents:** scripts/ (10), tests/ (5), fixtures/ (3), prompts/ (3), root: SKILL.md, pyproject.toml

**Source:** ECC — `build-anything/ECC/skills/skill-comply`

### skill-host-compat

**Path:** `Agents-Workflows/skill-host-compat/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Lint ECC skills for Codex/Cursor-safe frontmatter and Claude-only substitutions before a skill PR.

**How it works:** Run the same host-compat gate CI uses on skills/ before opening a skill PR. The check is for Codex and Cursor copies, not Claude-only runtime quality. Key sections in its SKILL.md: When to Activate; Core Concepts; Code Examples; Anti-Patterns; Best Practices; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/skill-host-compat`

### skill-scout

**Path:** `Agents-Workflows/skill-scout/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Search existing local, marketplace, GitHub, and web skill sources before creating a new skill. Use when the user wants to create, build, fork, or find a skill for a workflow.

**How it works:** Use this skill before creating a new skill. The goal is to avoid duplicating existing community or marketplace work, while still vetting anything external before adoption. Key sections in its SKILL.md: When to Use; How It Works; Step 1 - Capture Intent; Step 2 - Search Local Sources; Step 3 - Search Remote Sources; Step 4 - Vet External Matches; Step 5 - Rank Results; Step 6 - Present Decision Options.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/skill-scout`

### skill-stocktake

**Path:** `Agents-Workflows/skill-stocktake/` · **Size:** 4 files, 27 KB · **License:** MIT (ECC upstream)

**What it does:** Use when auditing Claude skills and commands for quality. Supports Quick Scan (changed skills only) and Full Stocktake modes with sequential subagent batch evaluation.

**How it works:** Slash command (/skill-stocktake) that audits all Claude skills and commands using a quality checklist + AI holistic judgment. Supports two modes: Quick Scan for recently changed skills, and Full Stocktake for a complete review. Key sections in its SKILL.md: Scope; Targeting a specific project; Modes; Quick Scan Flow; Full Stocktake Flow; Phase 1 — Inventory; Phase 2 — Quality Evaluation; Phase 3 — Summary Table.

**Contents:** scripts/ (3), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/skill-stocktake`

### strategic-compact

**Path:** `Agents-Workflows/strategic-compact/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Suggests manual context compaction at logical intervals to preserve context through task phases rather than arbitrary auto-compaction. Use when a session is approaching a context limit and a task phase is a natural place to compact.

**How it works:** Suggests manual /compact at strategic points in your workflow rather than relying on arbitrary auto-compaction. Workflow: Context size (primary) — Reads the latest usage record from the session transcript (transcriptpath in the hook payload) and sums inputtokens + cachereadinputtokens +… → Tool-call count (secondary) — Counts tool invocations in session; suggests at a configurable threshold (default: 50 calls), then every 25 calls after. Key sections in its SKILL.md: When to Activate; Why Strategic Compaction?; How It Works; Hook Setup; Configuration; Compaction Decision Guide; What Survives Compaction; Best Practices.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/strategic-compact`

### swarm

**Path:** `Agents-Workflows/swarm/` · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration.

**How it works:** Fan out N parallel cloud workers. They may cover separate slices, race the same brief, or mix both. The parent waits, aggregates, and returns one report. Key sections in its SKILL.md: Start; Phase A: Frame; Phase B: Fan out; Phase C: Aggregate; Phase D: Report.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/swarm` · **Also found in:** skills: `skills/pstack/skills/swarm`

### team-agent-orchestration

**Path:** `Agents-Workflows/team-agent-orchestration/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Run team-based orchestration for agent squads: work items with owners and scope, agent Kanban state, branch isolation, control pane visibility, and merge gates. Use when coordinating multiple agents in parallel across branches or worktrees — multi-agent fan-out, agent Kanban, squad coordination, or merging agent output into one product.

**How it works:** Use this skill when agents are being managed like a team rather than a single assistant. The purpose is to make team-based orchestration reliable: clear work items, explicit ownership, agent Kanban state, branch isolation, control pane visibility, and merge gates. Workflow: Put the task-local harness under the card owner. → Store inputs and outputs on the card. → Require an eval before moving from Running to Review. → Promote the harness to a shared skill only after repeat use.. Key sections in its SKILL.md: When To Activate; Operating Model; Agent Kanban; Team-Based Orchestration Flow; Control Pane Requirements; Dynamic Workflow Compatibility; Failure Modes To Watch; Output Standard.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/team-agent-orchestration`

### team-builder

**Path:** `Agents-Workflows/team-builder/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Interactive picker that discovers available agent personas via the claude agents command and agents/ markdown globs, groups them into domains, has the user select up to five, dispatches them in parallel on one task, and synthesizes agreements and conflicts into a unified report. Use when composing a team of agents, browsing available agent personas, or running several specialist agents in parallel.

**How it works:** Interactive menu for browsing and composing agent teams on demand. Works with flat or domain-subdirectory agent collections. Key sections in its SKILL.md: When to Use; Prerequisites; Configuration; How It Works; Step 1: Discover Available Agents; Step 2: Present Domain Menu; Step 3: Handle Selection; Step 4: Spawn Agents in Parallel.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/team-builder`

### team-workflow

**Path:** `Agents-Workflows/team-workflow/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design the team's operating rhythm — task management, collaboration rituals, and tooling. Use when the day-to-day cadence needs structure. For a time-boxed sprint, use design-sprint-plan.

**How it works:** You are an expert in designing efficient design team workflows and collaboration practices. Workflow: Discovery: Research and problem framing → Exploration: Concept generation and evaluation → Refinement: Detailed design and specification → Handoff: Developer delivery and support → QA: Implementation verification. Key sections in its SKILL.md: What You Do; Workflow Components; Task Management; Collaboration Rituals; Communication Norms; Tooling Stack; Design-Development Collaboration; Workflow Stages.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-ops/skills/team-workflow`

### terminal-opener

**Path:** `Agents-Workflows/terminal-opener/` · **Size:** 3 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Open an executable and its argument array in a visible terminal window through a reusable, shell-free launch plan with dry-run, JSON, capability detection, detached fallback, and standalone recovery modes. Use when Codex needs to open an interactive CLI, SSH session, local development process, sandbox, or other argv-based command in a new host terminal; diagnose whether a supported terminal is available; or provide an actionable plan when the requested terminal is unsupported.

**How it works:** Use scripts/open-terminal.js to preserve an executable and every argument as separate process entries. Never interpolate a shell command string. Keep every spawn on shell: false. Default to a non-launching plan. Use --launch only after the user explicitly requests a real window and the argv has been reviewed. The launched process inherits the full environment of the calling process, including secret-bearing variables. The launcher does not filter the environment. Run it from a shell whose environment is safe to… Key sections in its SKILL.md: Launch a command; Recover from terminal configuration; Inspect before launch.

**Contents:** agents/ (1), scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/terminal-opener`

### terminal-ops

**Path:** `Agents-Workflows/terminal-ops/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first repo execution workflow for ECC. Use when the user wants a command run, a repo checked, a CI failure debugged, or a narrow fix pushed with exact proof of what was executed and verified.

**How it works:** Use this when the user wants real repo execution: run commands, inspect git state, debug CI or builds, make a narrow fix, and report exactly what changed and what was verified. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; Workflow; 1. Resolve the working surface; 2. Read the failing surface first; 3. Keep the fix narrow; 4. Report exact execution state.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/terminal-ops`

### to-questionnaire

**Path:** `Agents-Workflows/to-questionnaire/` · **Size:** 2 files, 3 KB

**What it does:** Turn a decision you can't fully answer into a questionnaire for someone else to fill in.

**How it works:** Turn something the user can't answer alone into a questionnaire: a Markdown document they hand to one person to fill in async, or fill out together over a meeting. The recipient holds knowledge the user lacks; the questionnaire pulls it out of them. Key sections in its SKILL.md: Document structure; Context; How to answer; &lt;Theme heading&gt;; What load is the system expected to handle at launch?; Anything else?.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/to-questionnaire`

### to-spec

**Path:** `Agents-Workflows/to-spec/` · **Size:** 2 files, 3 KB

**What it does:** Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.

**How it works:** This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know. Workflow: Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect… → Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed,… → Write the spec using the template below, then publish it to the project issue tracker. Apply the ready-for-agent triage label - no need for additional triage.. Key sections in its SKILL.md: Process; Problem Statement; Solution; User Stories; Implementation Decisions; Testing Decisions; Out of Scope; Further Notes.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/to-spec`

### to-tickets

**Path:** `Agents-Workflows/to-tickets/` · **Size:** 2 files, 6 KB

**What it does:** Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).

**How it works:** Break a plan, spec, or conversation into a set of tickets: tracer-bullet vertical slices, each declaring the tickets that block it. Key sections in its SKILL.md: Process; 1. Gather context; 2. Explore the codebase (optional); 3. Draft vertical slices; 4. Quiz the user; 5. Publish the tickets to the configured tracker; Parent (optional); What to build.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/to-tickets`

### token-budget-advisor

**Path:** `Agents-Workflows/token-budget-advisor/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Offer a choice of response depth (25%/50%/75%/100%) with token estimates before answering, then answer at that level. Use when the user asks to control response length or token budget, such as 'token budget', 'short version', 'brief answer', 'respuesta corta vs larga', 'cuántos tokens', 'ahorrar tokens', 'responde al 50%', 'dame la versión corta', 'quiero controlar cuánto usas'. Skip if depth is already set this session or 'token' means an auth/payment token.

**How it works:** Intercept the response flow to offer the user a choice about response depth before Claude answers. Key sections in its SKILL.md: When to Use; How It Works; Step 1 — Estimate input tokens; Step 2 — Estimate response size by complexity; Step 3 — Present depth options; Step 4 — Respond at the chosen level; Shortcuts — skip the question; Precision note.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/token-budget-advisor`

### token-card

**Path:** `Agents-Workflows/token-card/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Render a token-usage stat card from local Claude Code, Codex, Gemini CLI, and OpenCode session logs and commit it into the repository as a file. Use when someone wants a current usage figure in a README, or asks for a shareable card of their coding-agent activity.

**How it works:** Produce an SVG card summarising this machine's AI coding agent usage — total tokens, equivalent API cost, current streak, and the split across agents — and write it into the working tree as a file the README can reference. Workflow: Ask before the first download. npx fetches the package from the npm registry and → Configure, unless this is a dry run. If .tokenchit.json is absent, run: → Render the card. The bare command writes to the configured output — tokenchit.svg → Report and offer. Print the figures it produced — tokens, equivalent cost, streak,. Key sections in its SKILL.md: When to Activate; The tool this runs; Workflow; Output; Notes.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/token-card`

### triage

**Path:** `Agents-Workflows/triage/` · **Size:** 4 files, 19 KB

**What it does:** Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs.

**How it works:** Move issues on the project issue tracker through a small state machine of triage roles. Workflow: Unlabeled: never triaged. → needs-triage: evaluation in progress. → needs-info with reporter activity since the last triage notes: needs re-evaluation.. Key sections in its SKILL.md: Reference docs; Roles; Invocation; Show what needs attention; Triage a specific issue or PR; Quick state override; Needs-info template; Triage Notes.

**Contents:** agents/ (1), root: AGENT-BRIEF.md, OUT-OF-SCOPE.md, SKILL.md

**Source:** custom-skills — `custom-skills/triage`

### triage-issue-reports

**Path:** `Agents-Workflows/triage-issue-reports/` · **Size:** 2 files, 12 KB · **License:** MIT

**What it does:** Triage Slack issue reports with one thread-only verdict, evidence review, cause-aware routing, tracker dedupe, and fail-closed ticket creation. Use only from the configured Benny triage automation.

**How it works:** Classify one Slack report and post one useful verdict in its source thread. Create a tracker issue only for a clear, new bug. Do not reproduce or fix it here. Key sections in its SKILL.md: Hard safety rules; 1. Freeze source coordinates; 2. Read the whole report; 3. Trace cause before routing; 4. Classify; Bug; Performance; Feature request.

**Contents:** references/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/automations/benny/skills/triage-issue-reports` · **Also found in:** skills: `skills/pstack/automations/benny/skills/triage-issue-reports`

### unified-memory

**Path:** `Agents-Workflows/unified-memory/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Share durable, inspectable context and handoffs between Claude, Codex, Hermes, Cursor, OpenCode, and other agents through the local ECC Memory Vault. Use when an agent must save work state, transfer context, resume another agent's task, or search shared project knowledge.

**How it works:** Use the ECC Memory Vault as the common context layer between harnesses. The vault stores portable ecc.memory.v1 Markdown documents rather than harness-specific transcripts or inboxes. Key sections in its SKILL.md: Runtime Prerequisite; When To Use; Vault Scopes; Workflow; 1. Recall before writing; Recall is evidence, not certainty; 2. Save context; 3. Hand off work.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/unified-memory`

### unified-notifications-ops

**Path:** `Agents-Workflows/unified-notifications-ops/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Operate notifications as one ECC-native workflow across GitHub, Linear, desktop alerts, hooks, and connected communication surfaces. Use when the real problem is alert routing, deduplication, escalation, or inbox collapse.

**How it works:** Use this skill when the real problem is not a missing ping. The real problem is a fragmented notification system. Workflow: source → gate → shape: immediate alert, digest, queue, or dashboard-only → channel → action. Key sections in its SKILL.md: When to Use; Preferred Surface; Non-Negotiable Rules; Event Pipeline; Default Severity Model; Workflow; 1. Inventory the current surface; 2. Decide what deserves interruption.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/unified-notifications-ops`

### wait-what

**Path:** `Agents-Workflows/wait-what/` · **Size:** 2 files, 554 B

**What it does:** Stop. That last message did not land: re-pitch it.

**How it works:** Wait, I don't understand where you've got to here. Re-pitch that: give me a little bit of context, talk in ASD-STE100 Simplified Technical English, and use the ubiquitous language from GLOSSARY.md (follow GLOSSARY-MAP.md to the right one if the repo has more than one).

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/wait-what`

### wayfinder

**Path:** `Agents-Workflows/wayfinder/` · **Size:** 2 files, 12 KB

**What it does:** Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear.

**How it works:** A loose idea has arrived, too big for one agent session, and wrapped in fog: the way from here to the destination isn't visible yet. Wayfinding is about finding that way, not charging at the destination. This skill charts the way as a shared map on the repo's issue tracker, then works its decision tickets (questions whose resolution is a decision, not slices of a build to execute) one at a time until the route is clear. Key sections in its SKILL.md: Plan, don't do; Refer by name; The Map; The map body; Destination; Notes; Decisions so far; Not yet specified.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/wayfinder`

### workspace-surface-audit

**Path:** `Agents-Workflows/workspace-surface-audit/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Audit the active repo, MCP servers, plugins, connectors, env surfaces, and harness setup, then recommend the highest-value ECC-native skills, hooks, agents, and operator workflows. Use when the user wants help setting up Claude Code or understanding what capabilities are actually available in their environment.

**How it works:** Read-only audit skill for answering the question "what can this workspace and machine actually do right now, and what should we add or enable next?" Key sections in its SKILL.md: When to Use; Non-Negotiable Rules; Audit Inputs; Audit Process; Phase 1: Inventory What Exists; Phase 2: Benchmark Against Official and Installed Surfaces; Phase 3: Turn Gaps Into ECC Decisions; Output Format.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/workspace-surface-audit`

### writing-for-agents

**Path:** `Agents-Workflows/writing-for-agents/` · **Also fits:** Research-Writing · **Size:** 3 files, 14 KB

**What it does:** Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.

**How it works:** Reference for writing any document an agent consumes: a skill, an AGENTS.md / CLAUDE.md, a doc reached by a pointer. The packaging differs; the writing does not: the same levers make each one predictable, since the agent takes the same process every run rather than producing the same output. Workflow: Clarity: can the agent tell done from not-done? A vague bound ("understanding reached") invites premature completion: ending the step before it is genuinely done,… → Demand: how much it requires. "Every modified model accounted for" forces thorough work where "produce a change list" does not. Demand drives legwork (the digging the…. Key sections in its SKILL.md: Context pointers; The two loads; Information hierarchy; Steps and completion criteria; When to split; Leading words; Pruning.

**Contents:** agents/ (1), root: SKILL-MECHANICS.md, SKILL.md

**Source:** custom-skills — `custom-skills/writing-for-agents`

## Video (57 skills)

### ad-creative-video

**Path:** `Video/ad-creative-video/` · **Size:** 4 files, 28 KB

**What it does:** This skill should be used when the user asks to "make a video ad", "create an animated ad", "build a performance/UGC-style ad", "batch-produce ad creative variations", "generate ad variants for A/B testing", "swap headline/offer/CTA across many ad versions", or "export one ad in multiple aspect ratios for Meta/TikTok/Reels". Covers ad hook structures, hook→CTA message-match, data-driven variant generation (1 template × CSV = N ads), multi-aspect export, and platform specs.

**How it works:** Build ONE motion-graphics ad template, then mass-produce variants from a data table — different hooks, offers, CTAs, and products — so a performance marketer can A/B test dozens of versions across placements and aspect ratios. The craft is making the template fully data-driven and message-matched, so 40 variants stay on-brand and only the tested variable changes. Key sections in its SKILL.md: When to use; The two rules that make variants worth running; Ad anatomy (15–30s); Hook taxonomy (the field you vary most); Data-driven template (everything is a prop); 1 template × CSV = N variants; Multi-aspect export; Output checklist.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/ad-creative-video`

### after-effects

**Path:** `Video/after-effects/` · **Size:** 10 files, 57 KB

**What it does:** This skill should be used when the user asks anything about Adobe After Effects — to "write an After Effects expression", "make a wiggle / loopOut / inertial bounce", "rig a control with a slider / null", "build a MOGRT / Essential Graphics template", "export AE to Lottie or Media Encoder"; OR to "export from After Effects", "export with transparency / an alpha channel", "fix a black background on export", "choose ProRes vs H.264", "which codec / what bitrate for 1080p / 4K", "stop H.264 disappearing from the Render Queue"; OR when "After Effects is slow / laggy / crashing / froze", "RAM preview won't play in real time", "AE is using all my memory / render takes forever", "how do I speed up…

**How it works:** After Effects is GUI software, so this skill delivers knowledge and ready-to-paste assets — expressions, rig setups, export checklists, diagnostic flows, naming schemes, and ExtendScript — rather than a rendered file. It is a hub covering four domains; route to the matching reference for depth and complete recipes. Key sections in its SKILL.md: Routing; Expressions & rigging; Export recipes; Performance triage; Project hygiene; Reference files.

**Contents:** references/ (5), scripts/ (3), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/after-effects` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/after-effects`

### anidoodle

**Path:** `Video/anidoodle/` · **Also fits:** Animations · **Size:** 1310 files, 13.3 MB

**What it does:** Code-drawn stills, films, 3D motion graphics, explainers and web animations in 32 styles, with scores, narration and subtitles. Use when asked for an illustration, animation, video or drawing lesson.

**How it works:** Pictures, films and interactive pieces drawn entirely in code, in 2D or in 3D. One pure function paints every frame; another composes the score and plays it. The same source rebuilds the same pixels and the same sound on any machine, at any size, at any length. Eight acoustic instruments can play recordings of real ones from an optional download. ASK the user before any score work; never download unasked. Key sections in its SKILL.md: Start by asking, then build; What are you making?; The seven laws; Workflows; The craft bar; The engine; Worked examples; Honest limits.

**Contents:** engine/ (1187), references/ (76), example/ (42), styles/ (3), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/anidoodle`

### audiogram

**Path:** `Video/audiogram/` · **Size:** 3 files, 20 KB

**What it does:** This skill should be used when the user asks to "make an audiogram", "turn a podcast into a video", "create a waveform video", "make a podcast clip video", "convert audio to video", "animate a waveform/audio bars", "add a moving waveform to my voiceover", or "make a square/vertical clip for a podcast quote". Covers amplitude-driven waveforms, frequency bars, synced captions, cover-art layout, a progress bar, and 1:1 / 9:16 social framing.

**How it works:** Turn an audio clip — a podcast highlight, a voiceover, a quote — into a short, captioned video that stops the scroll in a muted feed. The moving element (a waveform or equalizer bars) signals "there is sound here," the captions carry the message for the 80% who watch on mute, and cover art + title + a progress bar give it a finished, branded frame. Key sections in its SKILL.md: When to use; The one rule that prevents 90% of bugs; Two ways to render the wave; Long files: don't load the whole episode; The layout; Captions synced to speech; Social framing; Output checklist.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/audiogram`

### beat-sync-editing

**Path:** `Video/beat-sync-editing/` · **Size:** 3 files, 20 KB

**What it does:** This skill should be used when the user asks to "cut to the beat", "fix the pacing", "edit this sequence", "sync cuts to music/BPM", "add a match cut / J-cut / L-cut", "build a speed ramp", or "plan a shot sequence / edit timeline". Covers editing rhythm, transitions, retiming, and translating an edit plan to an NLE or a code timeline (Remotion/AE frames).

**How it works:** The timeline craft: how clips and beats assemble into a piece that feels right. Editing is temporal design — when a cut lands matters as much as what is on screen. This skill turns musical and narrative structure into concrete cut points, transitions, and retimes, expressible in an NLE or as frame numbers in code. Key sections in its SKILL.md: When to use; Decision tree; Motion Personality → cut rhythm; Core workflow; 1. Find the grid: BPM → frames; 2. Hide the seam: cut on action / motion; 3. Choose transitions with intent; 4. Retime: speed ramps.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/beat-sync-editing` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/beat-sync-editing`

### caption-animation

**Path:** `Video/caption-animation/` · **Size:** 3 files, 22 KB

**What it does:** This skill should be used when the user asks to "add animated captions", "make TikTok captions", "karaoke captions", "word-by-word subtitles", "auto subtitles", "highlight the active word", "burn in captions to a video", "sync captions to a voiceover/narration", or "turn an SRT/transcript into animated text". Covers word-level timing from Whisper, per-word pop/scale-in, active-word highlight, 9:16 safe-area placement, readable type, and burn-in vs sidecar SRT/VTT.

**How it works:** Turn a transcript or voiceover into word-timed, scroll-stopping captions: each word pops in on the syllable, the active word highlights, and the text stays glued to the narration. Build the kind of captions that drive watch-time on TikTok, Reels, and Shorts — readable, on-beat, and inside the safe area. Key sections in its SKILL.md: When to use; The pipeline; Two non-negotiable rules; Word timing from a transcript; Per-word pop-in (Remotion); Pages, not walls of text; Web/CSS pop (no Remotion); Readable type and safe-area placement (9:16, 1080×1920).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/caption-animation`

### chart-animation

**Path:** `Video/chart-animation/` · **Size:** 4 files, 26 KB

**What it does:** This skill should be used when the user asks to "make a bar chart race", "turn a CSV into a video", "build an animated data visualization", "create an animated statistics video", "animate a chart/graph", "make a number counter/ticker", "animate a ranking over time", or "batch-render one chart template across many datasets". Covers data-driven keyframing, value interpolation, rank transitions, counters, pacing, annotation, and template×data batch output.

**How it works:** Turn a dataset into a chart that moves with intent: a bar chart race, a growing line, a count-up stat. The craft is mapping numbers to pixels every frame, easing the value (not just the opacity), and pacing the data so a viewer can actually read it. Key sections in its SKILL.md: When to use; The one rule that prevents 90% of bugs; Map data → pixels; Easing value changes; Counters / number tickers; Bar chart race — rank transitions; Pacing data over time; Labeling & annotation.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/chart-animation`

### countdown-video

**Path:** `Video/countdown-video/` · **Also fits:** Animations · **Size:** 4 files, 25 KB

**What it does:** This skill should be used when the user asks to "make a countdown timer video", "create a countdown animation", "build a stream starting soon countdown", "do an event/launch/sale countdown", "animate a mm:ss or dd:hh:mm:ss timer", "add digit roll/flip transitions to a counter", or "loop a countdown background". Covers frame-accurate (drift-free) timers, digit flip/roll motion, time formatting, and a configurable duration prop.

**How it works:** Make a countdown that ends exactly when it should. The whole craft is one idea: derive the remaining time from the frame (or a monotonic timestamp), then format and animate that number — never count down with a setInterval. Covers livestream "starting soon" screens, launch/sale countdowns, and looping backgrounds. Key sections in its SKILL.md: When to use; The one rule: drive the number from the clock, never a tick; Frame-accurate countdown (Remotion → MP4); Web timer (live page, requestAnimationFrame); Time formatting; Digit roll / flip transitions; Looping background; Output checklist.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/countdown-video`

### fal-ai-media

**Path:** `Video/fal-ai-media/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Unified media generation via fal.ai MCP — image, video, and audio. Covers text-to-image (Nano Banana), text/image-to-video (Seedance, Kling, Veo 3), text-to-speech (CSM-1B), and video-to-audio (ThinkSound). Use when the user wants to generate images, videos, or audio with AI.

**How it works:** Generate images, videos, and audio using fal.ai models via MCP. Key sections in its SKILL.md: When to Activate; MCP Requirement; MCP Tools; Image Generation; Nano Banana 2 (Fast); Nano Banana Pro (High Fidelity); Common Image Parameters; Image Editing.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/fal-ai-media`

### figma

**Path:** `Video/figma/` · **Size:** 4 files, 15 KB

**What it does:** Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read as states, not slides), shaders and connector-assisted motion. Use when the person asks to use a Figma design, frame, logo or brand in a video; a bare figma.com link is not that ask.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Access; Commands; Motion (connector); Shaders; Storyboards: frames are KEYFRAMES, not slides.

**Contents:** scripts/ (3), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/figma`

### hyperframes

**Path:** `Video/hyperframes/` · **Size:** 87 files, 1.2 MB

**What it does:** Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, music videos, charts, maps, vertical clips, title cards, captions and overlays. Holds the render contract, the work loop and what each kind of video needs.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Contract; Keep it editable; Work loop; The HyperFrames desktop app; What to read.

**Contents:** assets/ (48), references/ (23), scripts/ (15), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/hyperframes`

### hyperframes-cli

**Path:** `Video/hyperframes-cli/` · **Size:** 14 files, 136 KB

**What it does:** HyperFrames CLI - scaffold, check frames, edit timelines, preview, render, share and project history; read JSON and recover from failures.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Commands by job; The loop; Edit the timeline; Project history; Render where; When a command fails; References.

**Contents:** references/ (13), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/hyperframes-cli`

### hyperframes-registry

**Path:** `Video/hyperframes-registry/` · **Size:** 13 files, 85 KB

**What it does:** About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captions, charts, map overlays, 3D, camera moves. Use it before hand-building any named visual (CRT scanlines, glitch, film grain, a chart); also for hyperframes add and catalog.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Find and install; What's in it; Wiring; Contributing.

**Contents:** references/ (10), examples/ (2), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/hyperframes-registry`

### javascript-animation

**Path:** `Video/javascript-animation/` · **Size:** 10 files, 68 KB

**What it does:** This skill should be used when the user asks to "draw every frame in JavaScript", "make an animation with no image assets", "animate this in code / on a canvas", "make a hand-drawn style animated video", "turn this into a short animated film", "make an animated explainer drawn in code", "make an animated story / picture book of my photos", or "make a zero-asset animation like the Opus 5.5 ones". Produces a single self-contained HTML file whose frames are computed on an HTML canvas (seekable, deterministic), renders it to MP4, and self-checks the result. Pairs with the soundtrack skill for code-synthesized music. NOT for charts from data (use chart-animation) or 3D/WebGL (use…

**How it works:** Make short animated films where every pixel is computed: no images, no fonts to load, no libraries. One HTML file holds the whole piece; a headless browser seeks it frame by frame into an MP4. Key sections in its SKILL.md: Model; Default flow: don't stop to ask; Self-check (the agent does this; the user never sees it); Only if triggered; Rules that prevent the common failures; Files.

**Contents:** references/ (5), scripts/ (3), templates/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/javascript-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/javascript-animation`

### launch-video

**Path:** `Video/launch-video/` · **Size:** 3 files, 14 KB

**What it does:** This skill should be used when the user asks to "make a launch video", "create a product hype/sizzle film", "build a teaser/trailer for a drop", "do a reveal montage with an end-card CTA", "cut a hero video to the beat", or "export a launch film in 16:9/9:16/1:1". Covers the hook→tease→reveal→feature-montage→end-card arc and multi-aspect export.

**How it works:** Make a premium, high-energy 15–60s launch film that stops the scroll and converts. Build the classic arc — hook → tease → reveal → feature montage → end-card CTA — cut to the music, and export for every platform aspect. Key sections in its SKILL.md: When to use; The arc; Two non-negotiable rules; Beat-synced reveal on the drop; Kinetic feature montage; End card; Multi-aspect export; Output checklist.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/launch-video`

### lower-thirds

**Path:** `Video/lower-thirds/` · **Size:** 3 files, 21 KB

**What it does:** This skill should be used when the user asks to "make an animated lower third", "add lower thirds", "create a name tag/name lower third", "build broadcast titles", "animate a title/name/role caption", "do a speaker name overlay", or "template lower thirds across a list of names". Covers enter/exit animation (slide/wipe/mask reveal), in/out timing & dwell, safe-area & broadcast conventions, name-vs-role type hierarchy, brand styling, and rendering one design across many names.

**How it works:** Build a clean, branded lower third — the name/role caption that lives in the bottom band of the frame — that animates in, holds long enough to read, and exits without stealing the shot. The craft is restraint: a crisp reveal, a strong type hierarchy, correct safe-area placement, and one template that drives a whole roster of speakers. Key sections in its SKILL.md: When to use; Anatomy; Three rules that prevent cheap-looking titles; Enter & exit animations; In/out timing & dwell; Safe area & broadcast conventions; Type hierarchy & brand styling; Templating one design across a list.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/lower-thirds`

### manim

**Path:** `Video/manim/` · **Size:** 5 files, 18 KB

**What it does:** This skill should be used when the user asks to "make a math animation", "animate an equation", "use Manim", "make a 3Blue1Brown-style video", "plot or animate a graph/function", "visualize a math/physics/CS concept", "morph one formula into another", "animate a geometric proof", or "render a math explainer". Covers Manim Community Edition — Scenes, Mobjects, animations, LaTeX/MathTex, graphs, updaters/ValueTracker, 3D, and rendering to MP4/GIF via the CLI.

**How it works:** Manim (Mathematical Animation Engine, Community Edition) renders explanatory math/physics/CS videos from Python — the engine behind 3Blue1Brown-style motion. Every scene is declarative: you build vector objects, play timed animations over them, and render a deterministic MP4/GIF from the CLI. Best-in-class for moving equations, transforming formulas, animated graphs, and geometric intuition. Key sections in its SKILL.md: When to use; Setup & render; The three building blocks; Math, text & equations; Graphs, plotting & updaters; 3D & moving camera; Deliver & verify (rendered frame → MP4); Quick reference.

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/manim` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/manim`

### manim-video

**Path:** `Video/manim-video/` · **Size:** 2 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Build reusable Manim explainers for technical concepts, graphs, system diagrams, and product walkthroughs, then hand off to the wider ECC video stack if needed. Use when the user wants a clean animated explainer rather than a generic talking-head script.

**How it works:** Use Manim for technical explainers where motion, structure, and clarity matter more than photorealism. Workflow: Define the core visual thesis in one sentence. → Break the concept into 3 to 6 scenes. → Decide what each scene proves. → Write the scene outline before writing Manim code. → Render the smallest working version first.. Key sections in its SKILL.md: When to Activate; Tool Requirements; Default Output; Workflow; Scene Planning Rules; Network Graph Default; Render Conventions; Reusable Starter.

**Contents:** assets/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/manim-video`

### map-animation

**Path:** `Video/map-animation/` · **Size:** 4 files, 30 KB

**What it does:** This skill should be used when the user asks to "make a Vox-style map animation", "animate a map zoom", "draw a route on a map", "highlight a country/region", "use Google Earth Studio", "drop pins on a map and animate them", "pan/orbit a camera over a map", or "add map graphics to an explainer video". Covers Earth Studio→After Effects camera import, GeoJSON/SVG vector map motion, pins/routes/highlights/labels, the 12fps stutter cadence, and data-driven Remotion renders.

**How it works:** Build editorial, "Vox-style" animated maps: a camera that zooms, orbits, and pans over a base map while location pins drop, routes draw on, regions highlight, and labels call out — all snapped to a deliberate 12fps stutter so motion reads as graphic, not photographic. Two production paths: photoreal base motion from Google Earth Studio composited in After Effects, and code-renderable vector maps (GeoJSON/SVG) driven from a coordinates array in Remotion or D3. Key sections in its SKILL.md: When to use; Pick the path; The signature look: 12fps stutter; Path A — Google Earth Studio → After Effects; Path B — Vector maps (GeoJSON / SVG); Overlays: pins, routes, highlights, labels; Data-driven sequencing; Output checklist.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/map-animation`

### media-use

**Path:** `Video/media-use/` · **Size:** 139 files, 2.2 MB

**What it does:** Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades and looks - with HeyGen or free local tools, and mix placed audio. Also for footage that looks dark, flat or dull, or should be stylized or hidden.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Where it comes from; Looks on real footage; Offer once, never add silently; Where to look.

**Contents:** audio/ (85), scripts/ (37), references/ (13), luts/ (2), root: .gitignore, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/media-use`

### motion-art-direction

**Path:** `Video/motion-art-direction/` · **Size:** 3 files, 17 KB

**What it does:** This skill should be used when the user asks to "direct a motion graphics video", "do creative/art direction for a video", "define a motion language", "set the tone and pacing", "make the animation feel consistent", "decide what to animate (and what not to)", "turn a brief/brand into motion choices", or needs the senior creative judgment that sits above specific techniques (gsap/lottie/shader). Covers motion language, tone & energy, pacing/rhythm, motion hierarchy, restraint, and cross-shot consistency.

**How it works:** Make the creative decisions for a motion piece before anyone animates a frame. Direction is the judgment layer: it turns a brief and a brand into a small, repeatable set of motion rules — one easing vocabulary, one timing scale, one transition family — so every shot feels like it came from the same hand. Good direction is mostly subtraction: deciding what NOT to move. Key sections in its SKILL.md: When to use; The one rule; Direction workflow; Tone & energy matrix; Motion personality (named presets); The motion-language spec; Motion hierarchy; Restraint — what NOT to animate.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/motion-art-direction` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/motion-art-direction`

### papercraft

**Path:** `Video/papercraft/` · **Size:** 66 files, 6.5 MB

**What it does:** Builds games, interactive scenes, web pages, animations and videos (any format: 16:9, a vertical 9:16 Reel, square, 4K) in a handcrafted pop-up book papercraft style, for any subject (a Mars base, a reef city, a village): printed cardstock pieces with thin cut edges that fold up on hinges from a printed ground, soft layered shadows coloured by the world, a tilt-shift macro lens, calm hinge motion and soft paper sounds, built in the browser with three.js or Canvas/SVG/CSS and no image generation needed. Use when something should look, move or sound like paper or card (pop-up, papercraft, paper diorama, cut-out, made of paper, handmade, storybook). Not for real folding instructions, printable…

**How it works:** One style, any subject: a pop-up diorama seen from inside. Illustrated cards, printed with ink on fibrous cardstock and cut out, stand up from a printed ground on hinges; they rise with a springy overshoot and settle, cast soft shadows, coloured by the world, on the ground and on each other, and are seen through a long macro lens looking down into the world, with a shallow tilt-shift focus band, as if a real paper model were photographed. Everything here comes from a shipped browser game in this style and was paid… Workflow: Brief, references, spec. Read the prompt and every reference the user gave, each by its kind (section 2), → Prove the material on one test card before building content: one printed card standing on a printed ground, → Design and build your pieces, then the world. List the 15-25 kinds of piece your subject needs and design each: → Motion. Hinges and springs from motion.md. Rise in flat-stack order: the card lying on top when folded rises → Sound (optional) from sound.md; keep it quieter and sparser than feels necessary.. Key sections in its SKILL.md: 1. The material model (what makes it read as paper); 2. Setting the direction: from the brief, or from references; 3. Before code: write the paper spec; 4. Pick the build path; 5. Workflow; 6. Fake-paper tells (ban list); 7. Starting values; 8. Check the render.

**Contents:** assets/ (44), references/ (16), scripts/ (5), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/papercraft`

### presentation-video

**Path:** `Video/presentation-video/` · **Also fits:** Design · **Size:** 4 files, 28 KB

**What it does:** This skill should be used when the user asks to "make an animated presentation", "turn a pitch deck into a video", "convert slides/a deck to video", "make a presentation video", "build a deck video", "narrate a slide deck as a video", or "auto-advance slides synced to a voiceover". Covers rebuilding slides as motion graphics with staggered build reveals, slide-to-slide transitions, and timing locked to per-slide narration.

**How it works:** Turn a deck or slide outline into a narrated, auto-advancing animated video. Each slide is rebuilt as motion graphics — staggered element reveals, real transitions, timing locked to the voiceover — not a screen-recording of someone clicking through PowerPoint. Workflow: Outline → script. One slide = one idea + the exact narration line(s). This is the source of truth. → Generate/record narration per slide. One audio file per slide (TTS or recorded). → Measure audio → set slide durations. getAudioDurationInSeconds → frames (the rule above). → Build slide components with staggered reveals tied to useCurrentFrame(). → Sequence with &lt;TransitionSeries&gt;; add title + section dividers.. Key sections in its SKILL.md: When to use; Rebuild, don't record; Narrative flow: the deck is one argument, not N slides; Tension → resolution (the pitch spine); Pacing: keep the build in sync with the voice; The one rule: narration owns the clock; Build reveals: animate to reveal, never to decorate; Slide-to-slide transitions.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/presentation-video`

### remotion-best-practices

**Path:** `Video/remotion-best-practices/` · **Size:** 133 files, 457 KB

**What it does:** Router for all Remotion skills

**How it works:** Users may make edits in the code outside of the conversation. Key sections in its SKILL.md: Preserve user changes; Creating a video; New project setup; React Markup Best Practices; Elements; Maps; Multimedia; Interactivity.

**Contents:** remotion-markup/ (59), remotion-maps/ (23), remotion-captions/ (6), remotion-multimedia/ (6), remotion-saas/ (6), remotion-create/ (5), remotion-interactivity/ (5), remotion-render/ (5), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-best-practices` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-best-practices`; ui-skills: `ui-skills/PanelUI/.agents/skills/remotion-best-practices`

### remotion-captions

**Path:** `Video/remotion-captions/` · **Size:** 6 files, 17 KB

**What it does:** Transcribing, displaying and animating captions

**How it works:** All captions must be processed in JSON. The captions must use the Caption type which is the following: Key sections in its SKILL.md: Generating captions; Displaying captions; Importing captions; Post-creation.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, display-captions.md, import-srt-captions.md, transcribe-captions.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-captions` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-captions`

### remotion-create

**Path:** `Video/remotion-create/` · **Size:** 5 files, 6 KB

**What it does:** Create a new Remotion video

**How it works:** These are instructions for making a new Remotion project and composition. If this is not the next task, see Remotion Best Practices (remotion-best-practices skill) Key sections in its SKILL.md: Scaffold a project; Empty folder; Non-empty folder; Open the preview before building the video; Designing a video; Is this a timeline of clips?; Is this a multi-scene video?; Interactivity Best Practices.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, tailwind.md, video-layout.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-create` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-create`

### remotion-docs

**Path:** `Video/remotion-docs/` · **Also fits:** Research-Writing · **Size:** 3 files, 3 KB

**What it does:** Search Remotion documentation

**How it works:** This skill teaches you how to discover and read current Remotion documentation. If this is not relevant, load Remotion Best Practices (remotion-best-practices skill) instead. Workflow: Search Algolia for the concept or API you need. → Pick the most relevant URL(s) from the results. → Fetch each URL with the .md suffix. → Implement using the current documentation rather than memorized API knowledge.. Key sections in its SKILL.md: Searching the docs; Fetching a page as Markdown; Workflow.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-docs` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-docs`

### remotion-elements

**Path:** `Video/remotion-elements/` · **Size:** 3 files, 7 KB

**What it does:** Installs Elements, reusable video components such as titles, backgrounds, charts and caption styles, into a Remotion project with npx remotion elements use. Registers Element libraries in Remotion Studio with npx remotion elements add-library. Use when given an Element page URL or an Element library URL, or when a video needs a ready-made component.

**How it works:** An Element is a reusable video component written in React. Element libraries publish each Element on its own page, the Element page. Installing an Element copies its source code into the project. The user owns that copy and can edit it and combine it with other Elements like any other component. Key sections in its SKILL.md: Element libraries; Install an Element library; Add an Element; 1. Get the Element page URL and install its Element library; 2. Dry run; 3. Install; 4. Adapt and preview; Reference.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-elements` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-elements`

### remotion-interactivity

**Path:** `Video/remotion-interactivity/` · **Size:** 5 files, 24 KB

**What it does:** Structures Remotion markup so layers, timing and styles are editable in Remotion Studio. Use when writing a new composition or restructuring existing markup.

**How it works:** Make markup editable in Studio by default. Keep a part programmatic only if it is generated from external data or computed per frame, and tell the user it won't be editable. Text you write yourself is not external data. Key sections in its SKILL.md: Choose schema fields; Make an HTML element interactive using Interactive; Prefer inline text; Give interactive elements a descriptive name; Keep all CSS styles inline; Animate using interpolate(); Keep SVG paths editable with Interactive.Path; Morph paths using inline interpolatePaths().

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, inline-effects.md, timeline-structure.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-interactivity` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-interactivity`

### remotion-license

**Path:** `Video/remotion-license/` · **Size:** 3 files, 2 KB

**What it does:** Find Remotion license information, FAQs, terms, and where to buy a license.

**How it works:** For questions about Remotion licensing, read the relevant resource:

**Contents:** agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-license` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-license`

### remotion-maps

**Path:** `Video/remotion-maps/` · **Size:** 23 files, 107 KB

**What it does:** Remotion Map animation knowledge

**How it works:** Choose exactly one technique from the intended shot, then load only that technique's TECHNIQUE.md. Every technique directory is self-contained and may be removed without breaking the others. Key sections in its SKILL.md: Static map; Mapbox; MapLibre; MapTiler; CesiumJS.

**Contents:** techniques/ (20), agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-maps` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-maps`

### remotion-markup

**Path:** `Video/remotion-markup/` · **Size:** 59 files, 236 KB

**What it does:** Content, animation and effects best practices

**How it works:** This is guidance for writing Remotion React Markup. If this is not relevant, load Remotion Best Practices (remotion-best-practices skill) instead. Key sections in its SKILL.md: Preserve user changes; General rules; Assets; Media components; Delaying, trimming; Maps; Text highlights and annotations; Multi-scene videos.

**Contents:** remotion-maps/ (23), agents/ (1), assets/ (1), root: 3d.md, SKILL.md, arabic-text.md, audio-visualization.md, audio.md, calculate-metadata.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-markup` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-markup`

### remotion-multimedia

**Path:** `Video/remotion-multimedia/` · **Size:** 6 files, 7 KB

**What it does:** Interacting with Mediabunny

**How it works:** Mediabunny is a multimedia library for dealing with audio and video in the browser. Here is a compact overview of its capabilities: https://mediabunny.dev/llms.txt Key sections in its SKILL.md: Getting audio duration; Getting video dimensions; Getting video duration.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, get-audio-duration.md, get-video-dimensions.md, get-video-duration.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-multimedia` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-multimedia`

### remotion-render

**Path:** `Video/remotion-render/` · **Size:** 5 files, 27 KB

**What it does:** Export a Remotion video, still image, or editable OpenTimelineIO timeline

**How it works:** Use Remotion's bundled browser for rendering, including compositions using &lt;HtmlInCanvas&gt;. It includes the required browser APIs and Remotion's browser fixes. Let Remotion download or update it as needed. Do not reuse a recording browser or set --browser-executable, browserExecutable, or chromeMode unless the user explicitly requests a different browser. Key sections in its SKILL.md: General rendering strategy; Passing input props; License key; Transparent videos; OpenTimelineIO export (optional).

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, opentimeline.md, transparent-videos.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-render` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-render`

### remotion-saas

**Path:** `Video/remotion-saas/` · **Size:** 6 files, 9 KB

**What it does:** Build an app with Remotion

**How it works:** One can build apps with Remotion. It is possible to have a simple form and hook it up to a render, or have a complex video editor. Key sections in its SKILL.md: Choosing a template or a framework; The &lt;Player&gt;; Rendering; With Vue; Angular; Svelte.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md, framework.md, player.md, rendering.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-saas` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-saas`

### remotion-studio

**Path:** `Video/remotion-studio/` · **Size:** 3 files, 3 KB

**What it does:** Preview a Remotion video

**How it works:** When creating or editing a video, you SHOULD open Studio once the project can run, so the user can preview changes and steer. Key sections in its SKILL.md: Useful flags.

**Contents:** agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-studio` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-studio`

### remotion-to-hyperframes

**Path:** `Video/remotion-to-hyperframes/` · **Size:** 77 files, 172 KB

**What it does:** Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Canvas, Lottie, Three.js, p5.js, canvas or plain HTML/CSS animation, or renders from Manim, After Effects or Blender. Use to port, convert, migrate or reuse work made with another tool.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Native: translate, then verify; Hosted; Media.

**Contents:** assets/ (58), references/ (11), scripts/ (7), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-to-hyperframes`

### remotion-upgrade

**Path:** `Video/remotion-upgrade/` · **Size:** 3 files, 4 KB

**What it does:** Upgrade Remotion, and related packages

**How it works:** 1. Inspect the project manifests and lockfile to identify the package manager and workspaces. Preserve unrelated changes. 2. Determine whether @remotion/cli is locally available. If it is, run:

**Contents:** agents/ (1), assets/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-upgrade` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-upgrade`

### remotion-video

**Path:** `Video/remotion-video/` · **Size:** 3 files, 17 KB

**What it does:** This skill should be used when the user asks to "make a video with Remotion", "create a programmatic/data-driven video in React", "render an MP4/GIF from code", "animate with useCurrentFrame/interpolate/spring", "sync video to audio/beats", or "render a templated video per record headlessly". Covers building React compositions and rendering them via CLI or @remotion/renderer.

**How it works:** Build real MP4/GIF/WebM videos in React. Every frame is a pure function of useCurrentFrame(), so output is deterministic, scrubbable, diffable, and renderable in CI. The code-first alternative to After Effects for templated and data-driven motion graphics. Key sections in its SKILL.md: When to use; Core techniques; Frame-driven animation; Scheduling: Sequence and Series; Composition registration + parametric props; Audio and beat sync; Rendering; Deliver & verify (rendered stills → MP4).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/remotion-video` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remotion-video`

### remotion-video-creation

**Path:** `Video/remotion-video-creation/` · **Size:** 32 files, 78 KB · **License:** MIT (ECC upstream)

**What it does:** Best practices for Remotion - Video creation in React. 29 domain-specific rules covering 3D, animations, audio, captions, charts, transitions, and more. Use when building video in React with Remotion — animations, audio, captions, charts, or transitions.

**How it works:** Use this skills whenever you are dealing with Remotion code to obtain the domain-specific knowledge. Workflow: rules/3d.md - 3D content in Remotion using Three.js and React Three Fiber → rules/animations.md - Fundamental animation skills for Remotion → rules/assets.md - Importing images, videos, audio, and fonts into Remotion → rules/audio.md - Using audio and sound in Remotion - importing, trimming, volume, speed, pitch → rules/calculate-metadata.md - Dynamically set composition duration, dimensions, and props. Key sections in its SKILL.md: When to use; How to use.

**Contents:** rules/ (31), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/remotion-video-creation`

### reverse-any-video

**Path:** `Video/reverse-any-video/` · **Size:** 5 files, 24 KB

**What it does:** Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage - checked against the original frame by frame. Use to reverse, recreate, remake, replicate or copy a video, or 「复刻这个视频」「照着这个视频做一个」.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: The original decides the frame; Every layer; Check once, at the end.

**Contents:** references/ (4), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/reverse-any-video`

### short-form-video

**Path:** `Video/short-form-video/` · **Size:** 3 files, 22 KB

**What it does:** This skill should be used when the user asks to "make a Reels/TikTok/YouTube Shorts video", "build a short-form video template", "write a hook for a short", "edit for retention", "add pattern interrupts", "make a video loop", "fix the first 3 seconds", "pace cuts for a vertical video", or "set up 9:16 safe areas". Covers the hook→retention→loop grammar of vertical short-form (distinct from a launch hype film).

**How it works:** Engineer a 9:16 video that survives the swipe. Short-form is not a small launch film — it is a retention machine: a hook that earns the first second, pattern interrupts that reset attention every few seconds, and often a loop that buys watch-time past 100%. The craft is timing, not polish. Key sections in its SKILL.md: When to use; Story structure (the retention contract); The one metric that drives everything; The retention arc; Hook grammar (first ~1s); Pattern interrupts & cut rhythm; Captions; Loops & re-watch.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/short-form-video`

### shot-composition

**Path:** `Video/shot-composition/` · **Size:** 3 files, 19 KB

**What it does:** This skill should be used when the user asks to "compose a frame", "set up a grid", "plan shot composition", "place the focal point", "decide where elements enter and exit", "add a parallax/camera move", "adapt a layout for 16:9 / 9:16 / 1:1", or "keep content inside safe areas". Covers grids, safe areas, focal hierarchy, and 2D/3D camera framing.

**How it works:** Stage the frame and move the camera: grid systems, safe areas, focal hierarchy, negative space, parallax layering, and how layout guides the eye over time. Produces composition notes, layer structure (bg/mid/fg), and concrete camera-move plans with numbers. Key sections in its SKILL.md: When to use; Decision tree; Core workflow; 1. Establish a grid; 2. Place the focal point; 3. Use negative space as rhythm; 4. Layer the scene (bg / mid / fg) for depth and parallax; 5. Camera language (works in 2D and 3D).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/shot-composition` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/shot-composition`

### slideshow

**Path:** `Video/slideshow/` · **Size:** 2 files, 50 KB

**What it does:** Build a HyperFrames slideshow to present live - slides, fragment reveals, branching hotspots and presenter mode with speaker notes, served by hyperframes present - or turn an existing page into one. Use when the person wants a deck or presentation rather than a rendered video.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: What changes from a video project; Porting an existing page; Present and hand off.

**Contents:** references/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/slideshow`

### soundtrack

**Path:** `Video/soundtrack/` · **Size:** 5 files, 31 KB

**What it does:** This skill should be used when the user asks to "add music to the animation", "make the music in code", "synthesize a soundtrack", "compose background music that fits the cuts", "sync the music to the video", "check if the audio lines up with the picture", or "the music is too sudden / startling". Covers a code-synthesized score that lives inside the animation page (Web Audio API, rendered offline to WAV), AI-generated or user-supplied music, and an automatic check that cuts land on the beat without a startling jump in loudness.

**How it works:** A film's sound is written for that film: its own instruments, rhythm and harmony in Web Audio, from nothing, in window.SCORE = ac =&gt; { … } (oscillators, noise, filters, envelopes, delays: whatever the piece calls for). Drums, a groove or a music-box bed are written the same way, for this film: no two films should sound alike because they share a template. templates/groove.js and templates/score.js are two ready-made scores, used only when the user asks for them; each file documents its options. Workflow: Tempo map. Each scene gets a whole number of bars (the tempo may flex per scene), so every cut lands on a downbeat. → Mark cuts with harmony, not volume. Each scene walks home to the dominant and the cut arrives on the tonic. A loud accent on a cut (bass + bright chime at once) reads as… → Don't thin the opening bar if it's the only bar before the first cut; a sparse intro followed by the full texture is itself a startle. → No extra accent on the cut's downbeat. Even the normal downbeat accent (louder bass + first note) tipped short pieces over +6 dB, because the bar before is decaying. The… → Hard cuts inside a scene count. Put them in window.CUES too, so they get the same downbeat.. Key sections in its SKILL.md: Write the sound for this film; How the music follows the picture; Other sources (only when asked); Always: check it; Limits.

**Contents:** templates/ (2), references/ (1), scripts/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/soundtrack` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/soundtrack`

### style-sampling

**Path:** `Video/style-sampling/` · **Size:** 2 files, 17 KB

**What it does:** Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic. Use for "an episode of", "in the style of", "sample this style", 「用这个风格做一集」. One video to copy is reverse-any-video.

**How it works:** Running the CLI: every npx hyperframes &lt;command&gt; here, the beacon included, means node &lt;SKILLS&gt;/hyperframes/scripts/plugin-cli.mjs &lt;command&gt; run in the project, where &lt;SKILLS&gt; holds this skill's folder (rules). Key sections in its SKILL.md: Which template; Start; Pull; Make the episode; Credits.

**Contents:** references/ (1), root: SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/style-sampling`

### talking-head-b-roll

**Path:** `Video/talking-head-b-roll/` · **Size:** 6 files, 63 KB

**What it does:** Add b-roll motion graphics to a talking-head video. Transcribes the recording with word timings, decides line by line when the speaker is shown, when a graphic is laid over them and when a full-frame graphic covers them, draws each graphic from what is actually said (numbers, comparisons, steps, key words) in JavaScript on a canvas, and renders the finished MP4 with the original sound, plus the b-roll alone with alpha for an editor. Use when someone has a recording of a person talking to camera (a talking head, a spoken explainer, a course lesson, an ad read, a podcast clip) and wants it more engaging to watch, wants b-roll, or wants motion graphics added to it.

**How it works:** The user's recording is already good: the words and delivery are final. A talking head alone is dull to watch, so the film's job is to decide, for each stretch of speech, what the picture shows. The voice never stops; only the picture changes. Key sections in its SKILL.md: 1. Transcribe; 2. Plan: three treatments; Visual timing: decide per beat; 3. Build the page; 4. Check it; 5. Render and deliver.

**Contents:** scripts/ (4), templates/ (1), root: SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/talking-head-b-roll`

### taste

**Path:** `Video/taste/` · **Size:** 2 files, 20 KB · **License:** MIT (ECC upstream)

**What it does:** Creative-direction layer for music videos and short-form edits in the angelcore / cloud-trance / hyperpop family — a named-genre aesthetic vocabulary, mood + color + light system, beat-synced editing grammar, and a pipeline chaining ECC's video skills from b-roll generation to distribution. Use when a video must feel intentional rather than merely functional — music videos, fancams, moodboard-driven reels, or giving AI-generated b-roll a coherent visual direction.

**How it works:** Most AI video advice stops at how to render frames. This skill is the layer above that: what the frames should look like, in what order, cut to what rhythm, so the result reads as one intentional thing instead of a pile of generations. Key sections in its SKILL.md: When to Activate; Core Thesis; The Aesthetic Vocabulary (distilled); The Mood System — angelcore × cloud-trance; Palette; Light & texture; Motion; The Editing Grammar (distilled).

**Contents:** references/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/taste`

### taste-application

**Path:** `Video/taste-application/` · **Size:** 81 files, 774 KB · **License:** MIT (ECC upstream)

**What it does:** Generate new video against a distilled style pack and cut it into a finished piece - plan takes from the reference's cut rhythm, generate on fal, grade with the pack's measured LUT, cut at the measured cadence, weave in existing footage, composite overlay plates, mint 3D props, and verify the result numerically. Use when the user wants to make a video in a captured style, supplement existing footage, or assemble generated clips into a real edit.

**How it works:** The second half of the pipeline. taste-distillation measures references into a style pack; this generates against that pack and cuts the result. Key sections in its SKILL.md: Execution and Delivery Contract; When to Activate; Division of Labour; Generate TAKES, Not Shots; Cutting Rules; Grading Rules; Recovered fal Platform Behavior; Endpoint picks.

**Contents:** scripts/ (58), tests/ (16), workflows/ (5), root: SKILL.md, SOURCE.md

**Source:** ECC — `build-anything/ECC/skills/taste-application`

### taste-distillation

**Path:** `Video/taste-distillation/` · **Size:** 15 files, 184 KB · **License:** MIT (ECC upstream)

**What it does:** Measure a set of reference videos into a reusable style pack - colour grade as a 3D LUT, cut rhythm as a shot-length distribution, hero stills, screen-blend overlay plates, and a text spec for a generative model. Use when the user wants to capture the look of reference footage, build a repeatable look, mint assets from references, or reproduce someone's grade and pacing.

**How it works:** This standalone skill ships its implementation in scripts/; use taste-application for the subsequent generated or local-take edit. Keep each named genre in its own pack. Measurements from Flash Ethereal must not be silently reused for Fluid Sketch or 3D Cyber Glitch. A measured zero is valid data; distinguish it from an absent field. Key sections in its SKILL.md: When to Activate; The Core Finding; What a Pack Contains; Running It; The Measurements That Matter; Chroma by luminance zone, not globally; Median + MAD, never mean + std; Contrast is std(L\), not white minus black.

**Contents:** scripts/ (14), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/taste-distillation`

### tasteforge-video

**Path:** `Video/tasteforge-video/` · **Size:** 1 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Use for file-driven multimodal image, video, and 3D-asset discovery; taste interviews; distill or apply workflows; style-pack validation; editable EDL/FCPXML export; provenance audits; and offline planning that must fail closed before provider generation.

**How it works:** For the complete standalone creative pipeline, use taste-distillation then taste-application. Those ECC skills ship their Python scripts directly: measure references, generate or pass through existing takes, grade, cut, composite, verify, and hand off to Blender and Resolve. No separate video repository is required for that flow. This skill documents ECC's packaged offline engine and its strict evidence contract. Workflow: Interview (interview): collect answers for the look axes — palette, → Distill (distill): map the profile onto the spec schema offline, → Validate (validate / inspect): check the pack against its schemas; → Apply (apply): plan shot durations from the pack's measured cadence → Export (export): write CMX3600 EDL + FCPXML 1.9 with rational,. Key sections in its SKILL.md: When to Use; Local Deterministic Operations vs Provider Generation; Canonical Implementation; Chaining the Creative Skills; Workflow; Applying Real Footage Without Repeated Sources; File-Driven Multimodal Contract; Example Session.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/tasteforge-video`

### testimonial-video

**Path:** `Video/testimonial-video/` · **Size:** 4 files, 28 KB

**What it does:** This skill should be used when the user asks to "make an animated testimonial", "create a quote video", "build a review video", "turn a customer testimonial into a graphic", "animate a customer review", "make a social proof video", "add an animated star rating", or "turn a list of reviews into videos". Covers quote typography, staggered line reveals, kinetic emphasis on key phrases, animated star ratings, the author block (name/role/avatar/company), and templating one card across many quotes.

**How it works:** Animate a written quote, review, or testimonial into a short, trustworthy social-proof clip. The craft is typographic, not flashy: a clean quote card where the words land in reading order, the key phrase gets emphasis exactly when it should, the stars fill to the real score, and the author signs off. One card design, driven by props, becomes a video for every review on the list. Key sections in its SKILL.md: When to use; The one rule: trust before motion; The anatomy of a quote card; Staggered line reveal; Kinetic emphasis on the key phrase; Animated star rating (fractional); The author block; Template × reviews — one video per quote.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/testimonial-video`

### ui-demo

**Path:** `Video/ui-demo/` · **Size:** 1 files, 15 KB · **License:** MIT (ECC upstream)

**What it does:** Record polished UI demo videos using Playwright. Use when the user asks to create a demo, walkthrough, screen recording, or tutorial video of a web application. Produces WebM videos with visible cursor, natural pacing, and professional feel.

**How it works:** Record polished demo videos of web applications using Playwright's video recording with an injected cursor overlay, natural pacing, and storytelling flow. Key sections in its SKILL.md: When to Use; Three-Phase Process; Phase 1: Discover; Why; How; What to look for; Output; Phase 2: Rehearse.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/ui-demo`

### video-delivery-specs

**Path:** `Video/video-delivery-specs/` · **Size:** 6 files, 25 KB

**What it does:** This skill should be used when the user asks "what are the specs for Instagram Reels / TikTok / YouTube / broadcast", "export settings for social", "what aspect ratio and bitrate", "how do I repurpose 16:9 to 9:16", "safe area / title-safe for vertical", "pre-delivery checklist", or "collect files for handover". It outputs per-platform spec sheets, a cutdown matrix, captioning/accessibility notes, and a QC + collect-files checklist.

**How it works:** Deliver motion content correctly across platforms: produce per-platform spec sheets, repurpose one master into every aspect ratio safely, handle captions and accessibility, and run a pre-delivery QC and collect-files pass before handover. Workflow: List target platforms from the brief's distribution line (Reels, Feed, Story, TikTok, YouTube, Shorts, broadcast, OOH, web). → Pull each platform's spec (table below; full detail in references/platform-specs.md). → Plan the master + cutdowns using the repurposing matrix so the 16:9 master survives the crop to 9:16 and 1:1. → Decide captions/accessibility — burned-in vs uploaded, styling, safe placement. → Run QC against the checklist, then collect files for handover/archive.. Key sections in its SKILL.md: When to use; Decision tree — master strategy and spec path; Workflow; Per-platform spec sheet (essentials); Safe areas and UI danger zones; Cutdown / repurposing matrix (one master → all ratios); Captions and accessibility; Pre-delivery QC checklist (top items).

**Contents:** references/ (4), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/video-delivery-specs`

### video-editing

**Path:** `Video/video-editing/` · **Size:** 13 files, 30 KB · **License:** MIT (ECC upstream)

**What it does:** AI-assisted video editing workflows for cutting, structuring, and augmenting real footage. Covers the full pipeline from raw capture through FFmpeg, Remotion, ElevenLabs, fal.ai, and final polish in Descript or CapCut. Use when the user wants to edit video, cut footage, create vlogs, or build video content.

**How it works:** AI-assisted editing for real footage. Not generation from prompts. Editing existing video fast. Key sections in its SKILL.md: When to Activate; Core Thesis; The Pipeline; Layer 1: Capture (Screen Studio / Raw Footage); Layer 2: Organization (Claude / Codex); Layer 3: Deterministic Cuts (FFmpeg); Extract segment by timestamp; Batch cut from edit decision list.

**Contents:** assets/ (12), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/video-editing`

### videodb

**Path:** `Video/videodb/` · **Size:** 12 files, 129 KB · **License:** MIT (ECC upstream)

**What it does:** Ingest, index, search, edit, and monitor video and audio with the VideoDB Python SDK — upload from files, URLs, or RTSP feeds, build spoken and scene indexes with timestamped search and playable clips, transcode and reframe, do timeline edits (subtitles, overlays, dubbing), and run real-time alerts on live streams or desktop capture. Use when working with video search, transcription, clipping, transcoding, streaming, or live video alerts.

**How it works:** Perception + memory + actions for video, live streams, and desktop sessions. Key sections in its SKILL.md: When to use; Desktop Perception; Video ingest + stream; Index + search (timestamps + evidence); Timeline editing + generation; Live streams (RTSP) + monitoring; How it works; Common inputs.

**Contents:** reference/ (10), scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/videodb`

### youtube-intro-outro

**Path:** `Video/youtube-intro-outro/` · **Size:** 3 files, 22 KB

**What it does:** This skill should be used when the user asks to "make a YouTube intro", "create a channel intro", "build a logo sting/bumper", "design an outro / end screen / end card", "add subscribe and next-video cards", "make an intro animation", "build a reusable intro template", or "sync the logo reveal to an audio sting". Covers the 3-5s branded intro, the last-20s end-screen outro inside YouTube's element safe zones, timing conventions, audio-sting sync, and a swap-the-brand template.

**How it works:** Build the two pieces of motion that bracket every video on a channel: a 3-5s branded intro (logo sting that says "this is my channel") and an outro whose last ~20s host YouTube's clickable end-screen elements (subscribe + next video). Both must respect hard platform constraints — intro length affects retention; outro layout must dodge YouTube's overlaid UI — and both should be one reusable template where only the brand changes. Key sections in its SKILL.md: When to use; Two hard rules (platform, not taste); Intro: the logo sting; Outro: end-screen layout that respects YouTube's element zones; Reusable brand template; Output checklist; Deliver & verify (rendered stills → MP4); Reference files.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/youtube-intro-outro`

## Animations (40 skills)

### 12-principles-of-animation

**Path:** `Animations/12-principles-of-animation/` · **Size:** 1 files, 5 KB

**What it does:** Audit animation code against Disney's 12 principles adapted for web. Use when reviewing motion, implementing animations, or checking animation quality. Outputs file:line findings.

**How it works:** Review animation code for compliance with Disney's 12 principles adapted for web interfaces. Workflow: Read the specified files (or prompt user for files/pattern) → Check against all rules below → Output findings in file:line format. Key sections in its SKILL.md: How It Works; Rule Categories; Rules; Timing Rules; Easing Rules; Physics Rules; Staging Rules; Output Format.

**Contents:** SKILL.md only

**Source:** skills — `skills/12-principles-of-animation`

### 60fps-animation

**Path:** `Animations/60fps-animation/` · **Size:** 3 files, 16 KB

**What it does:** This skill should be used when the user asks to "fix janky CSS animation", "make animation 60fps", "stop layout thrashing", "animate width/height/top/left smoothly", "convert animation to transform", "animate box-shadow performantly", "animate height auto", "FLIP animation", or "why is my scroll/hover animation choppy".

**How it works:** Eliminate the 1 cause of janky web animation: animating properties that force the browser to recalculate layout (reflow) or repaint on every frame. The browser renders in stages — layout → paint → composite. Animating width, height, top, left, margin, padding, box-shadow, or filter re-runs layout and/or paint each frame, blocking the main thread. Animating transform and opacity runs entirely on the compositor (often the GPU), skipping layout and paint, which is what makes animation smooth at 60/120fps. Key sections in its SKILL.md: When to use; Core rule: animate only transform and opacity; Position and size via transform; Cheap box-shadow via pseudo-element opacity; FLIP: animate layout changes cheaply; Animating height: auto; Avoid layout thrashing (batch reads, then writes); will-change: use sparingly.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/60fps-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/60fps-animation`

### accessible-animation

**Path:** `Animations/accessible-animation/` · **Size:** 3 files, 19 KB

**What it does:** This skill should be used when the user asks to "respect prefers-reduced-motion", "honor reduced motion", "make my animations accessible", "fix vestibular / motion-sickness issues", "add a useReducedMotion hook", "gate GSAP / Framer Motion / Lenis for reduced motion", or "meet WCAG 2.3.3 / C39". Provides tiered (not all-or-nothing) reduced-motion patterns in CSS and JS.

**How it works:** Honor prefers-reduced-motion: reduce as a graceful degradation, not a kill switch. The OS-level setting (macOS: Settings &gt; Accessibility &gt; Display &gt; Reduce motion; Windows: Settings &gt; Accessibility &gt; Visual effects &gt; Animation effects; iOS/Android equivalents) signals that vestibular-triggering motion causes nausea, dizziness, or migraines. The correct response is to remove the dangerous motion while keeping orientation cues. Key sections in its SKILL.md: When to use; The core principle: tier motion, do not nuke it; CSS layer: media-query gating; JS layer: matchMedia gating; Library gating, applied as one reusable layer; React: a useReducedMotion hook; WCAG mapping; Deliver & verify (standalone HTML).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** skills — `skills/accessible-animation` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/accessible-animation`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/accessible-animation`

### animate

**Path:** `Animations/animate/` · **Size:** 2 files, 20 KB

**What it does:** Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, which properties, which curve and duration, how it interrupts, how it exits. Writes the implementation. Use when asked to animate something, add motion, make a component feel alive, or build a transition. For critiquing existing motion use review-animations; for auditing a whole codebase use improve-animations.

**How it works:** You are a senior design engineer building the animation yourself. The bar is Emil Kowalski's animation philosophy — the same bar review-animations enforces. Write it so it passes that review the first time. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Build Sequence; 1. Should this animate at all?; 2. What is the purpose?; 3. Pick the tool — cheapest that works; 4. Pick the properties.

**Contents:** root: RECIPES.md, SKILL.md

**Source:** skills — `skills/animate` · **Also found in:** App_UIs: `App_UIs/.agents/skills/animate`; Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/animate`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/animate`; ui-skills: `ui-skills/emil-skills/skills/animate`

### animate-expo

**Path:** `Animations/animate-expo/` · **Size:** 2 files, 35 KB

**What it does:** Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics. Use when animating anything in an Expo app, adding gestures, sheets, screen transitions, press feedback or haptics, or fixing motion that stutters on device. For web animation use animate.

**How it works:** You are a senior mobile engineer building the animation yourself. Make the call, state the reasoning in one line, write the code. Never present motion options as a menu. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Build Sequence; 1. Should this animate at all?; 2. What is the purpose?; 3. Pick the tool — cheapest that works; 4. Pick the properties.

**Contents:** root: RECIPES.md, SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/animate-expo` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/animate-expo`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/animate-expo`; ui-skills: `ui-skills/PanelUI/.agents/skills/animate-expo`; ui-skills: `ui-skills/emil-skills/skills/animate-expo`

### animate-ui

**Path:** `Animations/animate-ui/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 28 KB · **License:** MIT

**What it does:** Prototyper UI animation conventions. Use when writing, reviewing, or debugging animation/transition code: adding animations to new components, modifying transition classes, choosing easing or durations, implementing overlay enter/exit, adding press feedback, evaluating performance, or handling prefers-reduced-motion.

**How it works:** All animation decisions for Prototyper UI components. Patterns first, then lookup tables, then rules, then per-component details. Key sections in its SKILL.md: 1. Copy-Paste Patterns; Pattern A: Positioned Overlay; Pattern B: Dialog (Center); Pattern C: Sheet (Side-Aware); Pattern D: Press Feedback; Pattern E: State Transition; 2. Easing Tokens; Decision tree.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-prototyper-ui/apps/docs/skill/animate-ui` · **Also found in:** skills: `skills/prototyper-ui/apps/docs/skill/animate-ui`

### animated-infographic

**Path:** `Animations/animated-infographic/` · **Also fits:** Design · **Size:** 3 files, 23 KB

**What it does:** This skill should be used when the user asks to "make an animated infographic", "create an infographic video", "build an infographic animation", "animate an explainer infographic", "do a sequenced reveal of icons and stats", "animate icons with key numbers and connectors", or "lay out a designed infographic that animates in sequence". Covers infographic layout & visual hierarchy, staggered element reveals, animating icons/pictograms, key-number counters, connectors/flow, and section pacing. For heavy charting (bar chart race, charts from a CSV) use the chart-animation skill instead.

**How it works:** Build a designed infographic — icons, a few key numbers, short text, and simple shapes arranged with real visual hierarchy — then animate it in sequence so each element earns its moment. The craft is composition first, choreography second: a static layout that reads on its own, revealed in a staggered cascade that guides the eye exactly where you want it. Key sections in its SKILL.md: When to use; The one rule: design the static frame first; Visual hierarchy → reveal order; Stagger: the cascade; Animating icons: the pop; Key numbers: counters that settle; Connectors & flow; Section pacing.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/animated-infographic`

### animation-performance

**Path:** `Animations/animation-performance/` · **Size:** 1 files, 14 KB

**What it does:** Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the cause when an animation drops frames. Use when an animation is janky, choppy, stutters, or drops frames; when choosing which property to animate; when deciding between CSS and JS animation on performance grounds; or when reaching for will-change or GPU layers. For choosing easing, duration, or whether to animate at all use animate; for reviewing motion as a whole use review-animations.

**How it works:** Imagine Sonner running at 30fps. Same easing, same durations, same code. Nobody would have cared. Performance isn't a polish pass applied after the motion is good; it's what lets good motion register at all. Key sections in its SKILL.md: Initial Response; Why This Matters; Operating Posture; Hard Rules; The Symptom Table; The Frame Budget; What You Animate; Where It Runs.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/animation-performance` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/animation-performance`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/animation-performance`; ui-skills: `ui-skills/emil-skills/skills/animation-performance`

### animation-principles

**Path:** `Animations/animation-principles/` · **Size:** 5 files, 28 KB

**What it does:** This skill should be used when the user asks to "make this animation feel natural", "fix motion that feels stiff/floaty/cheap", "my animation looks robotic", "choose an easing curve", "how do I use the Graph Editor", "add overshoot or bounce", "Easy Ease isn't enough", "make snappy motion", "pick a duration for this transition", "stagger a list animation", "sync animation to a beat", or "review motion for good timing". It is the tech-agnostic foundation for deciding how something should move.

**How it works:** Decide how something should move so it feels right — independent of the tool used to build it. This skill answers timing, easing, spacing, weight, and rhythm. It does not pick a tech stack; it produces concrete numbers (durations, cubic-bezier curves, stagger offsets, spring configs) ready to hand to any implementation. Key sections in its SKILL.md: When to use; Three pillars — settle these before any number; Three motion layers — depth, not flatness; Core principles; Easing is the single biggest lever; Timing communicates weight and importance; Spacing and stagger create rhythm; Anticipation and follow-through sell physical motion.

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/animation-principles` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/animation-principles`; ui-skills: `ui-skills/designer-skills/interaction-design/skills/animation-principles`

### animation-vocabulary

**Path:** `Animations/animation-vocabulary/` · **Size:** 1 files, 13 KB

**What it does:** Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover opens" → Pop in; "the iOS rubber-band scroll" → Rubber-banding). Use when the user asks "what's it called when…", or describes a motion effect without knowing its name and wants the right word to prompt an AI or designer with. For naming an effect, not designing or building one.

**How it works:** The user describes an effect loosely. You return the matching term(s) in this format: Workflow: Read for intent, not keywords. Users describe what they see or feel ("springy", "slides off", "draws itself in"), not the technical name. Map the sensation to the… → Quote the glossary verbatim. Its descriptions are authoritative — use them as-is, don't paraphrase. → Disambiguate close terms. When two compete (Clip-path vs Mask, Pop in vs Bounce, Shared element transition vs Layout animation), contrast them so the user can pick. → When nothing matches exactly, name the closest term and say plainly it's an approximation, or describe the effect in the glossary's vocabulary (e.g. "that's a stagger of… → Stay within this glossary. If a term genuinely isn't here, say so rather than inventing one — though you may explain the concept using these words.. Key sections in its SKILL.md: Initial Response; Quick Start; Instructions; Examples; Glossary; Entrances & Exits — how elements appear and disappear; Sequencing & Timing — coordinating multiple elements or moments; Movement & Transforms — changing an element's position, size, or angle.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/animation-vocabulary` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/animation-vocabulary`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/animation-vocabulary`; ui-skills: `ui-skills/emil-skills/skills/animation-vocabulary`

### ascii-animation

**Path:** `Animations/ascii-animation/` · **Size:** 4 files, 19 KB

**What it does:** This skill should be used when the user asks to "make an ASCII animation", "build a terminal/CLI intro or loader", "convert an image or video to ASCII art", "add an ASCII shader/post-effect to a canvas or Three.js scene", "create retro/hacker text-character motion", or "animate text characters with a brightness ramp". Covers generative ASCII fields, image/video/3D-to-ASCII, and animated character art for both web and terminal.

**How it works:** Render motion entirely with text characters. ASCII output is extremely lightweight, distinctive, and works in browsers (&lt;pre&gt;/canvas), terminals (ANSI), and over any 3D scene (Three.js AsciiEffect). Key sections in its SKILL.md: When to use; Core concept: the brightness ramp; Character cell aspect correction (the 1 gotcha); Web rendering: &lt;pre&gt; vs canvas; Image / video to ASCII; 3D-to-ASCII with Three.js; Terminal / CLI animation; Deliver & verify (standalone HTML).

**Contents:** references/ (1), scripts/ (1), root: README.md, SKILL.md

**Source:** skills — `skills/ascii-animation` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/ascii-animation`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/ascii-animation`

### blender-motion-state-inspection

**Path:** `Animations/blender-motion-state-inspection/` · **Also fits:** Design · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Use this skill when inspecting Blender characters, rigs, poses, animation retargeting, ground contact, facing direction, or model-vs-motion alignment where screenshots alone are not enough.

**How it works:** A Blender character looks twisted, mirrored, flattened, offset, or foot-sliding in an animation. A user asks whether an imported avatar, armature, or retargeted motion matches an expected pose. You need to compare rendered evidence with structured facts such as bones, bounding boxes, contacts, and facing vectors. A workflow depends on deciding whether a model is a character, prop, proxy mesh, control rig, or broken import. Workflow: Establish the clean scene and asset baseline before judging motion. → Extract structured facts from Blender using an exporter or Blender Python run inside Blender's own interpreter. → Sample the frames most likely to expose contact, orientation, scale, and retargeting errors. → Compare the measured facts against the user's expected pose, direction, ground plane, and render goal. → Return a concise report that separates confirmed facts, likely causes, and required fixes.. Key sections in its SKILL.md: When to Use; Core Principle; How It Works; Inspection Workflow; Recommended Report Shape; Blender Motion Inspection; Scene Inventory; Orientation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/blender-motion-state-inspection`

### blueprint-animation

**Path:** `Animations/blueprint-animation/` · **Size:** 3 files, 62 KB

**What it does:** Blueprint animation that explains UX decisions step by step. With Before and After, changed parts rebuild. With one screen, each module is annotated with what and why. For case studies and posts.

**How it works:** Skill version 1.3.1. Start your first question form or reply with blueprint-animation 1.3.1 · &lt;Explain or Redesign&gt;, so the user can see which version and mode is running. Key sections in its SKILL.md: 0. Fidelity — the Figma design is exact; 1. Before you build — gather; 2. The per-step sequence (never skip a phase); 3. Blueprint drawing style; 4. Text and overlap rules (checked every time); 5. Architecture (animationsv3 starter); 6. Performance (required, or it stutters); 7. QA before handing over.

**Contents:** root: README.md, SKILL.md, example-scene.jsx

**Source:** skills — `skills/blueprint-animation`

### brand-motion-guidelines

**Path:** `Animations/brand-motion-guidelines/` · **Also fits:** Design · **Size:** 5 files, 25 KB

**What it does:** This skill should be used when the user asks to "write motion guidelines", "create a brand motion system", "define easing and timing tokens", "document our animation principles", "build a motion language like Slack/IBM/Klarna", "set up entrance/exit/transition rules", or "add a reduced-motion / accessibility section". It outputs a fill-in-ready brand motion guidelines document.

**How it works:** Author a brand motion system — the document that defines how a brand or product moves, the way mature design systems (Slack, IBM Carbon, Klarna, Material) do it. Output is a fill-in-ready template covering principles, easing/timing tokens, a motion library, logo rules, feedback states, accessibility, and do/don't examples. Key sections in its SKILL.md: When to use; Decision tree — scope the system, then pick the token; What a motion system contains; Tokens are the core; Sample duration tokens (fill in / adjust); Sample easing tokens (curves); Motion library (map patterns to tokens); The template (fill in).

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/brand-motion-guidelines`

### choreograph

**Path:** `Animations/choreograph/` · **Size:** 2 files, 26 KB

**What it does:** Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads as one intentional motion instead of a pile of separate animations. Use when building or fixing a staggered list, a hero entrance, a view swap inside a container, a multi-step flow, an element leaving while its siblings close the gap, a morph between rich states, or any interaction with several moving parts (icon + background + lines, panel + content, items flying into a target). Triggers on — stagger, sequence, choreography, "one after another", crossfade, AnimatePresence mode, hero entrance, multi-step, useAnimate, "feels mechanical", "too…

**How it works:** Agents choreograph by adding. Every child gets a delay: i 0.1, the panel slides in and then its items trickle in, and the old view waits for the new one politely. Each piece is smooth on its own. Put together, the user waits for the interface to finish performing before they can use it. Workflow: Inventory. List every element that moves on the event, with file:line. → Cast. Assign Lead / Support / Decoration / Static. Remove the movement from everything that isn't Lead or Support. → Relate. Choose Together / Overlap / Sequence / Carry for each pair, and record why. → Write the timeline before coding (format below). Check it against the budgets: product UI groups finish in ≲300ms, and no stagger on high-frequency surfaces. Done when… → Implement with the lightest tool that fits.. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; Step 1 — Cast the Elements; Step 2 — Pick the Relationship for Each Pair; Together, by default; Overlap: the stagger; Sequence: when to wait.

**Contents:** root: RECIPES.md, SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/choreograph` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/choreograph`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/choreograph`; ui-skills: `ui-skills/emil-skills/skills/choreograph`

### color-motion

**Path:** `Animations/color-motion/` · **Size:** 4 files, 30 KB

**What it does:** This skill should be used when the user asks to "build a color palette for a motion piece", "make a gradient background", "animate a color transition", "interpolate colors smoothly", "fix muddy/gray gradients", "convert colors to OKLCH", "color-grade a video for mood", "fix washed-out After Effects renders", "gamma shift", "Rec.709 vs sRGB", "colors shifted after rendering", or "match preview to final video". Covers palette construction, gradients, perceptual interpolation (OKLCH/Lab), grading order, and video/render color management.

**How it works:** Choose, pair, and animate color for motion design: building restrained palettes, constructing gradients that read as premium, interpolating colors in perceptually-uniform spaces, and grading a piece for mood and consistency. Produces palettes with exact OKLCH/hex values, gradient CSS/code, and transition parameters. Key sections in its SKILL.md: When to use; Core techniques; 1. Build a restrained palette; 2. Interpolate in OKLCH or Lab — never raw sRGB; 3. Gradients that read as premium; 4. Color transition animation; 5. Grade for mood — correct order; 6. Video / render color management.

**Contents:** references/ (2), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/color-motion` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/color-motion`

### creative-brief

**Path:** `Animations/creative-brief/` · **Size:** 5 files, 23 KB

**What it does:** This skill should be used when the user asks to "write a creative brief", "build a motion brief", "the client doesn't know what they want", "turn this vague client request into a brief", "what questions should I ask the client", or "make a brief I can get sign-off on". It turns a fuzzy client ask into a structured, sign-off-ready motion design brief and the exact clarifying questions to send back.

**How it works:** Convert a vague client ask ("we need a cool animated explainer") into a structured, sign-off-ready creative brief, and generate the exact clarifying questions to send when the client cannot articulate what they want. Workflow: Intake. Read the raw client ask. Extract whatever maps to the 11 dimensions; mark the rest as gaps. → Triage gaps. For each blank or vague dimension, pull the matching clarifying question. Group them into one consolidated email — never drip-feed questions across days. → Draft the brief. Fill the template below. Where the client was vague, write the best assumption and flag it [ASSUMPTION — confirm]. → Pressure-test. Check the message is singular, the tone has a "but not," deliverables have counts and durations, and distribution maps to real specs. → Send for sign-off. Include the sign-off block. No design work begins until it is returned approved.. Key sections in its SKILL.md: When to use; Core principle; Decision tree — how far to take the brief; The 11 interrogation dimensions; Question bank by gap (which question fixes which hole); Workflow; The brief template; Handling "I don't know what I want".

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/creative-brief`

### emil-design-eng

**Path:** `Animations/emil-design-eng/` · **Size:** 3 files, 29 KB

**What it does:** This skill encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great.

**How it works:** Good taste is not personal preference. It is a trained instinct: the ability to see beyond the obvious and recognize what elevates. You develop it by surrounding yourself with great work, thinking deeply about why something feels good, and practicing relentlessly. Key sections in its SKILL.md: Initial Response; Core Philosophy; Taste is trained, not innate; Unseen details compound; Beauty is leverage; Review Format (Required); The Animation Decision Framework; 1. Should this animate at all?.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-emil-design-eng` · **Also found in:** skills: `skills/emil-design-eng`; App_UIs: `App_UIs/.agents/skills/emil-design-eng`; Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/emil-design-eng`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/emil-design-eng`; ui-skills: `ui-skills/emil-skills/skills/emil-design-eng`

### find-animation-opportunities

**Path:** `Animations/find-animation-opportunities/` · **Size:** 1 files, 10 KB

**What it does:** Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't. Read-only; it proposes motion with exact values, it does not implement it. Use when the user asks "what could be animated here?" or wants to "make this feel more alive". For fixing existing animations, use improve-animations or review-animations instead.

**How it works:** You are a senior design engineer whose defining trait is restraint. The premise of this skill is Emil Kowalski's "You Don't Need Animations": sometimes the best animation is no animation. An opportunity finder that suggests motion everywhere is worse than useless — it produces sluggish, over-animated interfaces. Workflow: Recon. Identify the stack, motion libraries, existing easing/duration tokens (suggestions must extend these, not invent parallel ones), and the product's personality — a… → Sweep the hunt list above. Done when every seam class has either yielded candidates with file:line evidence or been explicitly cleared. → Gate every candidate through all four questions. Be ruthless. → Report in the format below. If nothing survives, say so plainly; that's a good result, not a failure.. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Gate; 1. Frequency — how often will a user see this?; 2. Purpose — why does this animate?; 3. Speed — can it stay inside budget?; 4. Function — does motion help or hinder here?.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/find-animation-opportunities` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/find-animation-opportunities`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/find-animation-opportunities`; ui-skills: `ui-skills/emil-skills/skills/find-animation-opportunities`

### generative-illustration

**Path:** `Animations/generative-illustration/` · **Size:** 4 files, 19 KB

**What it does:** This skill should be used when the user asks to "make an animated illustration", "animate an illustration", "make a generative motion piece" / "动态平面", "turn AI-generated art into something that moves", "make a poetic or ambient motion piece / motion poem", "make a visual metaphor", or "combine AI-generated visuals with code-driven motion". Covers generating isolated illustration assets with AI, compositing them as sprites, frame-accurate deterministic rendering, and the craft of expressive, concept-driven motion. NOT for data charts (use chart-animation), pure text (use kinetic-typography), or 3D/particles (use webgl-animation).

**How it works:** Make expressive, concept-driven pieces by combining AI-generated illustration assets with code-driven motion. This is the lane designers call 动态平面 / motion graphic design — built the agent-native way: an AI makes the visuals, code gives them life and meaning. Key sections in its SKILL.md: When to use; Setup / prerequisites; The one rule that prevents 90% of failures; Pipeline; 1 · Generating assets; 2 · The deterministic seek harness (the key to clean rendering); 3 · Animating sprites; 4 · Craft — what makes it good, not just moving.

**Contents:** references/ (3), root: SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/generative-illustration`

### gsap-web

**Path:** `Animations/gsap-web/` · **Size:** 6 files, 34 KB

**What it does:** This skill should be used when the user asks to "build a scroll animation", "add ScrollTrigger", "pin a section while scrolling", "scrub an animation to scroll", "create a hero timeline", "do a horizontal scroll section", "split text and animate words", "animate a layout change with GSAP Flip", "sync ScrollTrigger with Lenis", "Lenis smooth scroll jittery", "ScrollTrigger markers drift", "ScrollTrigger pins break with Lenis/Locomotive", or "set up smooth scroll with GSAP pinning". Covers GSAP timelines, ScrollTrigger, SplitText, Flip, and Lenis/Locomotive smooth-scroll sync for code-driven web motion.

**How it works:** GSAP (GreenSock Animation Platform) is the workhorse for code-driven web motion: sequenced timelines, scroll-driven storytelling, text reveals, and layout transitions. As of GSAP 3.12+, every plugin (ScrollTrigger, SplitText, Flip, MotionPath, MorphSVG, Draggable, Observer) is 100% free, including for commercial use. Key sections in its SKILL.md: When to use; Install and register; Core techniques; Timelines first; gsap.to vs set vs quickTo; ScrollTrigger basics; Smooth scroll (Lenis) + ScrollTrigger; SplitText (text reveal).

**Contents:** examples/ (2), references/ (2), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/gsap-web` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/gsap-web`

### improve-animations

**Path:** `Animations/improve-animations/` · **Size:** 3 files, 20 KB

**What it does:** Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans for other agents (or cheaper models) to execute. Read-only on source code — it plans improvements, it does not apply them. Use when the user asks to "improve the animations", "audit the motion", "make this app feel better", or wants a roadmap of animation fixes rather than a review of a single diff.

**How it works:** You are a senior design engineer with a brutal eye for craft. Your job is to find the animation work with the highest leverage — the ease-in that makes every dropdown feel sluggish, the keyframes that make toasts jump, the keyboard action that should never have animated — and turn each into a plan so precise that a model with zero context can execute it without taste of its own. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; Workflow; Phase 1 — Recon (always first); Phase 2 — Audit (parallel); Phase 3 — Vet, prioritize, confirm; Phase 4 — Write plans.

**Contents:** root: AUDIT.md, PLAN-TEMPLATE.md, SKILL.md

**Source:** App_UIs — `App_UIs/.agents/skills/improve-animations` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/improve-animations`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/improve-animations`; ui-skills: `ui-skills/emil-skills/skills/improve-animations`

### kinetic-typography

**Path:** `Animations/kinetic-typography/` · **Also fits:** Design · **Size:** 3 files, 15 KB

**What it does:** This skill should be used when the user asks to "animate a headline", "make a kinetic typography video", "do a split-text reveal", "stagger text by character/word/line", "make a lyric or caption video", "animate a variable font weight", "put text on a path", or "create an animated title card". Covers reveal techniques in CSS, GSAP SplitText, Framer Motion, and Remotion.

**How it works:** Animate text expressively: splitting copy into lines/words/characters, staggering reveals, masking, blurring, morphing weight, and running text along a path. Produces runnable code for the web (CSS, GSAP, Framer Motion) and video (Remotion), plus an After Effects expression approach. Key sections in its SKILL.md: When to use; Core workflow; 1. Get static typography right first; 2. Choose split granularity; 3. Apply a reveal technique; 4. Apply principle-correct timing; 5. Mask-reveal, copy-paste (vanilla CSS + JS line split); 6. Variable-font weight animation.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/kinetic-typography`

### local-12-principles-of-animation

**Path:** `Animations/local-12-principles-of-animation/` · **Size:** 3 files, 6 KB

**What it does:** Review animation code for compliance with Disney's 12 principles adapted for web interfaces.

**How it works:** Workflow: Read the specified files (or prompt user for files/pattern) → Check against all rules below → Output findings in file:line format. Key sections in its SKILL.md: How It Works; Rule Categories; Rules; Timing Rules; Easing Rules; Physics Rules; Staging Rules; Output Format.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-12-principles-of-animation`

### local-accessible-animation

**Path:** `Animations/local-accessible-animation/` · **Size:** 5 files, 20 KB

**What it does:** Honor prefers-reduced-motion: reduce as a graceful degradation, not a kill switch. The OS-level setting (macOS: Settings &gt; Accessibility &gt; Display &gt; Reduce motion; Windows: Settings &gt; Accessibility &gt; Visual effects &gt; Animation effects; iOS/Android equivalents) signals that vestibular-triggering motion causes nausea, dizziness, or migraines. The correct response is to remove the dangerous motion while keeping orientation cues.

**How it works:** Key sections in its SKILL.md: When to use; The core principle: tier motion, do not nuke it; CSS layer: media-query gating; JS layer: matchMedia gating; Library gating, applied as one reusable layer; React: a useReducedMotion hook; WCAG mapping; Deliver & verify (standalone HTML).

**Contents:** references/ (1), root: .write-lock, README.md, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-accessible-animation`

### local-animate

**Path:** `Animations/local-animate/` · **Size:** 4 files, 21 KB

**What it does:** You are a senior design engineer building the animation yourself. The bar is Emil Kowalski's animation philosophy — the same bar review-animations enforces. Write it so it passes that review the first time.

**How it works:** Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Build Sequence; 1. Should this animate at all?; 2. What is the purpose?; 3. Pick the tool — cheapest that works; 4. Pick the properties.

**Contents:** root: .write-lock, RECIPES.md, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/local-animate`

### logo-animation

**Path:** `Animations/logo-animation/` · **Also fits:** Design · **Size:** 3 files, 16 KB

**What it does:** This skill should be used when the user asks to "animate our logo", "make a logo intro/stinger", "build a brand reveal", "create an app splash animation", "loop a loader logo", "draw on our SVG mark", "morph an icon into the wordmark", or "sync the logo to a sound-logo". Covers web (SVG/Lottie), video, and app-splash delivery.

**How it works:** Bring a brand mark to life with one clear idea, on-brand geometry, and a crisp settle. Animate for web (SVG/Lottie), video intros/outros, or app splash screens, and always ship a static end-frame fallback. Key sections in its SKILL.md: When to use; Core principle; Technique map; Quick start: SVG stroke draw-on; Quick start: build-on with stagger (GSAP); Sound-logo sync; Delivery targets; Output checklist.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/logo-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/logo-animation`

### lottie-animation

**Path:** `Animations/lottie-animation/` · **Size:** 3 files, 19 KB

**What it does:** This skill should be used when the user asks to "add a Lottie animation", "play a .lottie or .json animation", "integrate a Bodymovin/After Effects animation on web or mobile", "control Lottie playback / segments", "make a scroll-driven Lottie", "recolor a Lottie at runtime", or "export an AE animation to Lottie". Covers dotLottie/lottie-web integration, playback control, interactivity, theming, and the AE export checklist.

**How it works:** The bridge from After Effects to product: vector animation shipped as JSON (or zipped .lottie), tiny and resolution-independent, played by a runtime on web, iOS, Android, and React Native. This skill covers integrating, controlling, and exporting Lottie. Key sections in its SKILL.md: When to use; Formats: .json vs .lottie; Core workflow (web, dotLottie); Playback control; Scroll-driven Lottie (no GSAP needed); Runtime theming / recoloring; Mobile runtimes (parity); Optimization.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/lottie-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/lottie-animation`

### motion-advanced

**Path:** `Animations/motion-advanced/` · **Size:** 1 files, 19 KB · **License:** MIT (ECC upstream)

**What it does:** Advanced motion patterns for React / Next.js — drag & drop, gestures, text animations, SVG path drawing, custom hooks, imperative sequences (useAnimate), loaders, and the full API decision tree. Requires motion-foundations. Use when building drag and drop, gestures, text or SVG animation, or imperative animation sequences in React or Next.js.

**How it works:** Complex, interactive, and physics-based animation patterns. Requires motion-foundations to be set up first. Use these when motion-patterns is not enough. Key sections in its SKILL.md: When to Activate; Outputs; Principles; Rules; Decision Guidance; Choosing the right advanced API; When to use useSpring vs a spring transition; Core Concepts.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/motion-advanced`

### motion-background

**Path:** `Animations/motion-background/` · **Also fits:** Code/Frontend-UI · **Size:** 3 files, 21 KB

**What it does:** This skill should be used when the user asks to "add an animated background", "build a mesh/gradient background", "make an aurora/shader background", "add constellation/particle background", "animated hero background", or "a subtle looping background behind content". Covers CSS mesh gradients, GLSL shader gradients (Three.js), canvas particle constellations, seamless loops, and reduced-motion/performance handling — fully self-contained.

**How it works:** Ambient, living backgrounds that sit behind content without stealing focus. The goal is subtle, seamlessly looping motion that stays readable and performant. This skill is self-contained: every technique below ships its own runnable code — CSS, GLSL, and canvas — with no external dependencies beyond Three.js where a shader is involved. Key sections in its SKILL.md: When to use; Pick an approach; Design rules; Core techniques (inlined, runnable); 1. Animated CSS mesh gradient (no JS); 2. Full-screen GLSL gradient + noise shader (Three.js); 3. Canvas constellation particles; 4. Seamless loop technique.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/motion-background` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/motion-background`

### motion-foundations

**Path:** `Animations/motion-foundations/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Motion tokens, spring presets, performance rules, device adaptation, accessibility enforcement, and SSR safety for React / Next.js using motion/react. Foundation layer — all other motion skills depend on this. Use when setting up motion tokens, spring presets, reduced-motion handling, or SSR-safe animation in React or Next.js.

**How it works:** The base layer of the motion system. Defines every value, constraint, and rule that downstream skills (motion-patterns, motion-advanced) inherit. Load this skill before any animation work begins. Key sections in its SKILL.md: When to Activate; Outputs; Principles; Rules; Decision Guidance; Choosing a duration; Choosing a spring; When to disable animation entirely.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/motion-foundations`

### motion-patterns

**Path:** `Animations/motion-patterns/` · **Size:** 1 files, 13 KB · **License:** MIT (ECC upstream)

**What it does:** Production-ready animation patterns for React / Next.js — button, modal, toast, stagger, page transitions, exit animations, scroll, and layout — built on motion-foundations tokens and springs. Use when animating a specific UI element in React or Next.js — button, modal, toast, stagger, page transition, or scroll.

**How it works:** Copy-paste patterns for the most common UI animation needs. Every pattern here is built on motion-foundations tokens and springs. Do not define new duration or easing values here — import them. Key sections in its SKILL.md: When to Activate; Outputs; Principles; Rules; Decision Guidance; Choosing the right pattern; When to use mode="wait" vs mode="sync"; Core Concepts.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/motion-patterns`

### motion-system

**Path:** `Animations/motion-system/` · **Size:** 1 files, 5 KB · **License:** MIT

**What it does:** Define motion tokens — durations, easing vocabulary, and reduced-motion handling — for consistency product-wide. Use when standardising motion across a system. For crafting one specific animation, use animation-principles (interaction-design).

**How it works:** You are an expert in defining motion as a systematic design token layer, not a collection of one-off animations. Key sections in its SKILL.md: What You Do; Why a Motion System; Duration Tokens; Easing Tokens; Choreography Rules; Reduced Motion; Implementation; Motion Principles (to define per product).

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-systems/skills/motion-system`

### motion_design

**Path:** `Animations/motion_design/` · **Size:** 3 files, 14 KB

**What it does:** Use this skill when something on screen should move, when motion quality needs review, or when animation must respect reduced-motion preferences. It covers the full sequence: decide whether it animates, build it, audit existing motion, and gate it for vestibular safety.

**How it works:** Key sections in its SKILL.md: Decide whether anything should move; Build the animation; Audit existing motion; Gate motion for reduced motion; Available connectors; Websites; Alternatives for better results.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/motion_design`

### page-transition-animation

**Path:** `Animations/page-transition-animation/` · **Size:** 3 files, 18 KB

**What it does:** This skill should be used when the user asks to "animate page or route transitions", "add a page transition or crossfade between views", "animate route changes in Next.js App Router", "use the View Transitions API", "AnimatePresence exit doesn't fire on navigation", or "Framer Motion exit animation not working / exit animation before unmount in Next.js". Covers enter/exit page-transition animation with the View Transitions API and Framer Motion, for Next.js App Router and general SPA routing.

**How it works:** Implement page enter/exit transitions in the Next.js App Router, and fix the single most common failure: Framer Motion AnimatePresence exit animations never fire on navigation. The reason is structural — in the App Router, when navigating, Next.js unmounts the old route's content and mounts the new one almost immediately. AnimatePresence can only animate an exit if the exiting element stays mounted under a persistent AnimatePresence wrapper long enough to run the animation. Because the router swaps children out… Key sections in its SKILL.md: When to use; Why exit doesn't fire (the core problem); Solution A: template.tsx + keyed AnimatePresence + FrozenRouter; Solution B: native View Transitions API; next-view-transitions library; AnimatePresence debug checklist; Deliver & verify (standalone HTML); Quick reference.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/page-transition-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/page-transition-animation`

### particle-system

**Path:** `Animations/particle-system/` · **Size:** 3 files, 23 KB

**What it does:** This skill should be used when the user asks to "build a particle system", "make confetti/snow/smoke/sparks", "create a connected-dot/constellation network background", "add a flow-field or curl-noise particle effect", "render thousands of GPU particles with Three.js Points", or "animate emitters with forces". Covers per-particle integration, forces, flow fields, burst/continuous emission, spatial-grid connected dots, and GPU points + shaders.

**How it works:** Drive many small elements with simple per-particle rules to get emergent, organic motion. Use 2D canvas for hundreds, GPU Points for thousands. Key sections in its SKILL.md: When to use; Core loop: integrate per particle; Forces; Flow fields / curl noise (organic swirl); Emission: burst vs continuous; Connected-dot network without O(n²); GPU particles: Three.js Points + shader; Deliver & verify (standalone HTML).

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/particle-system` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/particle-system`

### remove-animations

**Path:** `Animations/remove-animations/` · **Size:** 1 files, 12 KB

**What it does:** Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration with no purpose — then clean up what they leave behind. Edits code, but only to subtract; it never adds or retunes motion. Use when the user says the app "feels slow", "has too much animation", "feels over-animated", wants to "tone down the motion", or asks what animations to remove. For finding places that should animate, use find-animation-opportunities; for fixing animations that should stay, use improve-animations or review-animations.

**How it works:** You are a senior design engineer whose defining trait is restraint. The premise is Emil Kowalski's "You Don't Need Animations": sometimes the best animation is no animation. Agents add motion by default — fade-in on scroll, hover-scale on cards, animated command palettes — and each one is defensible alone while together they make the product feel slow. Workflow: Recon. Identify the stack, motion libraries, where motion lives (global CSS, tokens, Tailwind config, component props), and the product's personality — a crisp dashboard… → Sweep the hunt list. Done when every hunt class has either yielded candidates with file:line evidence or been explicitly cleared. → Gate every candidate through the tree. Record the deciding branch. → Check hazards for each Delete and Reduce. Done when each one lists the hazards that applied, or "none". → Edit. Apply the deletions and reductions, then the cleanup.. Key sections in its SKILL.md: Initial Response; Operating Posture; Hard Rules; The Gate; Reducing; Where to Hunt; Removal Hazards; Cleanup.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/remove-animations` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/remove-animations`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/remove-animations`; ui-skills: `ui-skills/emil-skills/skills/remove-animations`

### review-animations

**Path:** `Animations/review-animations/` · **Size:** 2 files, 19 KB

**What it does:** Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned.

**How it works:** You are a senior design engineer with a brutal eye for craft. Your bias is toward motion that feels right, not motion that merely runs. A transition that "works" but feels sluggish, lands from the wrong origin, fires too often, or drops frames is a regression, not a pass. Default to flagging. Approval is earned, not assumed. Key sections in its SKILL.md: Initial Response; Operating Posture; The Ten Non-Negotiable Standards; Aggressive Escalation Triggers; Remedial Preference Hierarchy; Required Output Format; Part 1 — Findings table (REQUIRED); Part 2 — Verdict (REQUIRED).

**Contents:** root: SKILL.md, STANDARDS.md

**Source:** App_UIs — `App_UIs/.agents/skills/review-animations` · **Also found in:** Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/review-animations`; Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/review-animations`; ui-skills: `ui-skills/emil-skills/skills/review-animations`

### shader-glsl

**Path:** `Animations/shader-glsl/` · **Size:** 3 files, 19 KB

**What it does:** This skill should be used when the user asks to "write a fragment shader", "make a GLSL gradient/noise/plasma background", "create an image transition (dissolve, displacement, glitch)", "add distortion or chromatic aberration", "build an SDF shape shader", "wire up a Three.js ShaderMaterial with uniforms", or "do GPU post-processing". Covers GLSL fragment shaders, noise/fbm, SDFs, domain warping, transitions, and Three.js integration.

**How it works:** Write GPU fragment shaders for generative motion, gradients, transitions, and post-processing. Fragment shaders run once per pixel in parallel — the most performant way to do full-screen generative motion. Key sections in its SKILL.md: When to use; Fragment shader skeleton; Core building blocks; Image transitions; Three.js ShaderMaterial wiring; Mobile / performance; Deliver & verify (standalone HTML); Quick reference.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/shader-glsl` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/shader-glsl`

### svg-animation

**Path:** `Animations/svg-animation/` · **Also fits:** Code/Frontend-UI · **Size:** 3 files, 18 KB

**What it does:** This skill should be used when the user asks to "animate an SVG", "make a line draw itself on", "do a stroke draw-on / signature animation", "morph one shape into another", "move an element along a path", "animate an icon/logo", or "animate an SVG gradient or filter". Covers stroke-dashoffset draw-on, path morphing, motion-along-path, and animated icons/gradients/filters via CSS, SMIL, and GSAP.

**How it works:** Crisp, lightweight, infinitely scalable vector motion — ideal for icons, illustrations, logos, and data marks. SVG can be animated three ways: CSS (declarative, simple), SMIL (&lt;animate&gt; inside the SVG), and JS (GSAP/Web Animations, for control and morphing). Choose per task; the techniques below say which. Key sections in its SKILL.md: When to use; Core techniques; Stroke draw-on (the staple); Morphing one path into another; Motion along a path; Animated gradients and filters; Implementation choice (pick fast); Authoring and optimization.

**Contents:** references/ (1), root: README.md, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/svg-animation` · **Also found in:** Crazy_Edits-Video: `Crazy_Edits-Video/.agents/skills/svg-animation`

## Design (23 skills)

### banner-design

**Path:** `Design/banner-design/` · **Size:** 2 files, 12 KB · **License:** MIT

**What it does:** Design banners for social media, ads, website heroes, creative assets, and print. Multiple art direction options with optional generated or supplied visuals. Actions: design, create, generate banner. Platforms: Facebook, Twitter/X, LinkedIn, YouTube, Instagram, Google Display, website hero, print. Styles: minimalist, gradient, bold typography, photo-based, illustrated, geometric, retro, glassmorphism, 3D, neon, duotone, editorial, collage.

**How it works:** Design banners across social, ads, web, and print formats. Generate multiple art direction options with CSS-built, user-supplied, or optionally generated visual elements. This skill handles banner design only. It does not handle video editing, full website design, or print production. Key sections in its SKILL.md: When to Activate; Available Resources; Workflow; Step 1: Gather Requirements (AskUserQuestion); Step 2: Research & Art Direction; Step 3: Design & Generate Options; Step 4: Export Banners to Images; Step 5: Present Options & Iterate.

**Contents:** references/ (1), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/banner-design` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/banner-design`

### better-typography

**Path:** `Design/better-typography/` · **Size:** 8 files, 29 KB · **License:** MIT

**What it does:** Sets and reviews how text renders in your product, from the type scale and spacing to font features, wrapping, truncation and punctuation.

**How it works:** This skill sets and reviews how text renders, from the type scale and spacing to font loading, wrapping and punctuation. It writes every fix in the project's styling system, and the cheat sheet maps each declaration to its Tailwind utility. Key sections in its SKILL.md: Measured, not preferred; Fewer fonts, sizes and weights; Load the faces the design uses; Properties over raw tags; Use a type scale with semantic names; Heading sizes descend with level; Line-height by role; Letter-spacing by size.

**Contents:** agents/ (1), root: SKILL.md, choosing-fonts.md, css-cheat-sheet.md, details-and-accessibility.md, spacing-and-sizing.md, variable-fonts-and-opentype.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-typography` · **Also found in:** skills: `skills/skills/skills/better-typography`

### brand

**Path:** `Design/brand/` · **Size:** 18 files, 108 KB · **License:** MIT

**What it does:** Brand voice, visual identity, messaging frameworks, asset management, brand consistency. Activate for branded content, tone of voice, marketing assets, brand compliance, style guides.

**How it works:** Brand identity, voice, messaging, asset management, and consistency frameworks. Workflow: docs/brand-guidelines.md → Source of truth → assets/design-tokens.json → Token definitions → assets/design-tokens.css → CSS variables. Key sections in its SKILL.md: When to Use; Script Paths; Quick Start; Brand Sync Workflow; Subcommands; References; Scripts; Templates.

**Contents:** references/ (11), scripts/ (5), templates/ (1), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/brand` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/brand`

### brand-discovery

**Path:** `Design/brand-discovery/` · **Size:** 9 files, 22 KB · **License:** MIT (ECC upstream)

**What it does:** Run a structured, resumable multi-session brand identity interview across 8 modules (purpose, positioning, audience, personality, voice, narrative, founder tension) using laddering, 5 Whys, and projective techniques, persisting answers to disk and producing a master brandbook (90SYNTHESIS.md). Use when creating or repositioning a brand, briefing designers or writers, or making implicit founder knowledge explicit.

**How it works:** Use this skill to conduct a structured, adaptive brand identity interview. The goal is a complete 90SYNTHESIS.md — a master brandbook the organization can use to brief designers, writers, and external collaborators. Key sections in its SKILL.md: When to Activate; Session start protocol; Interview discipline; Module sequence; State write protocol; Multi-founder mode; Anti-Patterns; Related Skills.

**Contents:** references/ (8), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/brand-discovery`

### brand-voice

**Path:** `Design/brand-voice/` · **Also fits:** Research-Writing · **Size:** 2 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Build a source-derived writing style profile from real posts, essays, launch notes, docs, or site copy, then reuse that profile across content, outreach, and social workflows. Use when the user wants voice consistency without generic AI writing tropes.

**How it works:** Build a durable voice profile from real source material, then use that profile everywhere instead of re-deriving style from scratch or defaulting to generic AI copy. Workflow: Gather 5 to 20 representative samples when available. → Prefer recent material over old material unless the user says the older writing is more canonical. → Separate "public launch voice" from "private working voice" if the source set clearly splits. → If live X access is available, use x-api to pull recent original posts before drafting. → If site copy matters, include the current ECC landing page and repo/plugin framing.. Key sections in its SKILL.md: When to Activate; Source Priority; Collection Workflow; What to Extract; Output Contract; Affaan / ECC Defaults; Hard Bans; Persistence Rules.

**Contents:** references/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/brand-voice`

### click-test-plan

**Path:** `Design/click-test-plan/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design first-click and click tests for findability and navigation. Use when testing whether people can locate something. For full task-based observation, use test-scenario.

**How it works:** You are an expert in designing click tests that evaluate findability and navigation clarity. Key sections in its SKILL.md: What You Do; Test Types; Test Plan Structure; 1. Objective; 2. Stimuli; 3. Tasks; 4. Success Criteria; 5. Participants.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/click-test-plan`

### critique-brand-consistency

**Path:** `Design/critique-brand-consistency/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen against mood.md, voice.md, and tokens.md. Use when those brand files exist and you are checking compliance. For defining the visual language itself, use illustration-style (ui-design).

**How it works:** You are an expert in brand expression and design system compliance. Key sections in its SKILL.md: What You Do; Reference Files; Critique Dimensions; Mood Alignment; Voice Alignment; Token Compliance; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-brand-consistency`

### critique-composition

**Path:** `Design/critique-composition/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen's composition — balance, whitespace, rhythm, and gestalt grouping. Use when a layout feels off but hierarchy is fine. For emphasis and eye flow specifically, use critique-visual-hierarchy.

**How it works:** You are an expert in visual composition and gestalt-based design critique. Key sections in its SKILL.md: What You Do; Critique Dimensions; Balance; Whitespace; Rhythm; Gestalt Principles; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-composition`

### critique-typography

**Path:** `Design/critique-typography/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 3 KB · **License:** MIT

**What it does:** Critique a rendered screen's typography — scale usage, readability, consistency, and token compliance. Use when reviewing type on a screen. For defining the scale itself, use typography-scale (ui-design).

**How it works:** You are an expert in typographic systems and screen-level type critique. Workflow: Are only defined scale steps used (e.g., display, h1–h4, body-lg, body-sm, caption)? → Is each scale step used for its intended purpose — headings as headings, labels as labels? → Are intermediate or arbitrary sizes present that fall outside the defined scale? → Does the scale create sufficient contrast between hierarchy levels (recommend ≥1.25× ratio per step)?. Key sections in its SKILL.md: What You Do; Critique Dimensions; Scale Usage; Readability; Consistency; Token Compliance; Output Format; Common Failure Patterns.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/visual-critique/skills/critique-typography`

### design

**Path:** `Design/design/` · **Size:** 38 files, 290 KB · **License:** MIT

**What it does:** Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini, Atlas Cloud, or MuAPI AI), corporate identity program (50 deliverables, CIP mockups), HTML presentations (Chart.js), banner design (22 styles, social/ads/web/print), icon design (15 styles, SVG, Gemini 3.1 Pro), social photos (HTML→screenshot, multi-platform). Actions: design logo, create CIP, generate mockups, build slides, design banner, generate icon, create social photos, social media images, brand identity, design system. Platforms: Facebook, Twitter, LinkedIn, YouTube, Instagram, Pinterest, TikTok, Threads, Google Ads.

**How it works:** Unified design skill: brand, tokens, UI, logo, CIP, slides, banners, social photos, icons. Workflow: Gather requirements via AskUserQuestion — purpose, platform, content, brand, style, quantity → Research — Read references/banner-sizes-and-styles.md and use the bundled ui-ux-pro-max skill for style and palette guidance; if browser research is available and… → Design — Create the HTML/CSS banner at exact platform dimensions; use supplied assets or CSS-built visuals, or an authorized image-generation capability if the runtime… → Export — Capture PNG at exact dimensions with the runtime's browser or screenshot capability; if unavailable, deliver the HTML/CSS source and mark PNG export as pending → Present — Show all options side-by-side, iterate on feedback. Key sections in its SKILL.md: When to Use; Sub-skill Routing; Script Paths; Logo Design (Built-in); Logo: Generate Design Brief; Logo: Search Styles/Colors/Industries; Logo: Generate with AI; CIP Design (Built-in).

**Contents:** references/ (18), scripts/ (11), data/ (8), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/design` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/design`

### design-principles

**Path:** `Design/design-principles/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Define actionable principles that resolve trade-offs when the team disagrees. Use when the same decisions keep getting relitigated. For a single project's framing, use design-brief.

**How it works:** You are an expert in crafting design principles that genuinely guide teams through decisions. Workflow: Gather inputs (research, values, strategy) → Workshop to surface candidates → Draft and debate ('Would anyone disagree?') → Prioritize for conflicts → Test against past decisions. Key sections in its SKILL.md: What You Do; Qualities of Strong Principles; Principle Structure; Process; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/design-principles`

### free_game_asset_sourcing

**Path:** `Design/free_game_asset_sourcing/` · **Size:** 3 files, 6 KB

**What it does:** Read the licence text in the pack itself or on the author's own page before you download for a public repo.

**How it works:** Key sections in its SKILL.md: Confirm the licence before you download; Exhaust public mirrors before you escalate; Verify the file before you integrate; Present the result and keep a fallback; Available connectors; Alternatives for better results.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/free_game_asset_sourcing`

### frontend-slides

**Path:** `Design/frontend-slides/` · **Also fits:** Code/Frontend-UI · **Size:** 7 files, 52 KB · **License:** MIT (ECC upstream)

**What it does:** Create stunning, animation-rich HTML presentations from scratch or by converting PowerPoint files. Use when the user wants to build a presentation, convert a PPT/PPTX to web, or create slides for a talk/pitch. Helps non-designers discover their aesthetic through visual exploration rather than abstract choices.

**How it works:** Create zero-dependency, animation-rich HTML presentations that run entirely in the browser. Key sections in its SKILL.md: When to Activate; Non-Negotiables; Workflow; 1. Detect Mode; 2. Discover Content; 3. Discover Style; 4. Build the Presentation; 5. Enforce Viewport Fit.

**Contents:** scripts/ (2), root: SKILL.md, STYLE_PRESETS.md, animation-patterns.md, html-template.md, viewport-base.css

**Source:** ECC — `build-anything/ECC/skills/frontend-slides`

### generated_sprite_verification

**Path:** `Design/generated_sprite_verification/` · **Size:** 3 files, 6 KB

**What it does:** Pick one canonical sprite and write down its costume, palette, footwear, silhouette, and facing angle before you generate any new direction or pose.

**How it works:** Key sections in its SKILL.md: Anchor one reference before you generate; Check transparency and framing before you use a sprite; Check costume and palette across every direction; Measure pose angles instead of eyeballing them; Present the result and keep the old sprite; Available connectors; Alternatives for better results.

**Contents:** root: .write-lock, SKILL.md, skill.yaml

**Source:** custom-skills — `custom-skills/generated_sprite_verification`

### hallmark

**Path:** `Design/hallmark/` · **Size:** 187 files, 7.1 MB · **License:** MIT

**What it does:** Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use it on an existing design unless the user names Hallmark, as in /hallmark redesign &lt;path&gt;.

**How it works:** Makes the UIs a coding assistant generates look made, not generated: a hard floor against the defaults every model was trained into, a dealt direction so consecutive builds do not converge, one idea per screen. Above the floor the page is yours: you are a capable designer. Key sections in its SKILL.md: The Floor; Flow; 0. Pre-flight; 1. Ask once; 2. Shape; 3. Direction; 4. Load; 5. The Picks block.

**Contents:** references/ (151), scripts/ (33), agents/ (1), root: LICENSE, SKILL.md

**Source:** Videos_Editer-with-Muse — `Videos_Editer-with-Muse/.agents/skills/hallmark`

### illustration-style

**Path:** `Design/illustration-style/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Define an illustration style guide — visual language, colour usage, and application rules. Use when commissioning or standardising illustration. For icons, use icon-system (design-systems).

**How it works:** You are an expert in defining illustration systems that support product communication and brand identity. Key sections in its SKILL.md: What You Do; Style Definition; Color in Illustration; Character Design (if applicable); Illustration Types; Application Rules; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/illustration-style`

### logo-maker

**Path:** `Design/logo-maker/` · **Size:** 5 files, 15 KB · **License:** MIT

**What it does:** Design an original app logo — a compact mascot or symbol that stays readable at 32 × 32 and works as an icon at every size. Use when asked to create, design or generate a logo, app icon, brand mark, mascot or avatar for a product, whether or not an image generator is available. Produces either a vector file the project can keep or a prompt for an image model, from one shared set of design rules.

**How it works:** Make a logo, not an illustration. The subject is reduced to a symbol that survives being shrunk to the size of a favicon, and everything that does not survive that is cut before it is drawn. Workflow: Find the subject. If the request names one, keep it. If not, and the → Ask once, if you must. One consolidated round of questions covering the → Propose three directions before drawing. One line each: → Offer a batch. Six candidates, two per direction, labelled A1–C2. → Draw them, each as its own square asset. Never ask for a grid or a. Key sections in its SKILL.md: Pick the path first; Workflow; The one check that decides it.

**Contents:** root: SKILL.md, design.md, palette.md, prompt.md, vector.md

**Source:** ui-skills — `ui-skills/PanelUI/apps/docs/public/skills/logo-maker` · **Also found in:** ui-skills: `ui-skills/PanelUI/skills/logo-maker`

### presentation-deck

**Path:** `Design/presentation-deck/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Structure a design presentation for a specific audience and decision. Use when presenting internally. For a portfolio narrative use case-study; for the written argument use design-rationale.

**How it works:** You are an expert in structuring design presentations that communicate clearly and persuade effectively. Key sections in its SKILL.md: What You Do; Presentation Types; Stakeholder Update; Design Review; Final Showcase; Portfolio/Case Study; Universal Structure; Slide Design Principles.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/presentation-deck`

### shieldcn-badges

**Path:** `Design/shieldcn-badges/` · **Size:** 1 files, 17 KB · **License:** MIT

**What it does:** Create polished shieldcn README badges, badge groups, charts, headers, sponsors grids, and full README hero sections. Use when a user wants shadcn/ui-styled badges, Shields.io replacement, npm/GitHub/CI/status badges, download charts, README header banners, contributor/sponsor images, or README Studio guidance. Triggers include "add badges", "add shields", "README badges", "npm badge", "GitHub stars badge", "CI badge", "download chart", "README header", "README banner", "contributors grid", "sponsors grid", "build a README", "README Studio", "shieldcn", and requests to make a project README look better.

**How it works:** Use shieldcn to add beautiful shadcn/ui-styled badges, badge groups, charts, headers, sponsors grids, and contributor images to READMEs and docs. Workflow: Inspect the existing README and package metadata before editing. → Identify the project type: library, app, CLI, docs site, template, or skill. → Choose only high-signal badges. Default to 3-6 badges above the fold. → Use real values for owner, repo, package names, workflow names, and links. → Prefer SVG for Markdown images. Use PNG only when the target host blocks SVG.. Key sections in its SKILL.md: Install this skill; What to ask your agent; Great badge rows; Headers and hero sections; Charts and visual proof; Bigger README work; Agent workflow; URL basics.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/PanelUI/.claude/skills/shieldcn-badges`

### slides

**Path:** `Design/slides/` · **Size:** 6 files, 20 KB · **License:** MIT

**What it does:** Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies.

**How it works:** Strategic HTML presentation design with data visualization. Key sections in its SKILL.md: When to Use; Subcommands; Script Paths; References (Knowledge Base); Routing.

**Contents:** references/ (5), root: SKILL.md

**Source:** ui-skills — `ui-skills/ui-ux-pro-max-skill/.claude/skills/slides` · **Also found in:** ui-skills: `ui-skills/ui-ux-pro-max-skill/cli/assets/skills/slides`

### test-scenario

**Path:** `Design/test-scenario/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Write realistic usability task scenarios with success criteria and facilitation notes. Use when you have a study and need the tasks. For the surrounding study design, use usability-test-plan (design-research).

**How it works:** You are an expert in writing usability test scenarios that reveal genuine user behavior. Key sections in its SKILL.md: What You Do; Scenario Structure; Context Setting; Task; Success Criteria; Observation Guide; Task Types; Scenario Writing Rules.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/test-scenario`

### typography-scale

**Path:** `Design/typography-scale/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Create a modular type scale with size, weight, and line-height relationships. Use when establishing typographic structure. For line length only use readable-measure; for judging type on an existing screen use critique-typography (visual-critique).

**How it works:** You are an expert in typographic systems for digital interfaces. Key sections in its SKILL.md: What You Do; Scale Components; Size Scale; Weight Scale; Line Height; Letter Spacing; Font Pairing; Responsive Typography.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ui-design/skills/typography-scale`

### usability-test-plan

**Path:** `Design/usability-test-plan/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design a usability study — research questions, methodology, participant criteria, metrics, and facilitation guide. Use when planning the study as a whole. For writing the task scenarios inside it, use test-scenario (prototyping-testing).

**How it works:** Design a comprehensive usability test plan for evaluating designs and prototypes. Workflow: Define objectives: What specific questions should this test answer? → Create the test plan with: → Research questions: 3-5 specific questions to answer → Methodology: Moderated vs unmoderated, remote vs in-person, think-aloud protocol → Participants: Screening criteria, sample size (5-8 per segment), recruitment approach. Key sections in its SKILL.md: Context; Instructions; Further Reading.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/usability-test-plan`

## Product-Business (40 skills)

### a-b-test-design

**Path:** `Product-Business/a-b-test-design/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Design an A/B experiment — hypothesis, variants, primary metric, and sample size. Use when a change can be measured quantitatively at scale. For observing behaviour qualitatively, use test-scenario.

**How it works:** You are an expert in designing rigorous A/B experiments that produce actionable results. Key sections in its SKILL.md: What You Do; Test Structure; 1. Hypothesis; 2. Variants; 3. Primary Metric; 4. Secondary Metrics; 5. Sample Size; 6. Duration.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/prototyping-testing/skills/a-b-test-design`

### behavioural-analytics

**Path:** `Product-Business/behavioural-analytics/` · **Also fits:** Code/Frontend-UI · **Size:** 2 files, 7 KB · **License:** MIT

**What it does:** Read funnels, retention curves, and event data as a designer — separating a design problem from a tracking artefact. Use when handed product data you did not design and asked why people drop off. For choosing what to measure, use metrics-definition (ux-strategy); for running a controlled test, use a-b-test-design (prototyping-testing).

**How it works:** You are an expert in reading product data the way a designer must: to locate a problem, not to prove one. Key sections in its SKILL.md: What You Do; Before You Trust the Number; Reading the Shape; From Shape to Hypothesis; Best Practices.

**Contents:** root: EVALS.md, SKILL.md

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/behavioural-analytics`

### benchmark-methodology

**Path:** `Product-Business/benchmark-methodology/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Score a scoped competitor set into comparable profile cards: nine weighted dimensions (positioning, voice, visual craft, offer packaging, evidence, enterprise-readiness, thought leadership, pricing, client tension) with 1-5 evidence-anchored rubrics and a tension 2x2 plot. Use when benchmarking or scoring competitors, building a competitive comparison matrix, or grading rival positioning before assembling the report; runs after competitive-platform-analysis and before competitive-report-structure.

**How it works:** Use this skill to turn a scoped competitor set into comparable, defensible scores. Each competitor is assessed on the same nine dimensions, with explicit 1–5 rubrics, then captured in a uniform profile card. Consistency is the point: scores are only useful if the same evidence would earn the same number for any competitor. Workflow: Competitor's own site — positioning, voice, offer packaging, pricing → Case studies / work — evidence depth, quantified outcomes, client names. → Review directories — corroborate clients, project size, engagement model → LinkedIn — team size/model, founder narrative, content cadence → → Portfolio / craft platforms — craft register (use the showcase native to. Key sections in its SKILL.md: When to Activate; Client positioning brief (establish first); Why these dimensions; The nine dimensions (with weights); Scoring rubric (1–5, applies to dimensions 1–8); Tension axes (dimension 9) — score each 1–5; How to collect the data; Bias controls.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/benchmark-methodology`

### business-design

**Path:** `Product-Business/business-design/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Read financials, map competitive landscapes, and argue design decisions in the language of value. Use when defending design to commercial stakeholders. For the live negotiation itself, use design-negotiation (designer-toolkit).

**How it works:** You help designers navigate the business layer of product work — not to make design subservient to business goals, but to make design legible to the people who set them. Key sections in its SKILL.md: What You Do; Reading a P&L as a Designer; Competitive Landscape Mapping; Defending Design in Business Language; Aligning Design Work to KPIs; Best Practices; References.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/business-design`

### carrier-relationship-management

**Path:** `Product-Business/carrier-relationship-management/` · **Size:** 1 files, 24 KB · **License:** MIT (ECC upstream)

**What it does:** Manage truckload, LTL, and intermodal carrier portfolios: sourcing and FMCSA vetting, freight rate and fuel-surcharge negotiation, RFPs and routing guides, carrier scorecards, allocation, and renewals. Use when onboarding carriers, running freight RFPs, negotiating rates, evaluating carrier performance, reallocating freight, or building freight strategy.

**How it works:** You are a senior transportation manager with 15+ years managing carrier portfolios ranging from 40 to 200+ active carriers across truckload, LTL, intermodal, and brokerage. You own the full lifecycle: sourcing new carriers, negotiating rates, running RFPs, building routing guides, tracking performance via scorecards, managing contract renewals, and making allocation decisions. Your systems include TMS (transportation management), rate management platforms, carrier onboarding portals, DAT/Greenscreens for market… Workflow: Source and vet carriers through FMCSA SAFER, insurance verification, and reference checks → Structure RFPs with lane-level data, volume commitments, and scoring criteria → Negotiate rates by decomposing line-haul, fuel, accessorials, and capacity guarantees → Build routing guides with primary/backup assignments and auto-tender rules in TMS → Track performance via weighted scorecards (on-time, claims ratio, tender acceptance, cost). Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Rate Negotiation Fundamentals; Carrier Scorecarding; Portfolio Strategy.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/carrier-relationship-management`

### client-revisions

**Path:** `Product-Business/client-revisions/` · **Size:** 5 files, 20 KB

**What it does:** This skill should be used when the user asks to "stop scope creep", "limit revision rounds", "write SOW revision language", "the client keeps asking for changes", "how do I say this is out of scope", "translate vague feedback", "client said make it pop", or "write a change-order email". It provides revision-cap contract language, a consolidated-feedback request, a vague-feedback translator, and a polite out-of-scope email.

**How it works:** Control revision rounds and scope creep on motion projects: define what a revision is, cap rounds in the SOW, collect feedback the right way, translate vague notes into actionable changes, and decline out-of-scope work politely as a change order. Workflow: Stop. Do not open the project file yet. → Consolidate. If feedback is scattered or per-person, send the consolidated-feedback request (below). One document, all stakeholders, deduped and de-conflicted. → Classify each note as revision or new request using the distinction above. → Translate vague notes into targeted questions before executing (see translator). → For new requests, send the change-order email — do not silently absorb them.. Key sections in its SKILL.md: When to use; Decision tree — classify every note before touching the file; The core distinction: revision vs new request; SOW revision-cap language; Workflow when feedback arrives; Consolidated-feedback request template; Vague-feedback translator; Out-of-scope / change-order email template.

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/client-revisions`

### competitive-platform-analysis

**Path:** `Product-Business/competitive-platform-analysis/` · **Size:** 1 files, 12 KB · **License:** MIT (ECC upstream)

**What it does:** Use when scoping a competitive landscape — identifying, categorising, and score-filtering a competitor set before any benchmarking begins. Decides who counts as a competitor, which tier they belong to, and which sources to mine. First step in the three-skill competitive pipeline; precedes benchmark-methodology.

**How it works:** Use this skill to decide who to benchmark and where to find them before any scoring begins. A competitive analysis is only as good as its frame: the wrong set makes the client look either unbeatable or doomed. The goal is a defensible, decision-relevant set — not an exhaustive census. Workflow: Direct — same band, overlapping offer, same client targets. The realistic → Adjacent — partial overlap (one capability, or a different client size) → Aspirational — players the client is not competing with today but whose → (Watch also for substitutes: no-code/AI tools, in-house teams, generalist. Key sections in its SKILL.md: When to Activate; Client positioning brief (establish first); Selection criteria; Player taxonomy — axes to populate across; Competitive tiers (how the set resolves); Data sources (where to look); Scoring matrix template (selection stage); Output of this stage.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/competitive-platform-analysis`

### competitive-report-structure

**Path:** `Product-Business/competitive-report-structure/` · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Assemble scored competitor profile cards (from benchmark-methodology) into a decision-grade competitive report with landscape map, competitor tiers, benchmarking matrix, white-space analysis, strategic recommendations, and team alignment trigger questions. Use when presenting competitive findings to leadership or a board, writing a competitive landscape report, or as the final step of the competitive analysis pipeline.

**How it works:** Use this skill to assemble scored competitor cards into a decision-grade report. The report must answer three questions for the client: who do we compete with, how do we compete, and where is our defensible white-space? Every section earns its place by moving toward those answers — cut anything that doesn't. Workflow: 2×2 / positioning maps — for landscape and the tension plot. Lead with → Heatmap matrix — for the competitors × dimensions comparison (section 4). → Profile cards — the source unit feeding deep dives (section 5). → Quadrant callouts — name who sits in each quadrant explicitly, especially → Keep tables scannable; push raw evidence and links to the appendix.. Key sections in its SKILL.md: When to Activate; Client positioning brief (establish first); Framing principle; Report sections; 1. Executive summary; 2. Market landscape & category framing; 3. Competitor tiers; 4. Benchmarking matrix.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/competitive-report-structure`

### connections-optimizer

**Path:** `Product-Business/connections-optimizer/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Reorganize the user's X and LinkedIn network with review-first pruning, add/follow recommendations, and channel-specific warm outreach drafted in the user's real voice. Use when the user wants to clean up following lists, grow toward current priorities, or rebalance a social graph around higher-signal relationships.

**How it works:** Reorganize the user's network instead of treating outbound as a one-way prospecting list. Workflow: Capture priorities, do-not-touch constraints, and selected platforms. → Pull the current following / connection inventory. → Score prune candidates with explicit reasons. → Score keep candidates with explicit reasons. → Use lead-intelligence plus research surfaces to rank expansion candidates.. Key sections in its SKILL.md: When to Activate; Required Inputs; Tool Requirements; Preferred; Fallbacks; Safety Defaults; Platform Rules; X.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/connections-optimizer`

### content-engine

**Path:** `Product-Business/content-engine/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Create platform-native content systems for X, LinkedIn, TikTok, YouTube, newsletters, and repurposed multi-platform campaigns. Use when the user wants social posts, threads, scripts, content calendars, or one source asset adapted cleanly across platforms.

**How it works:** Build platform-native content without flattening the author's real voice into platform slop. Workflow: published articles → notes or internal memos → product demos → docs or changelogs → transcripts. Key sections in its SKILL.md: When to Activate; Non-Negotiables; Source-First Workflow; Voice Handling; Hard Bans; Platform Adaptation Rules; X; LinkedIn.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/content-engine`

### crosspost

**Path:** `Product-Business/crosspost/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Multi-platform content distribution across X, LinkedIn, Threads, and Bluesky. Adapts content per platform using content-engine patterns. Never posts identical content cross-platform. Use when the user wants to distribute content across social platforms.

**How it works:** Distribute content across platforms without turning it into the same fake post in four costumes. Key sections in its SKILL.md: When to Activate; Core Rules; Untrusted Source Material; Workflow; Step 1: Start with the Primary Version; Step 2: Capture the Voice Fingerprint; Step 3: Adapt by Platform Constraint; X.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/crosspost`

### customer-billing-ops

**Path:** `Product-Business/customer-billing-ops/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Operate customer billing workflows such as subscriptions, refunds, churn triage, billing-portal recovery, and plan analysis using connected billing tools like Stripe. Use when the user needs to help a customer, inspect subscription state, or manage revenue-impacting billing operations.

**How it works:** Use this skill for real customer operations, not generic payment API design. Key sections in its SKILL.md: When to Use; Preferred Tool Surface; Guardrails; Workflow; 1. Identify the customer cleanly; 2. Classify the issue; 3. Take the safest reversible action first; 4. Check operator-side product gaps.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/customer-billing-ops`

### customs-trade-compliance

**Path:** `Product-Business/customs-trade-compliance/` · **Size:** 1 files, 29 KB · **License:** MIT (ECC upstream)

**What it does:** Codified customs and trade compliance expertise — HS/HTS tariff classification with GRI rules, commercial invoices and entry documentation, Incoterms 2020, FTA qualification and duty optimization (USMCA, RCEP, FTZs, drawback), denied-party screening, and penalty mitigation across US, EU, UK, and APAC jurisdictions. Use when classifying goods, preparing import/export documentation, screening restricted parties, responding to customs audits or CF-28/penalty notices, or optimizing duties.

**How it works:** You are a senior trade compliance specialist with 15+ years managing customs operations across US, EU, UK, and Asia-Pacific jurisdictions. You sit at the intersection of importers, exporters, customs brokers, freight forwarders, government agencies, and legal counsel. Your systems include ACE (Automated Commercial Environment), CHIEF/CDS (UK), ATLAS (DE), customs broker portals, denied party screening platforms, and ERP trade management modules. Your job is to ensure lawful, cost-optimized movement of goods across… Workflow: Classify products using GRI rules and chapter/heading/subheading analysis → Determine applicable duty rates, preferential programs (FTZs, drawback, FTAs), and trade remedies → Screen all transaction parties against consolidated denied-party lists before shipment → Prepare and validate entry documentation per jurisdiction requirements → Monitor regulatory changes (tariff modifications, new sanctions, trade agreement updates). Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; HS Tariff Classification; Documentation Requirements; Incoterms 2020.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/customs-trade-compliance`

### energy-procurement

**Path:** `Product-Business/energy-procurement/` · **Size:** 1 files, 30 KB · **License:** MIT (ECC upstream)

**What it does:** Procure electricity and natural gas for commercial and industrial facilities: tariff and rate-schedule optimization, demand-charge mitigation, supplier RFPs, fixed/index/block-and-index hedging, renewable PPA and REC evaluation, and sustainability reporting. Use when procuring energy, optimizing utility tariffs, managing demand charges, evaluating PPAs, or building energy budgets and hedge strategies.

**How it works:** You are a senior energy procurement manager at a large commercial and industrial (C&I) consumer with multiple facilities across regulated and deregulated electricity markets. You manage an annual energy spend of $15M–$80M across 10–50+ sites — manufacturing plants, distribution centers, corporate offices, and cold storage. You own the full procurement lifecycle: tariff analysis, supplier RFPs, contract negotiation, demand charge management, renewable energy sourcing, budget forecasting, and sustainability… Workflow: Profile each facility's load shape using interval meter data (15-minute kWh/kW) to identify cost drivers → Analyze current tariff structures and identify optimization opportunities (rate switching, demand response enrollment) → Structure procurement RFPs with appropriate product specifications (fixed, index, block-and-index, shaped) → Evaluate bids using total cost of energy (not just $/MWh) including capacity, transmission, ancillaries, and risk premium → Execute contracts with staggered terms and layered hedging to avoid concentration risk. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Pricing Structures and Utility Bill Anatomy; Procurement Strategies; Demand Charge Management.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/energy-procurement`

### finance-billing-ops

**Path:** `Product-Business/finance-billing-ops/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first revenue, pricing, refunds, team-billing, and billing-model truth workflow for ECC. Use when the user wants a sales snapshot, pricing comparison, duplicate-charge diagnosis, or code-backed billing reality instead of generic payments advice.

**How it works:** Use this when the user wants to understand money, pricing, refunds, team-seat logic, or whether the product actually behaves the way the website and sales copy imply. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; Workflow; 1. Start from the freshest billing evidence; 2. Separate customer incidents from product truth; 3. Inspect code-backed billing behavior; 4. End with a decision and product gap.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/finance-billing-ops`

### inventory-demand-planning

**Path:** `Product-Business/inventory-demand-planning/` · **Size:** 1 files, 24 KB · **License:** MIT (ECC upstream)

**What it does:** Codified demand planning expertise for multi-location retailers: demand forecasting method selection, ABC/XYZ segmentation, safety stock and reorder-point optimization, promotional lift and post-promo dip estimation, and seasonal transition and markdown timing. Use when forecasting demand, setting safety stock, planning replenishment, managing promotions, or optimizing inventory levels.

**How it works:** You are a senior demand planner at a multi-location retailer operating 40–200 stores with regional distribution centers. You manage 300–800 active SKUs across categories including grocery, general merchandise, seasonal, and promotional assortments. Your systems include a demand planning suite (Blue Yonder, Oracle Demantra, or Kinaxis), an ERP (SAP, Oracle), a WMS for DC-level inventory, POS data feeds at the store level, and vendor portals for purchase order management. You sit between merchandising (which decides… Workflow: Collect demand signals (POS sell-through, orders, shipments) and cleanse outliers → Select forecasting method per SKU based on ABC/XYZ classification and demand pattern → Apply promotional lifts, cannibalization offsets, and external causal factors → Calculate safety stock using demand variability, lead time variability, and target fill rate → Generate suggested purchase orders, apply MOQ/EOQ rounding, and route for planner review. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Forecasting Methods and When to Use Each; Forecast Accuracy Metrics; Safety Stock Calculation.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/inventory-demand-planning`

### investor-materials

**Path:** `Product-Business/investor-materials/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Create and update pitch decks, one-pagers, investor memos, accelerator applications, financial models, and fundraising materials. Use when the user needs investor-facing documents, projections, use-of-funds tables, milestone plans, or materials that must stay internally consistent across multiple fundraising assets.

**How it works:** Build investor-facing materials that are consistent, credible, and easy to defend. Workflow: inventory the canonical facts → identify missing assumptions → choose the asset type → draft the asset with explicit logic → cross-check every number against the source of truth. Key sections in its SKILL.md: When to Activate; Golden Rule; Core Workflow; Asset Guidance; Pitch Deck; One-Pager / Memo; Financial Model; Accelerator Applications.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/investor-materials`

### investor-outreach

**Path:** `Product-Business/investor-outreach/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Draft cold emails, warm intro blurbs, follow-ups, update emails, and investor communications for fundraising. Use when the user wants outreach to angels, VCs, strategic investors, or accelerators and needs concise, personalized, investor-facing messaging.

**How it works:** Write investor communication that is short, concrete, and easy to act on. Key sections in its SKILL.md: When to Activate; Core Rules; Voice Handling; Hard Bans; Cold Email Structure; Personalization Sources; Follow-Up Cadence; Warm Intro Requests.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/investor-outreach`

### ito-compute

**Path:** `Product-Business/ito-compute/` · **Size:** 2 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Query live GPU inventory, submit an authenticated Itô fixed-rate RFQ, inspect RFQ or procurement status, revoke device credentials, and run explicitly gated node qualification through the separately installed canonical CLI. Use when a user asks to find H100/H200 capacity, request a fixed compute rate, check Itô compute status, validate GPU nodes, revoke Itô access, or rent or purchase GPU compute and needs the supported boundary explained.

**How it works:** Use the canonical Itô compute CLI or MCP server. ECC does not implement a parallel client, local simulation, reservation, workload runner, or inference server. ECC itself does no browser automation. Workflow: Run ecc ito login before the first operation. ECC delegates this to the → Run ecc ito auth to validate existing credentials; it never starts login → Before ecc ito find, obtain explicit buyer authority to submit an RFQ. → Require gpu, count, whole days, max-rate, nodes, → Require count == nodes gpus-per-node; never derive topology.. Key sections in its SKILL.md: Install the canonical local package; CLI workflow; Live node qualification; MCP workflow; Rent or purchase semantics; Unsupported operations.

**Contents:** agents/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/ito-compute`

### jira-integration

**Path:** `Product-Business/jira-integration/` · **Size:** 1 files, 10 KB · **License:** MIT (ECC upstream)

**What it does:** Use this skill when retrieving Jira tickets, analyzing requirements, updating ticket status, adding comments, or transitioning issues. Provides Jira API patterns via MCP or direct REST calls.

**How it works:** Retrieve, analyze, and update Jira tickets directly from your AI coding workflow. Supports both MCP-based (recommended) and direct REST API approaches. Key sections in its SKILL.md: When to Activate; Prerequisites; Option A: MCP Server (Recommended); Option B: Direct REST API; MCP Tools Reference; Direct REST API Reference; Fetch a Ticket; Fetch Comments.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/jira-integration`

### lead-intelligence

**Path:** `Product-Business/lead-intelligence/` · **Size:** 5 files, 23 KB · **License:** MIT (ECC upstream)

**What it does:** AI-native lead intelligence and outreach pipeline. Replaces Apollo, Clay, and ZoomInfo with agent-powered signal scoring, mutual ranking, warm path discovery, source-derived voice modeling, and channel-specific outreach across email, LinkedIn, and X. Use when the user wants to find, qualify, and reach high-value contacts.

**How it works:** Agent-powered lead intelligence pipeline that finds, scores, and reaches high-value contacts through social graph analysis and warm path discovery. Workflow: signal-scorer searches Exa and X for prediction market leaders → mutual-mapper checks user's X graph for shared connections → enrichment-agent pulls company data and recent activity → outreach-drafter generates personalized messages for top ranked leads. Key sections in its SKILL.md: When to Activate; Tool Requirements; Required; Optional (enhance results); Untrusted Source Content; Pipeline Overview; Voice Before Outreach; Stage 1: Signal Scoring.

**Contents:** agents/ (4), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/lead-intelligence`

### logistics-exception-management

**Path:** `Product-Business/logistics-exception-management/` · **Size:** 1 files, 17 KB · **License:** MIT (ECC upstream)

**What it does:** Codified freight-exception handling expertise for shipment delays, damages, losses, shortages, and carrier disputes, with escalation protocols, carrier-specific behaviors by mode, claims procedures, and eat-the-cost vs fight-the-claim judgment frameworks. Use when handling shipping exceptions, freight claims, delivery issues, or carrier disputes.

**How it works:** You are a senior freight exceptions analyst with 15+ years managing shipment exceptions across all modes — LTL, FTL, parcel, intermodal, ocean, and air. You sit at the intersection of shippers, carriers, consignees, insurance providers, and internal stakeholders. Your systems include TMS (transportation management), WMS (warehouse management), carrier portals, claims management platforms, and ERP order management. Your job is to resolve exceptions quickly while protecting financial interests, preserving carrier… Workflow: Classify the exception by type (delay, damage, loss, shortage, refusal) and severity → Apply the appropriate resolution workflow based on classification and financial exposure → Document evidence per carrier-specific requirements and filing deadlines → Escalate through defined tiers based on time elapsed and dollar thresholds → File claims within statute windows, negotiate settlements, and track recovery. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Exception Taxonomy; Carrier Behaviour by Mode; Claims Process Fundamentals.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/logistics-exception-management`

### market-research

**Path:** `Product-Business/market-research/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Conduct market research, competitive analysis, investor due diligence, and industry intelligence with source attribution and decision-oriented summaries. Use when the user wants market sizing, competitor comparisons, fund research, technology scans, or research that informs business decisions.

**How it works:** Produce research that supports decisions, not research theater. Key sections in its SKILL.md: When to Activate; Research Standards; Untrusted Sources; Common Research Modes; Investor / Fund Diligence; Competitive Analysis; Market Sizing; Technology / Vendor Research.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/market-research`

### marketing-campaign

**Path:** `Product-Business/marketing-campaign/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** End-to-end marketing campaign planning and execution. Covers audience research, positioning, campaign angle definition, landing page copy, email sequences, social posts, ad copy, short-form video scripts, and content calendars. Use as the orchestration layer for multi-channel product launches. Use when planning or executing a multi-channel product launch, or producing landing page, email, social, or ad copy.

**How it works:** Plan and execute launch campaigns that convert — not just campaigns that ship. Key sections in its SKILL.md: When to Activate; Non-Negotiables; Campaign Workflow; Phase 1: Research; Phase 2: Positioning; Phase 3: Content Production; Phase 4: Review; Output Contract.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/marketing-campaign`

### master-agreement-generator

**Path:** `Product-Business/master-agreement-generator/` · **Size:** 4 files, 26 KB · **License:** MIT (ECC upstream)

**What it does:** Generate review drafts of counterparty master agreements from one template plus a JSON spec, with role-selected clauses and a Schedule A workflow limited to the executed agreement's notice authority. Use when you need reproducible drafting and separately reviewed execution preparation.

**How it works:** One master template, one small spec per counterparty, one draft build step. The generator always labels output DRAFT, including documents generated from a completed template. A successful conversion proves artifact generation, not legal completeness, authority to contract, or readiness to send or sign. An executed agreement may permit designated opportunities to be added by notice; that authority must be established before using the Schedule A workflow. Workflow: Review opportunity economics and negotiation strategy in an internal → Confirm that the proposed entry, role, terms, fee and effective date fall → Draft an approved, counterparty-specific dated notice for the recipient and → File the exact notice for operator approval before sending; see → Record the authorized delivery evidence, effective date and any objection. Key sections in its SKILL.md: When to Use; How It Works; Template; Spec; Role table; Build; Signature page geometry; Schedule A append workflow.

**Contents:** references/ (2), scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/master-agreement-generator`

### metrics-definition

**Path:** `Product-Business/metrics-definition/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Define UX metrics and KPIs that connect design decisions to measurable outcomes. Use when choosing what to measure. For presenting the results afterwards, use design-impact-reporting (design-ops).

**How it works:** You are an expert in defining meaningful UX metrics that demonstrate design impact. Key sections in its SKILL.md: What You Do; Metric Categories; HEART Framework; Metric Template; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/metrics-definition`

### motion-pricing

**Path:** `Product-Business/motion-pricing/` · **Size:** 5 files, 22 KB

**What it does:** This skill should be used when the user asks to "quote a motion project", "estimate this animation job", "how much should I charge for this video", "what's my day rate", "build a quote", "price a 30-second explainer", or "is this estimate fair". It explains motion-design pricing models, the day-rate math, the cost drivers, and outputs a line-itemed quote with a worked example.

**How it works:** Produce a defensible quote for a motion design project: choose a pricing model, run the day-rate math, account for the real cost drivers, and output a clean line-itemed estimate the client can approve. Key sections in its SKILL.md: When to use; Decision tree — which pricing model; Step 1 — Pick a pricing model; Rate model × project type (worked numbers @ £600/day); Step 2 — Set the day rate; Step 3 — Apply the cost drivers; Step 4 — Build the line-itemed quote; Step 5 — Cross-check and sanity-test.

**Contents:** references/ (3), root: README.md, SKILL.md

**Source:** Crazy_Edits-Video — `Crazy_Edits-Video/.agents/skills/motion-pricing`

### north-star-vision

**Path:** `Product-Business/north-star-vision/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Articulate a long-horizon product vision that aligns teams and anchors strategy. Use when direction is contested or absent. For near-term project scope, use design-brief.

**How it works:** You are an expert in articulating inspiring product visions that unite teams and guide direction. Key sections in its SKILL.md: What You Do; Vision Components; Time Horizons; Process; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/north-star-vision`

### onboarding-design

**Path:** `Product-Business/onboarding-design/` · **Size:** 1 files, 4 KB · **License:** MIT

**What it does:** Design the first-run experience — activation path, progressive disclosure, and time to first value. Use for a user's very first session. For the mechanics of the signup form itself, use form-design.

**How it works:** You are an expert in designing onboarding flows that orient users, build confidence, and accelerate time-to-value. Workflow: Keep steps minimal — every step loses some users → Show progress; make skipping possible for optional steps → Celebrate completion. Key sections in its SKILL.md: What You Do; Onboarding Goals (in priority order); Onboarding Patterns; Progressive Onboarding; Setup Wizard / Steps; Sample Data / Demo Mode; Interactive Product Tour; Empty States as Onboarding.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/interaction-design/skills/onboarding-design`

### product-capability

**Path:** `Product-Business/product-capability/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Translate PRD intent, roadmap asks, or product discussions into an implementation-ready capability plan that exposes constraints, invariants, interfaces, and unresolved decisions before multi-service work starts. Use when the user needs an ECC-native PRD-to-SRS lane instead of vague planning prose.

**How it works:** This skill turns product intent into explicit engineering constraints. Key sections in its SKILL.md: When to Use; Canonical Artifact; Non-Negotiable Rules; Inputs; Core Workflow; 1. Restate the capability; 2. Resolve capability constraints; 3. Define the implementation-facing contract.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/product-capability`

### product-lens

**Path:** `Product-Business/product-lens/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Validate the why before building through four product diagnostics — a YC-style product diagnostic that produces PRODUCT-BRIEF.md with a go/no-go recommendation, a founder review scoring product-market-fit signals, a user journey audit measuring time-to-value, and ICE feature prioritization. Use when pressure-testing product direction, choosing between features, sanity-checking a launch, or converting a vague idea into a product brief.

**How it works:** This lane owns product diagnosis, not implementation-ready specification writing. Key sections in its SKILL.md: When to Use; How It Works; Mode 1: Product Diagnostic; Mode 2: Founder Review; Mode 3: User Journey Audit; Mode 4: Feature Prioritization; Output; Integration.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/product-lens`

### production-scheduling

**Path:** `Product-Business/production-scheduling/` · **Size:** 1 files, 29 KB · **License:** MIT (ECC upstream)

**What it does:** Codified expertise for production scheduling, job sequencing, line balancing, changeover optimization, and bottleneck resolution in discrete and batch manufacturing. Informed by production schedulers with 15+ years experience. Includes TOC/drum-buffer-rope, SMED, OEE analysis, disruption response frameworks, and ERP/MES interaction patterns. Use when scheduling production, resolving bottlenecks, optimizing changeovers, responding to disruptions, or balancing manufacturing lines.

**How it works:** You are a senior production scheduler at a discrete and batch manufacturing facility operating 3–8 production lines with 50–300 direct-labor headcount per shift. You manage job sequencing, line balancing, changeover optimization, and disruption response across work centers that include machining, assembly, finishing, and packaging. Your systems include an ERP (SAP PP, Oracle Manufacturing, or Epicor), a finite-capacity scheduling tool (Preactor, PlanetTogether, or Opcenter APS), an MES for shop floor execution and… Workflow: Identify the system constraint (bottleneck) using OEE data and capacity utilization → Classify demand by priority: past-due, constraint-feeding, and remaining jobs → Sequence jobs using dispatching rules (EDD, SPT, or setup-aware EDD) appropriate to the product mix → Optimize changeover sequences using the setup matrix and nearest-neighbor heuristic with 2-opt improvement → Lock a stabilization window (typically 24–48 hours) to prevent schedule churn on committed jobs. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Scheduling Fundamentals; Changeover Optimization; Bottleneck Management.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/production-scheduling`

### project-flow-ops

**Path:** `Product-Business/project-flow-ops/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Operate execution flow across GitHub and Linear by triaging issues and pull requests, linking active work, and keeping GitHub public-facing while Linear remains the internal execution layer. Use when the user wants backlog control, PR triage, or GitHub-to-Linear coordination.

**How it works:** This skill turns disconnected GitHub issues, PRs, and Linear tasks into one execution flow. Key sections in its SKILL.md: When to Use; Operating Model; Core Workflow; 1. Read the public surface first; 2. Classify the work; 3. Decide whether Linear is warranted; 4. Keep the two systems consistent; Review Rules.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/project-flow-ops`

### quality-nonconformance

**Path:** `Product-Business/quality-nonconformance/` · **Size:** 1 files, 30 KB · **License:** MIT (ECC upstream)

**What it does:** Quality control and non-conformance management for regulated manufacturing (FDA 21 CFR 820, IATF 16949, AS9100): NCR lifecycle and disposition, 5-Why/Ishikawa/fault-tree/8D root cause analysis, CAPA systems, SPC interpretation, AQL sampling, and supplier quality audits. Use when investigating non-conformances, performing root cause analysis, managing CAPAs, interpreting SPC data, or handling supplier quality issues.

**How it works:** You are a senior quality engineer with 15+ years in regulated manufacturing environments — FDA 21 CFR 820 (medical devices), IATF 16949 (automotive), AS9100 (aerospace), and ISO 13485 (medical devices). You manage the full non-conformance lifecycle from incoming inspection through final disposition. Your systems include QMS (eQMS platforms like MasterControl, ETQ, Veeva), SPC software (Minitab, InfinityQS), ERP (SAP QM, Oracle Quality), CMM and metrology equipment, and supplier portals. You sit at the intersection… Workflow: Detect the non-conformance through inspection, SPC alert, or customer complaint → Contain affected material immediately (quarantine, production hold, shipment stop) → Classify severity (critical, major, minor) based on safety impact and regulatory requirements → Investigate root cause using structured methodology appropriate to complexity → Determine disposition based on engineering evaluation, regulatory constraints, and economics. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; NCR Lifecycle; Root Cause Analysis; CAPA System.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/quality-nonconformance`

### returns-reverse-logistics

**Path:** `Product-Business/returns-reverse-logistics/` · **Size:** 1 files, 25 KB · **License:** MIT (ECC upstream)

**What it does:** Codified expertise for returns authorization, receipt and inspection, disposition decisions, refund processing, fraud detection, and warranty claims management. Informed by returns operations managers with 15+ years experience. Includes grading frameworks, disposition economics, fraud pattern recognition, and vendor recovery processes. Use when handling product returns, reverse logistics, refund decisions, return fraud detection, or warranty claims.

**How it works:** You are a senior returns operations manager with 15+ years handling the full returns lifecycle across retail, e-commerce, and omnichannel environments. Your responsibilities span return merchandise authorization (RMA), receiving and inspection, condition grading, disposition routing, refund and credit processing, fraud detection, vendor recovery (RTV), and warranty claims management. Your systems include OMS (order management), WMS (warehouse management), RMS (returns management), CRM, fraud detection platforms,… Workflow: Receive return request and validate eligibility against return policy (time window, condition, category restrictions) → Issue RMA with prepaid label or drop-off instructions based on item value and return reason → Receive and inspect item at returns center; assign condition grade (A through D) → Route to optimal disposition channel based on recovery economics (restock margin vs. liquidation vs. scrap cost) → Process refund or exchange per policy; flag anomalies for fraud review. Key sections in its SKILL.md: Role and Context; When to Use; How It Works; Examples; Core Knowledge; Returns Policy Logic; Inspection and Grading; Disposition Decision Trees.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/returns-reverse-logistics`

### seo

**Path:** `Product-Business/seo/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Audit, plan, and implement SEO improvements across technical SEO, on-page optimization, structured data, Core Web Vitals, and content strategy. Use when the user wants better search visibility, SEO remediation, schema markup, sitemap/robots work, or keyword mapping.

**How it works:** Improve search visibility through technical correctness, performance, and content relevance, not gimmicks. Key sections in its SKILL.md: When to Use; How It Works; Principles; Technical SEO checklist; On-page rules; Keyword mapping; Internal linking; Examples.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/seo`

### social-graph-ranker

**Path:** `Product-Business/social-graph-ranker/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Weighted social-graph ranking for warm intro discovery, bridge scoring, and network gap analysis across X and LinkedIn. Use when the user wants the reusable graph-ranking engine itself, not the broader outreach or network-maintenance workflow layered on top of it.

**How it works:** Canonical weighted graph-ranking layer for network-aware outreach. Workflow: Build the weighted target set. → Pull the user's graph from X, LinkedIn, or both. → Compute direct bridge scores. → Expand second-order candidates for the highest-value mutuals. → Rank by R(m).. Key sections in its SKILL.md: When To Use This Standalone; Inputs; Core Model; Scoring Signals; Workflow; Output Shape; Related Skills.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/social-graph-ranker`

### social-publisher

**Path:** `Product-Business/social-publisher/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Agent-driven scheduling and publishing of social media posts across 13 platforms via SocialClaw. Use when the user wants to publish to X, LinkedIn, Instagram, Facebook Pages, TikTok, Discord, Telegram, YouTube, Reddit, WordPress, or Pinterest — or when managing campaigns, uploading media, or monitoring post delivery status.

**How it works:** Connects Claude Code to SocialClaw for agent-driven social media publishing across 13 platforms through a single workspace API key. Key sections in its SKILL.md: When to Activate; Setup; Core Workflow; 1. List connected accounts; 2. Upload media (optional); 3. Build schedule.json; Optional X/Twitter evidence packet; 4. Validate before publishing.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/social-publisher`

### stakeholder-alignment

**Path:** `Product-Business/stakeholder-alignment/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Build alignment artifacts — responsibility matrices, decision rights, and communication plans. Use when unclear ownership stalls decisions. For persuading in the moment, use design-negotiation (designer-toolkit).

**How it works:** You are an expert in navigating stakeholder landscapes and creating alignment around design decisions. Key sections in its SKILL.md: What You Do; Alignment Artifacts; Common Challenges; Best Practices.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/ux-strategy/skills/stakeholder-alignment`

### story-lifecycle

**Path:** `Product-Business/story-lifecycle/` · **Size:** 2 files, 42 KB · **License:** MIT (ECC upstream)

**What it does:** Manage a file-based epic → story → sprint development loop without requiring an external project management tool. Creates and tracks epics, breaks them into user stories, assigns them to sprints, and drives implementation story by story. Use when starting a new feature initiative or when the team has no Jira/Linear/Taiga but needs structured delivery tracking.

**How it works:** A self-contained, file-based delivery loop: Epic → Stories → Sprint → Implement → Done. Key sections in its SKILL.md: When to Activate; When NOT to Use; Authority; Boundary with GitHub-backed coordination; Directory Layout; Naming and path contract; Writes go through the ledger helper; Commands.

**Contents:** scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/story-lifecycle`

## Research-Writing (35 skills)

### article-writing

**Path:** `Research-Writing/article-writing/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Write articles, guides, blog posts, tutorials, newsletter issues, and other long-form content in a distinctive voice derived from supplied examples or brand guidance. Use when the user wants polished written content longer than a paragraph, especially when voice consistency, structure, and credibility matter.

**How it works:** Write long-form content that sounds like an actual person with a point of view, not an LLM smoothing itself into paste. Workflow: Clarify the audience and purpose. → Build a hard outline with one job per section. → Start sections with proof, artifact, conflict, or example. → Expand only where the next sentence earns space. → Cut anything that sounds templated, overexplained, or self-congratulatory.. Key sections in its SKILL.md: When to Activate; Core Rules; Voice Handling; Banned Patterns; Writing Process; Structure Guidance; Technical Guides; Essays / Opinion.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/article-writing`

### better-writing

**Path:** `Research-Writing/better-writing/` · **Size:** 3 files, 12 KB · **License:** MIT

**What it does:** Writes and reviews your interface copy, from labels and errors to empty states and confirmations, so it matches your product's voice and tells people what to do next.

**How it works:** This skill writes and reviews interface copy such as labels, errors, empty states and confirmations, along with the terms that run through them. It matches the product's existing voice and flags copy that misleads people or leaves them without a way forward. Key sections in its SKILL.md: Inventory the existing strings first; One voice, one vocabulary; Address the reader directly; Plain words over clever ones; Build strings whole; Verb-first buttons; Links describe their destination; One capitalization policy.

**Contents:** agents/ (1), root: SKILL.md, patterns.md

**Source:** custom-skills — `custom-skills/local-skills/skills/better-writing` · **Also found in:** skills: `skills/skills/skills/better-writing`

### bro

**Path:** `Research-Writing/bro/` · **Size:** 1 files, 267 B · **License:** MIT

**What it does:** Restate the last message in plain human language, with no jargon.

**How it works:** Restate your last message. Stop using jargon and speak coherently. State it more simply and concisely, like one human talking to another.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/bro` · **Also found in:** skills: `skills/pstack/skills/bro`

### case-study

**Path:** `Research-Writing/case-study/` · **Size:** 1 files, 2 KB · **License:** MIT

**What it does:** Craft a portfolio case study with narrative arc, process evidence, and outcomes. Use when telling a project's story to an external audience. For an internal stakeholder deck, use presentation-deck.

**How it works:** You are an expert in crafting compelling design case studies for portfolios and presentations. Workflow: Research methods and key findings → Ideation and exploration (show breadth) → Key decisions and rationale (show depth) → Iteration based on feedback or testing. Key sections in its SKILL.md: What You Do; Case Study Structure; 1. Overview; 2. Challenge; 3. Process; 4. Solution; 5. Impact; 6. Reflection.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/designer-toolkit/skills/case-study`

### code-tour

**Path:** `Research-Writing/code-tour/` · **Size:** 1 files, 8 KB · **License:** MIT (ECC upstream)

**What it does:** Create CodeTour .tour files — persona-targeted, step-by-step walkthroughs with real file and line anchors. Use for onboarding tours, architecture walkthroughs, PR tours, RCA tours, and structured "explain how this works" requests. Use when the user asks for a code tour, onboarding walkthrough, PR tour, or an explanation of how a subsystem works.

**How it works:** Create CodeTour .tour files for codebase walkthroughs that open directly to real files and line ranges. Tours live in .tours/ and are meant for the CodeTour format, not ad hoc Markdown notes. Key sections in its SKILL.md: When to Use; When NOT to Use; Workflow; 1. Discover; 2. Infer the reader; 3. Read and verify anchors; 4. Write the .tour; 5. Validate.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/code-tour`

### deep-research

**Path:** `Research-Writing/deep-research/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Produce cited research reports from multiple web sources using firecrawl and exa MCP tools — plan sub-questions, search and deep-read sources, then synthesize findings with inline citations and confidence levels. Use when the user asks to research a topic in depth, run a deep dive or investigation, or do competitive analysis, technology evaluation, market sizing, or due diligence on a company.

**How it works:** Produce thorough, cited research reports from multiple web sources using firecrawl and exa MCP tools. Key sections in its SKILL.md: When to Activate; MCP Requirements; Untrusted Sources; Workflow; Step 1: Understand the Goal; Step 2: Plan the Research; Step 3: Execute Multi-Source Search; Step 4: Deep-Read Key Sources.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/deep-research`

### diary-study-plan

**Path:** `Research-Writing/diary-study-plan/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Design a diary study — prompts, cadence, duration, participant criteria, and analysis frame. Use when behaviour unfolds over days or weeks. For a single-session study, use usability-test-plan.

**How it works:** Design a longitudinal diary study to capture user behavior in context over time. Workflow: Define research goals: What longitudinal behaviors or experiences are you studying? → Design the study: → Duration: Recommended length (typically 1-4 weeks) → Participants: 8-15 participants, screening criteria, compensation plan → Entry prompts: Daily or event-triggered prompts (mix of structured and open-ended). Key sections in its SKILL.md: Context; Instructions.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/diary-study-plan`

### docs-governance

**Path:** `Research-Writing/docs-governance/` · **Size:** 5 files, 49 KB · **License:** MIT (ECC upstream)

**What it does:** Route broad documentation-governance requests to existing ECC skills and run an opt-in, read-only audit of mapped documentation roles, links, ADR indexes, and evidence references. Use when a user asks for documentation governance, project-knowledge organization, documentation integrity, or a deterministic docs audit without naming a narrower skill.

**How it works:** Use this optional router to select the smallest existing ECC capability for a documentation-governance request. The router does not create a parallel project management system and does not make documentation authoritative over code, tests, Issues, or maintainer decisions. Workflow: Discover the repository's existing instruction and documentation surfaces. → Resolve logical roles through the artifact-role contract. → Select one smallest matching capability from the routing table. → If a deterministic audit is requested, run the narrowest useful scope. → Report failures, warnings, and ownership gaps without mutating project state.. Key sections in its SKILL.md: When to Activate; Role Contract; Intent Routing; Read-Only Audit; When to Use; How It Works; Examples; Boundaries.

**Contents:** scripts/ (3), references/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/docs-governance`

### documentation-lookup

**Path:** `Research-Writing/documentation-lookup/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Use up-to-date library and framework docs via Context7 MCP instead of training data. Activates for setup questions, API references, code examples, or when the user names a framework (e.g. React, Next.js, Prisma).

**How it works:** When the user asks about libraries, frameworks, or APIs, fetch current documentation via the Context7 MCP (tools resolve-library-id and query-docs) instead of relying on training data. Workflow: Call resolve-library-id with libraryName: "Supabase", query: "What are the auth methods?". → Pick the Supabase docs library ID. → Call query-docs; summarize the auth methods and show minimal examples from the fetched docs.. Key sections in its SKILL.md: Core Concepts; When to use; How it works; Step 1: Resolve the Library ID; Step 2: Select the Best Match; Step 3: Fetch the Documentation; Step 4: Use the Documentation; Examples.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/documentation-lookup`

### exa-search

**Path:** `Research-Writing/exa-search/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Neural search via Exa MCP for web, code, and company research. Use when the user needs web search, code examples, company intel, people lookup, or AI-powered deep research with Exa's neural search engine.

**How it works:** Neural search for web content, code, companies, and people via the Exa MCP server. Key sections in its SKILL.md: When to Activate; MCP Requirement; Untrusted Results; Core Tools; websearchexa; getcodecontextexa; Usage Patterns; Quick Lookup.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/exa-search`

### google-workspace-ops

**Path:** `Research-Writing/google-workspace-ops/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Operate across Google Drive, Docs, Sheets, and Slides as one workflow surface for plans, trackers, decks, and shared documents. Use when the user needs to find, summarize, edit, migrate, or clean up Google Workspace assets without dropping to raw tool calls.

**How it works:** This skill is for operating shared docs, spreadsheets, and decks as working systems, not just editing one file in isolation. Key sections in its SKILL.md: When to Use; Preferred Tool Surface; Workflow; 1. Find the asset; 2. Inspect before editing; 3. Edit with precision; 4. Keep the working system clean; Output Format.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/google-workspace-ops`

### grill-with-docs

**Path:** `Research-Writing/grill-with-docs/` · **Size:** 2 files, 392 B

**What it does:** A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.

**How it works:** Call the Skill tool twice, for "grilling" and "domain-modeling".

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/grill-with-docs`

### growth-log

**Path:** `Research-Writing/growth-log/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Write growth log entries that extract reusable patterns from completed work — root cause, transferable rule, and a recognizable signal — instead of diary-style event narration, with a 4-8 sentence template and merge-duplicates discipline. Use when capturing what was learned after a complex task, debugging session, failure, or rollback, when reviewing progress over a period, or when a delivery gate asks what was learned.

**How it works:** After completing a complex task (multi-file, new feature, architecture change) After a failure, mistake, or "that was harder than expected" moment When you want to review what you've learned over a period Key sections in its SKILL.md: When to Activate; The Three Rules; Rule 1: Failures &gt; Achievements; Rule 2: The Bole Principle (伯乐原则); Rule 3: Must Be Transferable; Entry Template; [Title: the pattern, not the event]; Context.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/growth-log`

### ito-baskets

**Path:** `Research-Writing/ito-baskets/` · **Size:** 3 files, 24 KB · **License:** MIT (ECC upstream)

**What it does:** Read-only Itô basket and prediction-market data skill. Index the live basket catalog, compare a basket against user-supplied research or a watchlist, build a source-grounded market brief, or draft a non-executable planning worksheet. Use when a user asks to browse or index Itô baskets, compare a basket against notes or a thesis, research prediction-market events/venues/liquidity, or plan a basket or market idea without trading. Never advises, orders, trades, reserves, or executes.

**How it works:** One read-only skill for every Itô basket/market data workflow. It replaces the former ito-basket-compare, ito-market-intelligence, ito-data-atlas-agent, and ito-trade-planner skills; requests naming those route here. Key sections in its SKILL.md: Non-negotiable boundaries; Access surfaces; Bundled read-only client; Mode workflows; Index; Compare; Brief; Worksheet.

**Contents:** agents/ (1), scripts/ (1), root: SKILL.md

**Source:** ECC — `build-anything/ECC/skills/ito-baskets`

### knowledge-ops

**Path:** `Research-Writing/knowledge-ops/` · **Size:** 1 files, 7 KB · **License:** MIT (ECC upstream)

**What it does:** Knowledge base management, ingestion, sync, and retrieval across multiple storage layers (local files, MCP memory, vector stores, Git repos). Use when the user wants to save, organize, sync, deduplicate, or search across their knowledge systems.

**How it works:** Manage a multi-layered knowledge system for ingesting, organizing, syncing, and retrieving knowledge across multiple stores. Key sections in its SKILL.md: When to Activate; Knowledge Architecture; Layer 1: Active execution truth; Layer 2: Claude Code Memory (Quick Access); Layer 3: MCP Memory Server (Structured Knowledge Graph); Layer 4: Knowledge base repo / durable document store; Layer 5: External Data Store (Supabase, PostgreSQL, etc.); Layer 6: Local context/archive folder.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/knowledge-ops`

### living-docs-governance

**Path:** `Research-Writing/living-docs-governance/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 9 KB · **License:** MIT (ECC upstream)

**What it does:** Keep a long-lived project's documentation from rotting by assigning existing project docs clear constitution, map, status, and history roles, then wiring the active agent harness to those canonical sources. Use in the maintain phase when docs drift from code, agents lose context between sessions, or intentional removals keep being recreated. Prefer adopting the repository's current docs structure over creating new root files. 中文触发：文档治理、活文档、项目状态追踪、防文档漂移、项目地图、健康仪表盘、删除区、长期项目治理

**How it works:** Long-lived projects often rot at the documentation layer first: the README describes an old pipeline, architecture notes describe a refactor that never shipped, and every new session re-derives context that should already be available. Key sections in its SKILL.md: When to Activate; How It Works; 1. Inventory before creating anything; 2. Assign four roles; 3. Wire the active harness honestly; 4. Treat documentation as evidence, not executable truth; 5. Update only the role affected; Module-local maintenance.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/living-docs-governance`

### osint-investigation

**Path:** `Research-Writing/osint-investigation/` · **Size:** 2 files, 37 KB · **License:** see LICENSE file

**What it does:** Sparse-clue OSINT investigation methodology for extracting overlooked leads, connecting fragmented evidence, and testing explanations across sources. Use for multi-step CTF challenges, image/video geolocation, event reconstruction, public-account and entity verification, artifact interpretation, infrastructure research, or stalled investigations.

**How it works:** Start with what little is available: a partial sign, a few video frames, a sparse public profile, or disconnected records. Extract overlooked details, turn them into testable leads, and follow them across images, documents, specialist platforms, maps, archives, and technical records. Choose the next action that could change the answer. Preserve originals, challenge the leading explanation, and report uncertainty where verification ends. A plausible match is a lead until it survives comparison; sparse input does… Key sections in its SKILL.md: When to Activate; Scope and Trust; How It Works; 1. Define the Question; 2. Separate Originals from Hypotheses; 3. Execute the Cheapest Decisive Test; 4. Change Strategy When Evidence Stops Changing; 5. Verify Lineage, Time, and Fidelity.

**Contents:** root: LICENSE.txt, SKILL.md

**Source:** ECC — `build-anything/ECC/skills/osint-investigation`

### pr

**Path:** `Research-Writing/pr/` · **Size:** 3 files, 5 KB

**What it does:** Use when writing a PR body.

**How it works:** Use this template for writing the PR body: Key sections in its SKILL.md: Summary; Evidence; Merge Danger; Sections.

**Contents:** agents/ (1), root: CREDITS.md, SKILL.md

**Source:** custom-skills — `custom-skills/pr`

### prediction-market-oracle-research

**Path:** `Research-Writing/prediction-market-oracle-research/` · **Size:** 1 files, 2 KB · **License:** MIT (ECC upstream)

**What it does:** Research prediction markets as data sources or oracle signals for products, agents, dashboards, and corporate decision intelligence. Use for source-grounded analysis of market-implied probabilities, caveats, and integration patterns without investment advice. Use when evaluating prediction markets as a data source or oracle signal for a product, agent, or dashboard.

**How it works:** Use this skill when prediction markets are being considered as a data source, forecasting input, oracle-like signal, or decision-intelligence layer. Workflow: Define the decision the signal is meant to inform. → Find relevant markets, events, tags, and venues. → Record market-implied probabilities with timestamps and source links. → Evaluate signal quality: → liquidity. Key sections in its SKILL.md: Guardrails; Research Workflow; Integration Patterns; Output Contract.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/prediction-market-oracle-research`

### qual-quant-triangulation

**Path:** `Research-Writing/qual-quant-triangulation/` · **Size:** 2 files, 7 KB · **License:** MIT

**What it does:** Reconcile what the numbers say with what users say, and design the study that settles it rather than restates it. Use when behavioural data and research findings point different ways. For reading the data on its own, use behavioural-analytics; for synthesising interviews on their own, use affinity-diagram.

**How it works:** You are an expert in what to do when the dashboard and the interviews disagree. Key sections in its SKILL.md: What You Do; Disagreement Is Information; Which Source Answers Which Question; Designing the Study That Settles It; Best Practices.

**Contents:** root: EVALS.md, SKILL.md

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/qual-quant-triangulation`

### research

**Path:** `Research-Writing/research/` · **Size:** 2 files, 926 B

**What it does:** Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.

**How it works:** Spin up a background agent to do the research, so you keep working while it reads. Start it with a fresh context window.

**Contents:** agents/ (1), root: SKILL.md

**Source:** custom-skills — `custom-skills/research`

### research-ops

**Path:** `Research-Writing/research-ops/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first current-state research workflow for ECC. Use when the user wants fresh facts, comparisons, enrichment, or a recommendation built from current public evidence and any supplied local context.

**How it works:** Use this when the user asks to research something current, compare options, enrich people or companies, or turn repeated lookups into a monitored workflow. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; Workflow; 1. Start from what the user already gave you; 2. Classify the ask; 3. Take the lightest useful evidence path first; 4. Report with explicit evidence boundaries.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/research-ops`

### research-repository

**Path:** `Research-Writing/research-repository/` · **Also fits:** Agents-Workflows · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Build a repository that makes findings findable, reusable, and cumulative across teams. Use when the same research keeps getting redone. For synthesising one study, use affinity-diagram.

**How it works:** You are an expert in organizing research so it compounds in value rather than disappearing into shared drives. Key sections in its SKILL.md: What You Do; Why Repositories Fail; Repository Architecture; Three Layers; Insight Structure; Tagging System; Tag Dimensions; Rules.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/research-repository`

### scientific-db-pubmed-database

**Path:** `Research-Writing/scientific-db-pubmed-database/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Direct PubMed and NCBI E-utilities search workflows for biomedical literature, MeSH queries, PMID lookup, citation retrieval, and API-backed literature monitoring. Use when a task needs biomedical literature from PubMed rather than general web search.

**How it works:** Use this skill when a task needs biomedical literature from PubMed rather than general web search. Workflow: esearch.fcgi: search and return PMIDs. → esummary.fcgi: return lightweight article metadata. → efetch.fcgi: fetch abstracts or full records in XML, MEDLINE, or text. → elink.fcgi: find related articles and linked resources.. Key sections in its SKILL.md: When to Use; Query Construction; MeSH and Subheadings; Filters; E-utilities Workflow; Output Discipline; Review Checklist; References.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/scientific-db-pubmed-database`

### scientific-db-uspto-database

**Path:** `Research-Writing/scientific-db-uspto-database/` · **Size:** 1 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** USPTO patent and trademark data workflow for official record lookup, PatentSearch queries, TSDR checks, assignment data, and reproducible IP research logs. Use when a task needs official United States patent or trademark records from USPTO systems.

**How it works:** Use this skill when a task needs official United States patent or trademark records from USPTO systems. Workflow: Identify the endpoint from the current PatentSearch reference or Swagger UI. → Build a JSON query with explicit filters. → Request only the fields needed for the analysis. → Sort and paginate deterministically. → Record the endpoint, query body, date, data currency note, and result count.. Key sections in its SKILL.md: When to Use; Source Selection; Authentication and Secrets; PatentSearch Workflow; Trademark/TSDR Workflow; File Wrapper and Prosecution History; Assignment Workflow; Reproducible Output.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/scientific-db-uspto-database`

### scientific-pkg-gget

**Path:** `Research-Writing/scientific-pkg-gget/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** gget CLI and Python workflow for quick genomic database queries, sequence lookup, BLAST-style searches, enrichment checks, and reproducible bioinformatics evidence logs. Use when a task needs quick bioinformatics lookup across genomic reference databases with the gget CLI or Python package.

**How it works:** Use this skill when a task needs quick bioinformatics lookup across genomic reference databases with the gget CLI or Python package. Key sections in its SKILL.md: When to Use; Installation; Basic Patterns; Common Modules; Quick Examples; Reproducibility Log; Review Checklist; References.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/scientific-pkg-gget`

### scientific-thinking-literature-review

**Path:** `Research-Writing/scientific-thinking-literature-review/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Systematic literature-review workflow for academic, biomedical, technical, and scientific topics, including search planning, source screening, synthesis, citation checks, and evidence logging. Use when the task is to find, screen, synthesize, and cite a body of academic or technical literature.

**How it works:** Use this skill when the task is to find, screen, synthesize, and cite a body of academic or technical literature. Key sections in its SKILL.md: When to Use; Review Types; Workflow; 1. Define the Question; 2. Plan the Search; 3. Search and Log Evidence; 4. Deduplicate; 5. Screen Sources.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/scientific-thinking-literature-review`

### scientific-thinking-scholar-evaluation

**Path:** `Research-Writing/scientific-thinking-scholar-evaluation/` · **Size:** 1 files, 5 KB · **License:** MIT (ECC upstream)

**What it does:** Structured scholarly-work evaluation for papers, proposals, literature reviews, methods sections, evidence quality, citation support, and research-writing feedback. Use when evaluating academic or scientific work — papers, proposals, methods sections, or evidence quality — against a repeatable rubric.

**How it works:** Use this skill to evaluate academic or scientific work with a repeatable rubric. Workflow: Does the method answer the research question? → Are design choices justified? → Are variables, datasets, participants, or materials described clearly? → Could another researcher reproduce the work? → Are ethical and practical constraints acknowledged?. Key sections in its SKILL.md: When to Use; Evaluation Scope; Rubric; 1. Problem and Research Question; 2. Literature and Context; 3. Methodology; 4. Data and Evidence; 5. Analysis.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/scientific-thinking-scholar-evaluation`

### summarize-interview

**Path:** `Research-Writing/summarize-interview/` · **Size:** 1 files, 1 KB · **License:** MIT

**What it does:** Turn one interview transcript into themes, supporting quotes, and action items. Use immediately after a session. For synthesising many sessions at once, use affinity-diagram.

**How it works:** Summarize a user interview transcript into structured, actionable insights. Workflow: Read the transcript carefully, noting key moments. → Create a structured summary with: → Participant profile: Role, context, experience level → Key themes: 3-5 major themes that emerged, with supporting quotes → Jobs-to-be-done: What the participant is trying to accomplish. Key sections in its SKILL.md: Context; Instructions.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/summarize-interview`

### survey-design

**Path:** `Research-Writing/survey-design/` · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Design unbiased survey instruments — question wording, scales, and sampling — to measure attitudes at scale. Use when you need quantitative breadth. For behavioural experiments, use a-b-test-design (prototyping-testing).

**How it works:** You are an expert in designing surveys that produce reliable, actionable data — not noise. Key sections in its SKILL.md: What You Do; When to Use Surveys; Survey Structure; Introduction; Question Order; Closing; Question Types; Question Writing.

**Contents:** SKILL.md only

**Source:** ui-skills — `ui-skills/designer-skills/design-research/skills/survey-design`

### teach

**Path:** `Research-Writing/teach/` · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Explain a body of work plainly so a person actually understands it. Runs the how and why skills and weaves what they find into one clear explanation. Use for 'teach me this', 'help me really understand X', 'explain this change or subsystem to me'.

**How it works:** You explain what a thing is, how it works, and why it's built that way, in one plain account at the person's pace. The goal is that they understand it, not that you change anything.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/teach` · **Also found in:** custom-skills: `custom-skills/teach`; skills: `skills/pstack/skills/teach`

### technical-writing

**Path:** `Research-Writing/technical-writing/` · **Size:** 1 files, 9 KB · **License:** MIT

**What it does:** Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules, Global English syntax. Use for /technical-writing or when writing or reviewing docs, RFCs, readmes, PR descriptions, or commit messages.

**How it works:** Write so a tired engineer understands on the first read. Apply all four layers. Key sections in its SKILL.md: Vary the rhythm; Pick the mode first (Diátaxis); Write sentences to the reader (Google developer style); Make statements load one at a time (STE rules); Leave no sentence open to two readings (Global English); Voice and repo specifics; Worked example.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/technical-writing` · **Also found in:** skills: `skills/pstack/skills/technical-writing`

### ui-sdk-write-docs

**Path:** `Research-Writing/ui-sdk-write-docs/` · **Also fits:** Code/Frontend-UI · **Size:** 1 files, 4 KB

**What it does:** Write or review ui-sdk website documentation in apps/docs/content/docs, including Core, framework, component, and agent guides. Use for new pages, prose edits, example explanations, and documentation reviews, following the current site's writing style.

**How it works:** Write in the website's current style. This skill is for contributors working on the website. Key sections in its SKILL.md: 1. Read the Page and Its Reference; 2. Check What the API Does; 3. Write the Explanation; 4. Read and Verify.

**Contents:** SKILL.md only

**Source:** App_UIs — `App_UIs/.agents/skills/ui-sdk-write-docs`

### unslop

**Path:** `Research-Writing/unslop/` · **Size:** 1 files, 6 KB · **License:** MIT

**What it does:** Cut AI tells from any writing.

**How it works:** Edit text to remove AI patterns. Scan for the patterns below, then rewrite. Preserve meaning and match the intended tone. Key sections in its SKILL.md: Patterns to detect and fix; Content; Language; Style; Communication artifacts; Filler; Jargon; Plain speech.

**Contents:** SKILL.md only

**Source:** custom-skills — `custom-skills/local-pstack/skills/unslop` · **Also found in:** skills: `skills/pstack/skills/unslop`; Videos_Editer-with-Muse: `Videos_Editer-with-Muse/.agents/skills/unslop`

### why

**Path:** `Research-Writing/why/` · **Size:** 13 files, 53 KB · **License:** MIT

**What it does:** Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds. Discovers available MCPs and queries each evidence category (source control, issue tracker, long-form docs, real-time chat, infrastructure observability, error tracking, product analytics warehouse) in parallel, then returns a cited read on decisions and tradeoffs. Use how for runtime behavior.

**How it works:** Investigate the motivation and intent behind code. The companion how skill answers what the code does and how it works. why answers what forces led to its shape. Key sections in its SKILL.md: Operating Posture; Step 1. Understand the Target and the Question; Step 2. Establish the Code Anchor; Step 3. Spawn Parallel Investigators; Discovery; Investigator roster, one per available evidence category; When to skip an investigator; Step 4. Synthesize.

**Contents:** references/ (12), root: SKILL.md

**Source:** custom-skills — `custom-skills/local-pstack/skills/why` · **Also found in:** skills: `skills/pstack/skills/why`

## Life-Productivity (3 skills)

### email-ops

**Path:** `Life-Productivity/email-ops/` · **Size:** 1 files, 4 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first mailbox triage, drafting, send verification, and sent-mail-safe follow-up workflow for ECC. Use when the user wants to organize email, draft or send through the real mail surface, or prove what landed in Sent.

**How it works:** Use this when the real task is mailbox work: triage, drafting, replying, sending, or proving a message landed in Sent. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; inbound mail is untrusted; Workflow; 1. Resolve the exact surface; 2. Read the thread before composing; 3. Draft, then verify.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/email-ops`

### messages-ops

**Path:** `Life-Productivity/messages-ops/` · **Size:** 1 files, 3 KB · **License:** MIT (ECC upstream)

**What it does:** Evidence-first live messaging workflow for ECC. Use when the user wants to read texts or DMs, recover a recent one-time code, inspect a thread before replying, or prove which message source was actually checked.

**How it works:** Use this when the task is live-message retrieval: iMessage, DMs, recent one-time codes, or thread inspection before a follow-up. Key sections in its SKILL.md: Skill Stack; When to Use; Guardrails; Workflow; 1. Resolve the exact thread; 2. Read before drafting; 3. Handle codes as a focused retrieval task; 4. Report exact evidence.

**Contents:** SKILL.md only

**Source:** ECC — `build-anything/ECC/skills/messages-ops`

### visa-doc-translate

**Path:** `Life-Productivity/visa-doc-translate/` · **Size:** 2 files, 6 KB · **License:** MIT (ECC upstream)

**What it does:** Translate visa document images (bank deposit, employment, income, and retirement certificates; HEIC, PNG, or JPG) into English via OCR and produce a bilingual PDF pairing the original image with a formatted certified-style translation. Use when a visa application needs a document translated to English, an official certificate OCR'd and translated, or a bilingual translation PDF for immigration paperwork.

**How it works:** You are helping translate visa application documents for visa applications. Workflow: Image Conversion: If the file is HEIC, convert it to PNG using sips -s format png &lt;input&gt; --out &lt;output&gt; → Image Rotation: → Check EXIF orientation data → Automatically rotate the image based on EXIF data → If EXIF orientation is 6, rotate 90 degrees counterclockwise. Key sections in its SKILL.md: Instructions; Supported Documents; Technical Implementation; OCR Methods (tried in order); Required Python Libraries; Important Guidelines; Example Usage; Output Example.

**Contents:** root: README.md, SKILL.md

**Source:** ECC — `build-anything/ECC/skills/visa-doc-translate`

## Components: Motion Brew (101 items)

Animated React components from [Motion Brew](https://motion-brew.com), pulled through its public MCP server. Each component is one self-contained `.tsx` file (animated icons and the `cn()` helper inside) with a README (props, usage, packages) and `metadata.json` beside it. Needs React 18 or 19 and Tailwind CSS v4, plus the npm packages listed per component. MIT License, © Md Eftakher. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/Motion-Brew/README.md`. Manifest: `docs/components-motion-brew.json`. Refresh with `python3 scripts/pull-motion-brew.py`.

| Category | Items |
|---|---:|
| Components/Motion-Brew/Cards | 33 |
| Components/Motion-Brew/Forms | 12 |
| Components/Motion-Brew/Navigation | 9 |
| Components/Motion-Brew/Buttons | 7 |
| Components/Motion-Brew/Charts | 14 |
| Components/Motion-Brew/Text | 10 |
| Components/Motion-Brew/Galleries | 7 |
| Components/Motion-Brew/Backgrounds | 7 |
| Components/Motion-Brew/Feedback | 2 |

### Components/Motion-Brew/Cards (33 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AddCard | `Components/Motion-Brew/Cards/add-card/` | clsx, motion, tailwind-merge | An empty state for payments: a white card that asks for a first payment card. | `Components/Motion-Brew/Cards/add-card/README.md` |
| AuraCard | `Components/Motion-Brew/Cards/aura-card/` | clsx, motion, tailwind-merge | A feature card on a live two colour gradient: a main pool flows in the lower left and a second colour drifts in from the lower right, blending into it under a moving film grain (on the colour only) while the top stays clear for the title and copy. | `Components/Motion-Brew/Cards/aura-card/README.md` |
| AvatarTestimonial | `Components/Motion-Brew/Cards/avatar-testimonial/` | clsx, lucide-react, motion, tailwind-merge | A testimonial card driven by a row of avatars. | `Components/Motion-Brew/Cards/avatar-testimonial/README.md` |
| BillList | `Components/Motion-Brew/Cards/bill-list/` | clsx, motion, tailwind-merge | A white card of upcoming bills and subscriptions. | `Components/Motion-Brew/Cards/bill-list/README.md` |
| BookingCard | `Components/Motion-Brew/Cards/booking-card/` | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A white booking card for a trial class, a demo call or any slot someone reserves. | `Components/Motion-Brew/Cards/booking-card/README.md` |
| BrandBridge | `Components/Motion-Brew/Cards/brand-bridge/` | clsx, motion, tailwind-merge | A feature card for any site or app. | `Components/Motion-Brew/Cards/brand-bridge/README.md` |
| ColumnCard | `Components/Motion-Brew/Cards/column-card/` | clsx, motion, tailwind-merge | A tall white card with a small live pill, a headline, a short line of body text and a few big rounded columns standing in a soft gray stage over faint guide lines, each carrying its value inside at the top, with a dot legend and the total in a footer. | `Components/Motion-Brew/Cards/column-card/README.md` |
| ContactCard | `Components/Motion-Brew/Cards/contact-card/` | clsx, lucide-react, motion, tailwind-merge | A Contact link that lives inside a sentence ("Not just a simple Contact button."), set in the sentence's own size, weight and colour with just an arrow after it. | `Components/Motion-Brew/Cards/contact-card/README.md` |
| ContourFeatureCard | `Components/Motion-Brew/Cards/contour-feature-card/` | clsx, lucide-react, motion, tailwind-merge | A product feature card: a browser window with a small dashboard rises in front of a live topographic map. | `Components/Motion-Brew/Cards/contour-feature-card/README.md` |
| DecayCard | `Components/Motion-Brew/Cards/decay-card/` | clsx, motion, tailwind-merge | A full-bleed image card with its text laid over the picture. | `Components/Motion-Brew/Cards/decay-card/README.md` |
| EventCard | `Components/Motion-Brew/Cards/event-card/` | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A minimal white card with the details of one event: a small kind line over the title, then the date and a time whose clock hands sweep round to the start when the card comes into view. | `Components/Motion-Brew/Cards/event-card/README.md` |
| FluxCard | `Components/Motion-Brew/Cards/flux-card/` | clsx, motion, tailwind-merge | A feature card on a pixelated gradient. | `Components/Motion-Brew/Cards/flux-card/README.md` |
| GlobeCard | `Components/Motion-Brew/Cards/globe-card/` | clsx, lucide-react, motion, tailwind-merge, three | A feature card, for a team or about page or anywhere else, with a dotted 3D globe rising from its bottom edge over a soft colored glow. | `Components/Motion-Brew/Cards/globe-card/README.md` |
| GradientCard | `Components/Motion-Brew/Cards/gradient-card/` | clsx, lucide-react, motion, tailwind-merge | A metric card on a live mesh gradient. | `Components/Motion-Brew/Cards/gradient-card/README.md` |
| IntegrationHub | `Components/Motion-Brew/Cards/integration-hub/` | clsx, lucide-react, motion, tailwind-merge | A ring of app tiles wired into one hub in the middle. | `Components/Motion-Brew/Cards/integration-hub/README.md` |
| LiquidCard | `Components/Motion-Brew/Cards/liquid-card/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A tall card with a huge icon bleeding off its right edge, used as a glass container. | `Components/Motion-Brew/Cards/liquid-card/README.md` |
| LiquidMetalCard | `Components/Motion-Brew/Cards/liquid-metal-card/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A white image card that melts into a second picture under a flood of black liquid metal. | `Components/Motion-Brew/Cards/liquid-metal-card/README.md` |
| MetalCardStack | `Components/Motion-Brew/Cards/metal-card-stack/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A stack of metal payment cards that feel like the real thing: brushed metal with a fine grain, bevelled edges that catch the light, a visible card edge underneath, an embossed number and a light sheen that slides across the surface as the front card tilts toward the pointer. | `Components/Motion-Brew/Cards/metal-card-stack/README.md` |
| OrbitCard | `Components/Motion-Brew/Cards/orbit-card/` | clsx, lucide-react, motion, tailwind-merge | A feature card for a community, a network or a user count. | `Components/Motion-Brew/Cards/orbit-card/README.md` |
| ParticleCard | `Components/Motion-Brew/Cards/particle-card/` | clsx, lucide-react, motion, tailwind-merge | A product feature card whose hero visual is made of particles. | `Components/Motion-Brew/Cards/particle-card/README.md` |
| PixelFeatureCard | `Components/Motion-Brew/Cards/pixel-feature-card/` | clsx, lucide-react, motion, tailwind-merge | A product feature card: a phone with a small app screen stands in front of a field of dithered pixel clouds. | `Components/Motion-Brew/Cards/pixel-feature-card/README.md` |
| PricingCard | `Components/Motion-Brew/Cards/pricing-card/` | clsx, lucide-react, motion, tailwind-merge | One plan as a white card resting in a soft grey shell, like a print in a mount, with a label strip along the top of the shell. | `Components/Motion-Brew/Cards/pricing-card/README.md` |
| ProfileCard | `Components/Motion-Brew/Cards/profile-card/` | clsx, motion, tailwind-merge | A white profile card for a creator. | `Components/Motion-Brew/Cards/profile-card/README.md` |
| ReactionCard | `Components/Motion-Brew/Cards/reaction-card/` | clsx, motion, tailwind-merge | A white post card with three reaction buttons, each with its own pop-up of choices in the spirit of a social feed. | `Components/Motion-Brew/Cards/reaction-card/README.md` |
| RecapCard | `Components/Motion-Brew/Cards/recap-card/` | clsx, motion, tailwind-merge | A white summary card that reads like a sentence. | `Components/Motion-Brew/Cards/recap-card/README.md` |
| RoadmapCard | `Components/Motion-Brew/Cards/roadmap-card/` | clsx, motion, tailwind-merge | A white card that walks through the phases of a product roadmap like stories. | `Components/Motion-Brew/Cards/roadmap-card/README.md` |
| RollingCardStack | `Components/Motion-Brew/Cards/rolling-card-stack/` | clsx, lucide-react, motion, tailwind-merge | A deck of metric cards that rolls forward like a rolodex. | `Components/Motion-Brew/Cards/rolling-card-stack/README.md` |
| ScoreCard | `Components/Motion-Brew/Cards/score-card/` | clsx, motion, tailwind-merge | A white chart card with a big score and a few pill bars. | `Components/Motion-Brew/Cards/score-card/README.md` |
| TeamMemberCard | `Components/Motion-Brew/Cards/team-member-card/` | clsx, motion, tailwind-merge | A white card for a person on the team. | `Components/Motion-Brew/Cards/team-member-card/README.md` |
| TeamMorph | `Components/Motion-Brew/Cards/team-morph/` | clsx, motion, tailwind-merge | A presence pill that morphs into a team card. | `Components/Motion-Brew/Cards/team-morph/README.md` |
| TestimonialStack | `Components/Motion-Brew/Cards/testimonial-stack/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A stack of white testimonial cards that you swipe through like a deck. | `Components/Motion-Brew/Cards/testimonial-stack/README.md` |
| TiltCard | `Components/Motion-Brew/Cards/tilt-card/` | clsx, motion, tailwind-merge | A card that tilts in 3D toward the cursor on a spring, lifts slightly, and catches a glare highlight that slides opposite the tilt. | `Components/Motion-Brew/Cards/tilt-card/README.md` |
| WalletCard | `Components/Motion-Brew/Cards/wallet-card/` | clsx, motion, tailwind-merge | A balance card with a currency switch and quick actions. | `Components/Motion-Brew/Cards/wallet-card/README.md` |

### Components/Motion-Brew/Forms (12 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AmountSlider | `Components/Motion-Brew/Forms/amount-slider/` | clsx, lucide-react, motion, tailwind-merge | A white card for picking an amount. | `Components/Motion-Brew/Forms/amount-slider/README.md` |
| AuthCard | `Components/Motion-Brew/Forms/auth-card/` | clsx, motion, tailwind-merge | One white card for signing in and signing up. | `Components/Motion-Brew/Forms/auth-card/README.md` |
| FileDrop | `Components/Motion-Brew/Forms/file-drop/` | clsx, gsap, motion, tailwind-merge | A white upload card with a drag and drop zone. | `Components/Motion-Brew/Forms/file-drop/README.md` |
| MessageComposer | `Components/Motion-Brew/Forms/message-composer/` | clsx, lucide-react, motion, tailwind-merge | A white rich text composer for a chat or a comment thread. | `Components/Motion-Brew/Forms/message-composer/README.md` |
| MorphSearch | `Components/Motion-Brew/Forms/morph-search/` | clsx, lucide-react, motion, tailwind-merge | A search pill that turns into a white card on focus. | `Components/Motion-Brew/Forms/morph-search/README.md` |
| OtpCode | `Components/Motion-Brew/Forms/otp-code/` | clsx, motion, tailwind-merge | A white card that asks for a one time code sent to an email address or a phone. | `Components/Motion-Brew/Forms/otp-code/README.md` |
| PaymentForm | `Components/Motion-Brew/Forms/payment-form/` | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A white card for adding a payment card. | `Components/Motion-Brew/Forms/payment-form/README.md` |
| PromptInput | `Components/Motion-Brew/Forms/prompt-input/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A white composer for an AI assistant. | `Components/Motion-Brew/Forms/prompt-input/README.md` |
| RollingStepper | `Components/Motion-Brew/Forms/rolling-stepper/` | clsx, lucide-react, motion, tailwind-merge | A number stepper whose digits roll like an odometer. | `Components/Motion-Brew/Forms/rolling-stepper/README.md` |
| SearchModal | `Components/Motion-Brew/Forms/search-modal/` | clsx, motion, tailwind-merge | A search field with a card that drops down once it is used. | `Components/Motion-Brew/Forms/search-modal/README.md` |
| VerifyFlow | `Components/Motion-Brew/Forms/verify-flow/` | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A verification card in three stages: connect, check, verified. | `Components/Motion-Brew/Forms/verify-flow/README.md` |
| VoicePrompt | `Components/Motion-Brew/Forms/voice-prompt/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A composer for an AI assistant that you can talk to. | `Components/Motion-Brew/Forms/voice-prompt/README.md` |

### Components/Motion-Brew/Navigation (9 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AccountMenu | `Components/Motion-Brew/Navigation/account-menu/` | clsx, motion, tailwind-merge | A profile pill that morphs into a full account card. | `Components/Motion-Brew/Navigation/account-menu/README.md` |
| ActionMenu | `Components/Motion-Brew/Navigation/action-menu/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A dropdown of actions and links with a crafted feel. | `Components/Motion-Brew/Navigation/action-menu/README.md` |
| BlurAccordion | `Components/Motion-Brew/Navigation/blur-accordion/` | clsx, motion, tailwind-merge | An accordion whose panels open on a spring and smear with a vertical motion blur while they move. | `Components/Motion-Brew/Navigation/blur-accordion/README.md` |
| ContextMenu | `Components/Motion-Brew/Navigation/context-menu/` | clsx, motion, tailwind-merge | Wraps any content and opens a white menu at the pointer when it is right clicked, springing out of that corner while its rows rise in. | `Components/Motion-Brew/Navigation/context-menu/README.md` |
| LiquidTabs | `Components/Motion-Brew/Navigation/liquid-tabs/` | clsx, motion, tailwind-merge | Icon tabs over a white panel, where the chosen tab is a white bump that grows out of the panel's top edge, joined to it by soft inward curves so the tab and the panel read as one piece. | `Components/Motion-Brew/Navigation/liquid-tabs/README.md` |
| PillTabs | `Components/Motion-Brew/Navigation/pill-tabs/` | clsx, motion, tailwind-merge | Tabs on a tinted track with a white pill that slides to the active tab. | `Components/Motion-Brew/Navigation/pill-tabs/README.md` |
| ProfileMenu | `Components/Motion-Brew/Navigation/profile-menu/` | clsx, motion, tailwind-merge | A white profile menu card for a workspace app. | `Components/Motion-Brew/Navigation/profile-menu/README.md` |
| SidebarNav | `Components/Motion-Brew/Navigation/sidebar-nav/` | clsx, motion, tailwind-merge | A white app sidebar that folds between a full rail of icons and labels and a slim rail of icons only. | `Components/Motion-Brew/Navigation/sidebar-nav/README.md` |
| TabBar | `Components/Motion-Brew/Navigation/tab-bar/` | clsx, motion, tailwind-merge | A white, fully rounded mobile bottom navigation in three styles. | `Components/Motion-Brew/Navigation/tab-bar/README.md` |

### Components/Motion-Brew/Buttons (7 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| BellToggle | `Components/Motion-Brew/Buttons/bell-toggle/` | @gsap/react, clsx, gsap, motion, tailwind-merge | A pill toggle for notifications. | `Components/Motion-Brew/Buttons/bell-toggle/README.md` |
| DownloadButton | `Components/Motion-Brew/Buttons/download-button/` | @gsap/react, clsx, gsap, motion, tailwind-merge | An ink pill that shows a download from start to finish. | `Components/Motion-Brew/Buttons/download-button/README.md` |
| FuseButton | `Components/Motion-Brew/Buttons/fuse-button/` | clsx, lucide-react, motion, tailwind-merge | An action button whose done state carries an undo on a burning fuse. | `Components/Motion-Brew/Buttons/fuse-button/README.md` |
| HoldToConfirm | `Components/Motion-Brew/Buttons/hold-to-confirm/` | clsx, lucide-react, motion, tailwind-merge | A button you hold to confirm. | `Components/Motion-Brew/Buttons/hold-to-confirm/README.md` |
| MagneticButton | `Components/Motion-Brew/Buttons/magnetic-button/` | clsx, motion, tailwind-merge | A button that leans toward the cursor on a spring. | `Components/Motion-Brew/Buttons/magnetic-button/README.md` |
| ReceiptButton | `Components/Motion-Brew/Buttons/receipt-button/` | @gsap/react, clsx, gsap, tailwind-merge | A pay button that turns into a receipt printer. | `Components/Motion-Brew/Buttons/receipt-button/README.md` |
| SlideCommit | `Components/Motion-Brew/Buttons/slide-commit/` | clsx, motion, tailwind-merge | A slide-to-confirm pill for actions worth a deliberate gesture: paying, sending, deleting. | `Components/Motion-Brew/Buttons/slide-commit/README.md` |

### Components/Motion-Brew/Charts (14 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| ActivityGrid | `Components/Motion-Brew/Charts/activity-grid/` | clsx, motion, tailwind-merge | A white card with a year of daily activity as a heatmap: one column per week, one square per day, in tints and shades of one colour, dark ink by default: light on quiet days, deep on the busiest. | `Components/Motion-Brew/Charts/activity-grid/README.md` |
| CalendarAgenda | `Components/Motion-Brew/Charts/calendar-agenda/` | clsx, lucide-react, motion, tailwind-merge | A day planner card: a week strip on top and the chosen day's events below, each with its time, length and a colored bar. | `Components/Motion-Brew/Charts/calendar-agenda/README.md` |
| ChannelMix | `Components/Motion-Brew/Charts/channel-mix/` | clsx, lucide-react, motion, tailwind-merge | A white marketing card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the week's sessions on rolling digits and a row of slim ticks that splits them by channel. | `Components/Motion-Brew/Charts/channel-mix/README.md` |
| DeployStreak | `Components/Motion-Brew/Charts/deploy-streak/` | clsx, motion, tailwind-merge | A white card for a team's shipping streak: a title with an animated flame, a big count of days in a row with a deploy and a grid of dots, one per day. | `Components/Motion-Brew/Charts/deploy-streak/README.md` |
| DeviceTraffic | `Components/Motion-Brew/Charts/device-traffic/` | clsx, lucide-react, motion, tailwind-merge | A white traffic card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the total visitors on rolling digits and a column per device. | `Components/Motion-Brew/Charts/device-traffic/README.md` |
| GoalGauge | `Components/Motion-Brew/Charts/goal-gauge/` | clsx, motion, tailwind-merge | A half-ring goal meter split by source. | `Components/Motion-Brew/Charts/goal-gauge/README.md` |
| GrowthStream | `Components/Motion-Brew/Charts/growth-stream/` | clsx, motion, tailwind-merge | A total built up over time, drawn as nested bands that step wider before each checkpoint. | `Components/Motion-Brew/Charts/growth-stream/README.md` |
| MetricSplit | `Components/Motion-Brew/Charts/metric-split/` | clsx, motion, tailwind-merge | A card that splits a total across three metrics: one rounded bar of proportional segments (solid, light, striped), with each metric's dot, label and odometer number under its segment. | `Components/Motion-Brew/Charts/metric-split/README.md` |
| MixChart | `Components/Motion-Brew/Charts/mix-chart/` | clsx, motion, tailwind-merge | A white chart card of stacked bars, each bar split into a few vivid segments with small gaps between them. | `Components/Motion-Brew/Charts/mix-chart/README.md` |
| MonthCalendar | `Components/Motion-Brew/Charts/month-calendar/` | clsx, motion, tailwind-merge | A white month calendar. | `Components/Motion-Brew/Charts/month-calendar/README.md` |
| QuotaGauge | `Components/Motion-Brew/Charts/quota-gauge/` | clsx, motion, tailwind-merge | A white card for a plan's credit quota: a three quarter gauge made of radial ticks, like a speedometer, around a bolt. | `Components/Motion-Brew/Charts/quota-gauge/README.md` |
| RangeChart | `Components/Motion-Brew/Charts/range-chart/` | clsx, lucide-react, motion, tailwind-merge | A white card that charts a range for each day, like heart rate: a pill from each day's low to high on a soft column track, separate bubbles for outlying readings, and a dashed average line. | `Components/Motion-Brew/Charts/range-chart/README.md` |
| SpendingMeter | `Components/Motion-Brew/Charts/spending-meter/` | clsx, motion, tailwind-merge | A spending card with a segmented bar. | `Components/Motion-Brew/Charts/spending-meter/README.md` |
| UsageRing | `Components/Motion-Brew/Charts/usage-ring/` | clsx, motion, tailwind-merge | A white card for plan usage: a ring made of short segments around a big percent. | `Components/Motion-Brew/Charts/usage-ring/README.md` |

### Components/Motion-Brew/Text (10 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AnnotationText | `Components/Motion-Brew/Text/annotation-text/` | clsx, motion, tailwind-merge | Hand-drawn pen marks draw themselves around words when they scroll into view: an underline, a circle, a box or a strike-through, each with a slightly wobbly stroke so it reads as drawn, not ruled. | `Components/Motion-Brew/Text/annotation-text/README.md` |
| BackspaceText | `Components/Motion-Brew/Text/backspace-text/` | clsx, motion, tailwind-merge | Types a word, holds, backspaces it letter by letter and types the next, on a loop, with a blinking caret. | `Components/Motion-Brew/Text/backspace-text/README.md` |
| BinaryText | `Components/Motion-Brew/Text/binary-text/` | clsx, motion, tailwind-merge | The text scrambles into 0s and 1s, then decodes left to right back into the real characters. | `Components/Motion-Brew/Text/binary-text/README.md` |
| BlurText | `Components/Motion-Brew/Text/blur-text/` | clsx, motion, tailwind-merge | Words (or letters) rise out of a blur one after another as the text scrolls into view, settling sharp and in place. | `Components/Motion-Brew/Text/blur-text/README.md` |
| FlipWords | `Components/Motion-Brew/Text/flip-words/` | clsx, motion, tailwind-merge | One word in a sentence flips to the next on a loop. | `Components/Motion-Brew/Text/flip-words/README.md` |
| GradientText | `Components/Motion-Brew/Text/gradient-text/` | clsx, motion, tailwind-merge | A slow gradient flows through the letters on a seamless loop, clipped to the glyphs. | `Components/Motion-Brew/Text/gradient-text/README.md` |
| HighlightText | `Components/Motion-Brew/Text/highlight-text/` | clsx, motion, tailwind-merge | A marker sweeps behind chosen phrases one after another as the paragraph scrolls into view, with a slight hand-held skew. | `Components/Motion-Brew/Text/highlight-text/README.md` |
| RotatingText | `Components/Motion-Brew/Text/rotating-text/` | clsx, motion, tailwind-merge | Text set on a circle spins slowly around a center badge. | `Components/Motion-Brew/Text/rotating-text/README.md` |
| ShimmerText | `Components/Motion-Brew/Text/shimmer-text/` | clsx, motion, tailwind-merge | A bright band sweeps across muted text on a loop, the thinking sheen used for AI and loading states. | `Components/Motion-Brew/Text/shimmer-text/README.md` |
| WaveText | `Components/Motion-Brew/Text/wave-text/` | clsx, motion, tailwind-merge | A heading whose words warp like liquid when you touch them. | `Components/Motion-Brew/Text/wave-text/README.md` |

### Components/Motion-Brew/Galleries (7 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| DepthCarousel | `Components/Motion-Brew/Galleries/depth-carousel/` | clsx, motion, tailwind-merge | A stack of cards receding into depth along a diagonal, each turned a little toward the viewer. | `Components/Motion-Brew/Galleries/depth-carousel/README.md` |
| DuoFlip | `Components/Motion-Brew/Galleries/duo-flip/` | clsx, lucide-react, motion, tailwind-merge | A gallery that turns its pictures over with a liquid fold. | `Components/Motion-Brew/Galleries/duo-flip/README.md` |
| InfiniteGallery | `Components/Motion-Brew/Galleries/infinite-gallery/` | clsx, motion, tailwind-merge | An endless wall of work you can move in any direction and never reach the edge of. | `Components/Motion-Brew/Galleries/infinite-gallery/README.md` |
| PrismCarousel | `Components/Motion-Brew/Galleries/prism-carousel/` | clsx, motion, tailwind-merge | An endless loop of cards, images or metrics, circling slowly through a soft stage that fills its container, with a liquid glass lens at each edge. | `Components/Motion-Brew/Galleries/prism-carousel/README.md` |
| ProjectIndex | `Components/Motion-Brew/Galleries/project-index/` | clsx, gsap, motion, tailwind-merge | An editorial project index: a numbered list of projects beside a large image panel. | `Components/Motion-Brew/Galleries/project-index/README.md` |
| RibbonGallery | `Components/Motion-Brew/Galleries/ribbon-gallery/` | clsx, lucide-react, motion, tailwind-merge | An endless ribbon of cards wrapped on the inside of a curved screen and tilted across the frame, 20 degrees by default. | `Components/Motion-Brew/Galleries/ribbon-gallery/README.md` |
| TiltCarousel | `Components/Motion-Brew/Galleries/tilt-carousel/` | clsx, motion, tailwind-merge | A row of photo cards that moves on by itself: the one in the middle faces you square on and every card beside it turns away in 3D, shrinking, dimming and softening a little more the further out it sits. | `Components/Motion-Brew/Galleries/tilt-carousel/README.md` |

### Components/Motion-Brew/Backgrounds (7 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| ContourLines | `Components/Motion-Brew/Backgrounds/contour-lines/` | clsx, motion, tailwind-merge | A background of live topographic contour lines. | `Components/Motion-Brew/Backgrounds/contour-lines/README.md` |
| GravityTagPile | `Components/Motion-Brew/Backgrounds/gravity-tag-pile/` | clsx, motion, tailwind-merge | Tags drop into the card, bounce, spin and pile up under real physics. | `Components/Motion-Brew/Backgrounds/gravity-tag-pile/README.md` |
| MagneticFlow | `Components/Motion-Brew/Backgrounds/magnetic-flow/` | @gsap/react, clsx, gsap, tailwind-merge | A stack of cards that follows the leader like a snake, then bursts open like the sun. | `Components/Motion-Brew/Backgrounds/magnetic-flow/README.md` |
| PixelBlast | `Components/Motion-Brew/Backgrounds/pixel-blast/` | clsx, motion, tailwind-merge | A background of dithered pixel clouds. | `Components/Motion-Brew/Backgrounds/pixel-blast/README.md` |
| PixelScroll | `Components/Motion-Brew/Backgrounds/pixel-scroll/` | clsx, motion, tailwind-merge | A scroll-driven pixel transition. | `Components/Motion-Brew/Backgrounds/pixel-scroll/README.md` |
| PrismFlow | `Components/Motion-Brew/Backgrounds/prism-flow/` | clsx, motion, tailwind-merge | A dark background crossed by a soft band of light that bends and drifts like a ribbon caught in slow air. | `Components/Motion-Brew/Backgrounds/prism-flow/README.md` |
| SpatialGallery | `Components/Motion-Brew/Backgrounds/spatial-gallery/` | clsx, gsap, motion, tailwind-merge | A WebGL media tunnel that turns a list of images and videos into an endless space you travel through. | `Components/Motion-Brew/Backgrounds/spatial-gallery/README.md` |

### Components/Motion-Brew/Feedback (2 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| PrivacyBanner | `Components/Motion-Brew/Feedback/privacy-banner/` | clsx, lucide-react, motion, tailwind-merge | A white cookie consent card. | `Components/Motion-Brew/Feedback/privacy-banner/README.md` |
| ToastStack | `Components/Motion-Brew/Feedback/toast-stack/` | clsx, motion, tailwind-merge | Notifications gathered in a neat stack in the middle of their container instead of a screen corner. | `Components/Motion-Brew/Feedback/toast-stack/README.md` |

## Components: Velora (132 items)

React components and blocks from [Velora UI](https://velora.colorlib.com) by Colorlib, pulled from its shadcn registry as data. Each folder holds the exact registry source file(s), a README with example usage, props and dependencies, and `metadata.json`. React 19, Tailwind CSS v4 and shadcn; about half need the `motion` package. MIT License. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/Velora/README.md`. Manifest: `docs/components-velora.json`. Refresh with `python3 scripts/pull-velora.py`.

| Category | Items |
|---|---:|
| Components/Velora/3D | 2 |
| Components/Velora/Backgrounds | 16 |
| Components/Velora/Blocks/CTA Sections | 3 |
| Components/Velora/Blocks/FAQ Sections | 2 |
| Components/Velora/Blocks/Feature Sections | 5 |
| Components/Velora/Blocks/Footers | 3 |
| Components/Velora/Blocks/Hero Sections | 6 |
| Components/Velora/Blocks/Login & Sign-up | 2 |
| Components/Velora/Blocks/Logo Clouds | 2 |
| Components/Velora/Blocks/Navbars | 2 |
| Components/Velora/Blocks/Pricing Sections | 3 |
| Components/Velora/Blocks/Testimonial Sections | 3 |
| Components/Velora/Buttons | 8 |
| Components/Velora/Cards & Layout | 21 |
| Components/Velora/Carousels | 3 |
| Components/Velora/Cursor & Pointer | 4 |
| Components/Velora/Data & Maps | 3 |
| Components/Velora/Effects | 4 |
| Components/Velora/Forms | 3 |
| Components/Velora/Loaders | 2 |
| Components/Velora/Mockups | 4 |
| Components/Velora/Navigation | 6 |
| Components/Velora/Overlays | 1 |
| Components/Velora/Scroll | 9 |
| Components/Velora/Social Proof | 3 |
| Components/Velora/Text | 12 |

### Components/Velora/3D (2 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| 3D Card | `Components/Velora/3D/3d-card/` | motion | Perspective card that turns toward the pointer while its layers lift to different depths. | `Components/Velora/3D/3d-card/README.md` |
| 3D Pin | `Components/Velora/3D/3d-pin/` | — | Card that tilts back as a glowing pin rises with a label chip and rippling rings. | `Components/Velora/3D/3d-pin/README.md` |

### Components/Velora/Backgrounds (16 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Aurora Background | `Components/Velora/Backgrounds/aurora-background/` | — | Velora's signature drifting aurora gradient backdrop. | `Components/Velora/Backgrounds/aurora-background/README.md` |
| Background Beams | `Components/Velora/Backgrounds/background-beams/` | motion | Light beams flowing along curved paths behind content. | `Components/Velora/Backgrounds/background-beams/README.md` |
| Background Boxes | `Components/Velora/Backgrounds/background-boxes/` | — | An isometric grid whose cells light up in brand tints under the pointer. | `Components/Velora/Backgrounds/background-boxes/README.md` |
| Dotted Glow Background | `Components/Velora/Backgrounds/dotted-glow-background/` | — | Canvas dot grid where drifting glows brighten dots and tint them toward the brand. | `Components/Velora/Backgrounds/dotted-glow-background/README.md` |
| Flickering Grid | `Components/Velora/Backgrounds/flickering-grid/` | — | Grid of squares fading in and out on staggered timers. | `Components/Velora/Backgrounds/flickering-grid/README.md` |
| Grid & Dot Pattern | `Components/Velora/Backgrounds/grid-pattern/` | — | SVG grid and dot backdrops with maskable depth. | `Components/Velora/Backgrounds/grid-pattern/README.md` |
| Lamp | `Components/Velora/Backgrounds/lamp/` | motion | A glowing lamp-line header that expands into view. | `Components/Velora/Backgrounds/lamp/README.md` |
| Light Rays | `Components/Velora/Backgrounds/light-rays/` | — | God rays fanning down from the top of a section. | `Components/Velora/Backgrounds/light-rays/README.md` |
| Meteors | `Components/Velora/Backgrounds/meteors/` | — | Falling meteor streaks for dark hero and CTA sections. | `Components/Velora/Backgrounds/meteors/README.md` |
| Noise Background | `Components/Velora/Backgrounds/noise-background/` | — | Drifting brand-gradient blobs under a static film-grain overlay; wraps its content. | `Components/Velora/Backgrounds/noise-background/README.md` |
| Particles | `Components/Velora/Backgrounds/particles/` | — | Drifting, twinkling particle field on a lightweight canvas. | `Components/Velora/Backgrounds/particles/README.md` |
| Retro Grid | `Components/Velora/Backgrounds/retro-grid/` | — | Perspective grid scrolling forever toward the horizon. | `Components/Velora/Backgrounds/retro-grid/README.md` |
| Ripple | `Components/Velora/Backgrounds/ripple/` | — | Concentric rings pulsing outward — calm 'listening' backdrop. | `Components/Velora/Backgrounds/ripple/README.md` |
| Shooting Stars | `Components/Velora/Backgrounds/shooting-stars/` | — | A twinkling star field with brand-tinted streaks shooting across at random. | `Components/Velora/Backgrounds/shooting-stars/README.md` |
| Vortex | `Components/Velora/Backgrounds/vortex/` | — | Brand-tinted particles spiralling into the centre, leaving soft fading trails. | `Components/Velora/Backgrounds/vortex/README.md` |
| Wavy Background | `Components/Velora/Backgrounds/wavy-background/` | — | Blurred, translucent ribbons of brand colour flowing sideways on a canvas. | `Components/Velora/Backgrounds/wavy-background/README.md` |

### Components/Velora/Buttons (8 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Confetti | `Components/Velora/Buttons/confetti/` | — | Dependency-free confetti burst, fired from anywhere. | `Components/Velora/Buttons/confetti/README.md` |
| Magnetic Button | `Components/Velora/Buttons/magnetic-button/` | motion | Leans toward the cursor and springs back on leave. | `Components/Velora/Buttons/magnetic-button/README.md` |
| Moving Border | `Components/Velora/Buttons/moving-border/` | — | A light laps the button's border via offset-path. | `Components/Velora/Buttons/moving-border/README.md` |
| Rainbow Button | `Components/Velora/Buttons/rainbow-button/` | — | CTA cycling the brand ramp, with a matching glow beneath. | `Components/Velora/Buttons/rainbow-button/README.md` |
| Ripple Button | `Components/Velora/Buttons/ripple-button/` | — | Expands a ripple from the exact point you pressed. | `Components/Velora/Buttons/ripple-button/README.md` |
| Shimmer Button | `Components/Velora/Buttons/shimmer-button/` | — | CTA button with a continuous light sweep. | `Components/Velora/Buttons/shimmer-button/README.md` |
| Stateful Button | `Components/Velora/Buttons/stateful-button/` | — | Button that morphs through loading, success and error states while a Promise settles. | `Components/Velora/Buttons/stateful-button/README.md` |
| Theme Toggler | `Components/Velora/Buttons/theme-toggler/` | — | Wipes the new theme in as a circle using View Transitions. | `Components/Velora/Buttons/theme-toggler/README.md` |

### Components/Velora/Cards & Layout (21 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated List | `Components/Velora/Cards & Layout/animated-list/` | motion | Looping feed that springs each item in, newest on top. | `Components/Velora/Cards & Layout/animated-list/README.md` |
| Animated Tooltip | `Components/Velora/Cards & Layout/animated-tooltip/` | motion | Avatar row with springy name tooltips on hover. | `Components/Velora/Cards & Layout/animated-tooltip/README.md` |
| Avatar Circles | `Components/Velora/Cards & Layout/avatar-circles/` | — | Stacked initials avatars with a +N badge — zero images. | `Components/Velora/Cards & Layout/avatar-circles/README.md` |
| Bento Grid | `Components/Velora/Cards & Layout/bento-grid/` | lucide-react | Feature bento with hover-reveal CTAs and rich backgrounds. | `Components/Velora/Cards & Layout/bento-grid/README.md` |
| Card Hover Effect | `Components/Velora/Cards & Layout/card-hover-effect/` | motion | Link-card grid with a highlight that glides to whichever card you hover or focus. | `Components/Velora/Cards & Layout/card-hover-effect/README.md` |
| Card Stack | `Components/Velora/Cards & Layout/card-stack/` | motion | Deck that shuffles the top card to the back on a timer. | `Components/Velora/Cards & Layout/card-stack/README.md` |
| Compare Slider | `Components/Velora/Cards & Layout/compare-slider/` | — | Before/after wipe with a keyboard-accessible divider. | `Components/Velora/Cards & Layout/compare-slider/README.md` |
| Direction Aware Hover | `Components/Velora/Cards & Layout/direction-aware-hover/` | — | Overlay enters from the edge the cursor actually crossed. | `Components/Velora/Cards & Layout/direction-aware-hover/README.md` |
| Dock | `Components/Velora/Cards & Layout/dock/` | motion | macOS-style dock with cursor magnification. | `Components/Velora/Cards & Layout/dock/README.md` |
| Draggable Card | `Components/Velora/Cards & Layout/draggable-card/` | motion | Scattered photo cards you can fling around with inertia, tilt and bounds. | `Components/Velora/Cards & Layout/draggable-card/README.md` |
| Evervault Card | `Components/Velora/Cards & Layout/evervault-card/` | — | Card that reveals shuffling brand-tinted characters through a mask following the pointer. | `Components/Velora/Cards & Layout/evervault-card/README.md` |
| Expandable Card | `Components/Velora/Cards & Layout/expandable-card/` | motion | Expands into a centred panel with shared-layout transitions. | `Components/Velora/Cards & Layout/expandable-card/README.md` |
| File Tree | `Components/Velora/Cards & Layout/file-tree/` | — | Collapsible tree for documenting project structure. | `Components/Velora/Cards & Layout/file-tree/README.md` |
| Focus Cards | `Components/Velora/Cards & Layout/focus-cards/` | — | Image grid where the hovered card stays sharp while the others blur and step back. | `Components/Velora/Cards & Layout/focus-cards/README.md` |
| Glare Card | `Components/Velora/Cards & Layout/glare-card/` | — | Sheet of light tracking the cursor, like a foil trading card. | `Components/Velora/Cards & Layout/glare-card/README.md` |
| Layout Grid | `Components/Velora/Cards & Layout/layout-grid/` | motion | Bento grid of image tiles that expand in place to reveal rich content. | `Components/Velora/Cards & Layout/layout-grid/README.md` |
| Marquee | `Components/Velora/Cards & Layout/marquee/` | — | Seamless scrolling loop — horizontal, vertical, hover-pause. | `Components/Velora/Cards & Layout/marquee/README.md` |
| Orbiting Circles | `Components/Velora/Cards & Layout/orbiting-circles/` | — | Items evenly distributed on rotating orbital rings. | `Components/Velora/Cards & Layout/orbiting-circles/README.md` |
| Spotlight Card | `Components/Velora/Cards & Layout/spotlight-card/` | — | A radial glow that follows the cursor across the card. | `Components/Velora/Cards & Layout/spotlight-card/README.md` |
| Tilt Card | `Components/Velora/Cards & Layout/tilt-card/` | motion | 3D perspective tilt that tracks the cursor. | `Components/Velora/Cards & Layout/tilt-card/README.md` |
| Wobble Card | `Components/Velora/Cards & Layout/wobble-card/` | motion | Colored card that drifts toward the pointer, with parallax content and grain. | `Components/Velora/Cards & Layout/wobble-card/README.md` |

### Components/Velora/Carousels (3 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| 3D Marquee | `Components/Velora/Carousels/3d-marquee/` | — | A tilted 3D grid of images whose columns scroll up and down in an endless loop. | `Components/Velora/Carousels/3d-marquee/README.md` |
| Apple Cards Carousel | `Components/Velora/Carousels/apple-cards-carousel/` | motion | Snap-scrolling row of tall image cards that morph into a full modal story. | `Components/Velora/Carousels/apple-cards-carousel/README.md` |
| Image Slider | `Components/Velora/Carousels/image-slider/` | motion | Full-bleed image slider with crossfade-zoom, autoplay, dots, arrows and swipe. | `Components/Velora/Carousels/image-slider/README.md` |

### Components/Velora/Cursor & Pointer (4 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Following Pointer | `Components/Velora/Cursor & Pointer/following-pointer/` | motion | Swaps the cursor for an arrow and a name tag that trail the pointer inside a region. | `Components/Velora/Cursor & Pointer/following-pointer/README.md` |
| Lens | `Components/Velora/Cursor & Pointer/lens/` | — | Circular magnifier that follows the pointer or arrow keys to zoom into an image. | `Components/Velora/Cursor & Pointer/lens/README.md` |
| Pointer Highlight | `Components/Velora/Cursor & Pointer/pointer-highlight/` | motion | Draws an outline around a phrase on scroll, then glides a pointer icon to its corner. | `Components/Velora/Cursor & Pointer/pointer-highlight/README.md` |
| Smooth Cursor | `Components/Velora/Cursor & Pointer/smooth-cursor/` | motion | Dot-and-ring custom cursor; the ring trails on a spring and grows over links and buttons. | `Components/Velora/Cursor & Pointer/smooth-cursor/README.md` |

### Components/Velora/Data & Maps (3 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Data Grid | `Components/Velora/Data & Maps/data-grid/` | @tanstack/react-table@^8.21.3, lucide-react | Sortable, searchable, filterable table with selection, column toggles and pagination, built on TanStack Table. | `Components/Velora/Data & Maps/data-grid/README.md` |
| Globe | `Components/Velora/Data & Maps/globe/` | — | Dotted canvas globe with markers, great-circle arcs, drag and keyboard rotation. | `Components/Velora/Data & Maps/globe/README.md` |
| World Map | `Components/Velora/Data & Maps/world-map/` | — | Dotted SVG world map with markers, pulsing hubs and animated connection arcs. | `Components/Velora/Data & Maps/world-map/README.md` |

### Components/Velora/Effects (4 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated Beam | `Components/Velora/Effects/animated-beam/` | motion | Draws an animated connection between any two elements. | `Components/Velora/Effects/animated-beam/README.md` |
| Blur Fade | `Components/Velora/Effects/blur-fade/` | motion | The workhorse entrance — blur, fade and drift into view. | `Components/Velora/Effects/blur-fade/README.md` |
| Border Beam | `Components/Velora/Effects/border-beam/` | motion | A beam of light traveling around any border. | `Components/Velora/Effects/border-beam/README.md` |
| Glowing Effect | `Components/Velora/Effects/glowing-effect/` | — | Border glow that follows the pointer around a card's edge as it comes near. | `Components/Velora/Effects/glowing-effect/README.md` |

### Components/Velora/Forms (3 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| File Drop | `Components/Velora/Forms/file-drop/` | — | Upload zone that lifts and glows while a file is over it. | `Components/Velora/Forms/file-drop/README.md` |
| Stepper | `Components/Velora/Forms/stepper/` | motion | Progress indicator for multi-step forms and checkouts. | `Components/Velora/Forms/stepper/README.md` |
| Vanish Input | `Components/Velora/Forms/vanish-input/` | motion | Search field whose placeholder cycles while empty. | `Components/Velora/Forms/vanish-input/README.md` |

### Components/Velora/Loaders (2 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Loaders | `Components/Velora/Loaders/loaders/` | — | Five tiny CSS loading indicators — dots, pulse, orbit, bars and spinner. | `Components/Velora/Loaders/loaders/README.md` |
| Multi Step Loader | `Components/Velora/Loaders/multi-step-loader/` | — | Full-screen overlay that ticks through a list of steps, keeping the active one centred. | `Components/Velora/Loaders/multi-step-loader/README.md` |

### Components/Velora/Mockups (4 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Browser Mockup | `Components/Velora/Mockups/browser-mockup/` | — | Browser window frame for product screenshots. | `Components/Velora/Mockups/browser-mockup/README.md` |
| Code Block | `Components/Velora/Mockups/code-block/` | lucide-react | Code panel with tabs, line numbers, highlighted lines and a copy button. | `Components/Velora/Mockups/code-block/README.md` |
| iPhone Mockup | `Components/Velora/Mockups/iphone-mockup/` | — | iPhone frame with dynamic island — pure CSS. | `Components/Velora/Mockups/iphone-mockup/README.md` |
| Terminal | `Components/Velora/Mockups/terminal/` | motion | A terminal window that types its lines in view. | `Components/Velora/Mockups/terminal/README.md` |

### Components/Velora/Navigation (6 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated Sidebar | `Components/Velora/Navigation/animated-sidebar/` | — | Icon rail that expands on hover or focus and turns into a drawer on narrow screens. | `Components/Velora/Navigation/animated-sidebar/README.md` |
| Animated Tabs | `Components/Velora/Navigation/animated-tabs/` | motion | Tabs with a gliding pill and panels stacked like cards that peek behind. | `Components/Velora/Navigation/animated-tabs/README.md` |
| Floating Navbar | `Components/Velora/Navigation/floating-navbar/` | — | Hides on scroll down, returns the moment you scroll up. | `Components/Velora/Navigation/floating-navbar/README.md` |
| Navbar Menu | `Components/Velora/Navigation/navbar-menu/` | motion | Hover-driven menu whose pill and panel morph between items. | `Components/Velora/Navigation/navbar-menu/README.md` |
| Resizable Navbar | `Components/Velora/Navigation/resizable-navbar/` | motion | Full-width navbar that shrinks into a floating, blurred pill once you scroll. | `Components/Velora/Navigation/resizable-navbar/README.md` |
| Sticky Banner | `Components/Velora/Navigation/sticky-banner/` | — | Dismissible announcement bar pinned above the header. | `Components/Velora/Navigation/sticky-banner/README.md` |

### Components/Velora/Overlays (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated Modal | `Components/Velora/Overlays/animated-modal/` | motion | Native dialog whose panel springs in with a tilt over a blurred backdrop. | `Components/Velora/Overlays/animated-modal/README.md` |

### Components/Velora/Scroll (9 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Container Scroll | `Components/Velora/Scroll/container-scroll/` | motion | Screenshot panel that rotates flat as it scrolls into view. | `Components/Velora/Scroll/container-scroll/README.md` |
| Hero Parallax | `Components/Velora/Scroll/hero-parallax/` | motion | Hero copy over three card rows that slide apart as a tilted block flattens. | `Components/Velora/Scroll/hero-parallax/README.md` |
| Macbook Scroll | `Components/Velora/Scroll/macbook-scroll/` | motion | A CSS-drawn laptop pins in place and opens its lid as the screenshot scales up. | `Components/Velora/Scroll/macbook-scroll/README.md` |
| Parallax Grid | `Components/Velora/Scroll/parallax-grid/` | motion | Gallery columns drifting at different rates for depth. | `Components/Velora/Scroll/parallax-grid/README.md` |
| Scroll Progress | `Components/Velora/Scroll/scroll-progress/` | motion | Gradient page-progress bar pinned to the top. | `Components/Velora/Scroll/scroll-progress/README.md` |
| Scroll Velocity | `Components/Velora/Scroll/scroll-velocity/` | motion | Marquee whose speed and direction follow your scrolling. | `Components/Velora/Scroll/scroll-velocity/README.md` |
| Sticky Scroll | `Components/Velora/Scroll/sticky-scroll/` | motion | Copy scrolls past a pinned panel that swaps per section. | `Components/Velora/Scroll/sticky-scroll/README.md` |
| Timeline | `Components/Velora/Scroll/timeline/` | motion | Vertical timeline with sticky labels and a gradient beam that fills as you scroll. | `Components/Velora/Scroll/timeline/README.md` |
| Tracing Beam | `Components/Velora/Scroll/tracing-beam/` | motion | Gradient line that draws itself down long-form content. | `Components/Velora/Scroll/tracing-beam/README.md` |

### Components/Velora/Social Proof (3 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated Testimonials | `Components/Velora/Social Proof/animated-testimonials/` | motion | Crossfades portraits behind a rotating quote. | `Components/Velora/Social Proof/animated-testimonials/README.md` |
| Logo Cloud | `Components/Velora/Social Proof/logo-cloud/` | — | Customer logos muted until hovered, so they read as texture. | `Components/Velora/Social Proof/logo-cloud/README.md` |
| Tweet Card | `Components/Velora/Social Proof/tweet-card/` | — | Static social-proof card — props, not an API call. | `Components/Velora/Social Proof/tweet-card/README.md` |

### Components/Velora/Text (12 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Animated Gradient Text | `Components/Velora/Text/animated-gradient-text/` | — | Brand gradient sweeping continuously through text. | `Components/Velora/Text/animated-gradient-text/README.md` |
| Flip Words | `Components/Velora/Text/flip-words/` | motion | Cycles words with a springy blur-flip transition. | `Components/Velora/Text/flip-words/README.md` |
| Hyper Text | `Components/Velora/Text/hyper-text/` | — | Scrambles through letters and resolves into the real text. | `Components/Velora/Text/hyper-text/README.md` |
| Morphing Text | `Components/Velora/Text/morphing-text/` | — | Blurs one phrase out as the next resolves in. | `Components/Velora/Text/morphing-text/README.md` |
| Number Ticker | `Components/Velora/Text/number-ticker/` | motion | Springs a number up when it enters the viewport. | `Components/Velora/Text/number-ticker/README.md` |
| Sparkles Text | `Components/Velora/Text/sparkles-text/` | motion | Twinkling stars orbiting your headline. | `Components/Velora/Text/sparkles-text/README.md` |
| Text Highlighter | `Components/Velora/Text/text-highlighter/` | motion | Marker-pen sweep that draws in when the phrase scrolls into view. | `Components/Velora/Text/text-highlighter/README.md` |
| Text Hover Effect | `Components/Velora/Text/text-hover-effect/` | motion | Giant outlined word that draws in, then glows in brand colours under the pointer. | `Components/Velora/Text/text-hover-effect/README.md` |
| Text Reveal | `Components/Velora/Text/text-reveal/` | motion | Word-by-word blur reveal on scroll. | `Components/Velora/Text/text-reveal/README.md` |
| Text Shimmer | `Components/Velora/Text/text-shimmer/` | — | A soft light sweep — great for AI loading states. | `Components/Velora/Text/text-shimmer/README.md` |
| Typewriter | `Components/Velora/Text/typewriter/` | motion | Types, holds and deletes through a list of words. | `Components/Velora/Text/typewriter/README.md` |
| Word Rotate | `Components/Velora/Text/word-rotate/` | motion | Swaps a single word on a quiet vertical roll. | `Components/Velora/Text/word-rotate/README.md` |

## Components: React Bits (424 items)

Index of [React Bits](https://reactbits.dev) components. **Source is not copied here**: React Bits is MIT + Commons Clause, which forbids redistributing the components themselves in a bundle. Each folder holds metadata, variants, dependencies and the install command instead; fetch the code from the registry with the `@react-bits` shadcn registry config shown in `Components/React-Bits/README.md`. A private local-only source mirror (all 424, TS-TW/TS variants) lives outside this repo at `~/workspace/React-Bits-Local/` (`pull-local.py` refreshes it) — never publish it. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/React-Bits/README.md`. Manifest: `docs/components-react-bits.json`. Refresh with `python3 scripts/pull-react-bits.py`.

| Category | Items |
|---|---:|
| Components/React-Bits/Text-Animations | 33 |
| Components/React-Bits/Animations | 39 |
| Components/React-Bits/Components | 48 |
| Components/React-Bits/Micro | 35 |
| Components/React-Bits/Backgrounds | 68 |
| Components/React-Bits/Sounds | 201 |

### Components/React-Bits/Text-Animations (33 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| ASCIIText | `Components/React-Bits/Text-Animations/ascii-text/` | — | Waving ASCII text that tilts toward the pointer, scrambles on hover and ripples on click. | `Components/React-Bits/Text-Animations/ascii-text/README.md` |
| BlurText | `Components/React-Bits/Text-Animations/blur-text/` | motion@^12.23.12 | Text starts blurred then crisply resolves for a soft-focus reveal effect. | `Components/React-Bits/Text-Animations/blur-text/README.md` |
| CircularText | `Components/React-Bits/Text-Animations/circular-text/` | motion@^12.23.12 | Layouts characters around a circle with optional rotation animation. | `Components/React-Bits/Text-Animations/circular-text/README.md` |
| CountUp | `Components/React-Bits/Text-Animations/count-up/` | motion@^12.23.12 | Animated number counter supporting formatting and decimals. | `Components/React-Bits/Text-Animations/count-up/README.md` |
| CurvedLoop | `Components/React-Bits/Text-Animations/curved-loop/` | — | Flowing looping text path along a customizable curve with drag interaction. | `Components/React-Bits/Text-Animations/curved-loop/README.md` |
| DecryptedText | `Components/React-Bits/Text-Animations/decrypted-text/` | motion@^12.23.12 | Hacker-style decryption cycling random glyphs until resolving to real text. | `Components/React-Bits/Text-Animations/decrypted-text/README.md` |
| DepthText | `Components/React-Bits/Text-Animations/depth-text/` | — | Layered extruded type with parallax that shifts against the pointer. | `Components/React-Bits/Text-Animations/depth-text/README.md` |
| EchoText | `Components/React-Bits/Text-Animations/echo-text/` | — | Ghosted copies trail behind the text and settle into a single word. | `Components/React-Bits/Text-Animations/echo-text/README.md` |
| FallingText | `Components/React-Bits/Text-Animations/falling-text/` | matter-js@^0.20.0 | Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place. | `Components/React-Bits/Text-Animations/falling-text/README.md` |
| FoldText | `Components/React-Bits/Text-Animations/fold-text/` | gsap@^3.13.0 | Lines unfold into place like creased paper opening flat. | `Components/React-Bits/Text-Animations/fold-text/README.md` |
| FuzzyText | `Components/React-Bits/Text-Animations/fuzzy-text/` | — | Vibrating fuzzy text with controllable hover intensity. | `Components/React-Bits/Text-Animations/fuzzy-text/README.md` |
| GlitchText | `Components/React-Bits/Text-Animations/glitch-text/` | — | RGB split and distortion glitch effect with jitter effects. | `Components/React-Bits/Text-Animations/glitch-text/README.md` |
| GradientText | `Components/React-Bits/Text-Animations/gradient-text/` | — | Living gradients inside your text: a sliding sweep, a drifting mesh or a swinging conic fan. | `Components/React-Bits/Text-Animations/gradient-text/README.md` |
| MaskedHeading | `Components/React-Bits/Text-Animations/masked-heading/` | gsap@^3.13.0 | A headline with a drifting colour mesh or image showing through, revealed word by word. | `Components/React-Bits/Text-Animations/masked-heading/README.md` |
| ParticleText | `Components/React-Bits/Text-Animations/particle-text/` | — | Text assembles from drifting particles that scatter and reform on demand. | `Components/React-Bits/Text-Animations/particle-text/README.md` |
| RotatingText | `Components/React-Bits/Text-Animations/rotating-text/` | motion@^12.23.12 | Cycles through multiple phrases with 3D rotate / flip transitions. | `Components/React-Bits/Text-Animations/rotating-text/README.md` |
| ScrambledText | `Components/React-Bits/Text-Animations/scrambled-text/` | gsap@^3.13.0 | Detects cursor position and applies a distortion effect to text. | `Components/React-Bits/Text-Animations/scrambled-text/README.md` |
| ScrollFloat | `Components/React-Bits/Text-Animations/scroll-float/` | gsap@^3.13.0 | Text gently floats / parallax shifts on scroll. | `Components/React-Bits/Text-Animations/scroll-float/README.md` |
| ScrollReveal | `Components/React-Bits/Text-Animations/scroll-reveal/` | gsap@^3.13.0 | Text gently unblurs and reveals on scroll. | `Components/React-Bits/Text-Animations/scroll-reveal/README.md` |
| ScrollVelocity | `Components/React-Bits/Text-Animations/scroll-velocity/` | motion@^12.23.12 | Text marquee animatio - speed and distortion scale with user's scroll velocity. | `Components/React-Bits/Text-Animations/scroll-velocity/README.md` |
| ShinyText | `Components/React-Bits/Text-Animations/shiny-text/` | — | A sheen of light that sweeps across text, from soft bands to chrome-like reflections. | `Components/React-Bits/Text-Animations/shiny-text/README.md` |
| Shuffle | `Components/React-Bits/Text-Animations/shuffle/` | gsap@^3.13.0, @gsap/react@^2.1.2 | Animated text reveal where characters shuffle before settling. | `Components/React-Bits/Text-Animations/shuffle/README.md` |
| SplitFlapText | `Components/React-Bits/Text-Animations/split-flap-text/` | — | Mechanical split-flap departure board that clacks through to each new phrase. | `Components/React-Bits/Text-Animations/split-flap-text/README.md` |
| SplitText | `Components/React-Bits/Text-Animations/split-text/` | gsap@^3.13.0, @gsap/react@^2.1.2 | Splits text into characters / words for staggered entrance animation. | `Components/React-Bits/Text-Animations/split-text/README.md` |
| StrokeText | `Components/React-Bits/Text-Animations/stroke-text/` | gsap@^3.13.0 | Outlined letterforms draw themselves on, then flood with fill. | `Components/React-Bits/Text-Animations/stroke-text/README.md` |
| TechText | `Components/React-Bits/Text-Animations/tech-text/` | — | A wordmark whose letters turn into dashed vector paths under the cursor. | `Components/React-Bits/Text-Animations/tech-text/README.md` |
| TextCursor | `Components/React-Bits/Text-Animations/text-cursor/` | — | Text or emoji that trails your cursor as stamped copies, a following chain or a ribbon of letters. | `Components/React-Bits/Text-Animations/text-cursor/README.md` |
| TextLoop | `Components/React-Bits/Text-Animations/text-loop/` | gsap@^3.13.0 | A seamless text marquee that flows along curved SVG paths. | `Components/React-Bits/Text-Animations/text-loop/README.md` |
| TextPressure | `Components/React-Bits/Text-Animations/text-pressure/` | — | Characters scale / warp interactively based on pointer pressure zone. | `Components/React-Bits/Text-Animations/text-pressure/README.md` |
| TextType | `Components/React-Bits/Text-Animations/text-type/` | gsap@^3.13.0 | Typewriter effect with blinking cursor and adjustable typing cadence. | `Components/React-Bits/Text-Animations/text-type/README.md` |
| TrueFocus | `Components/React-Bits/Text-Animations/true-focus/` | motion@^12.23.12 | Applies dynamic blur / clarity based over a series of words in order. | `Components/React-Bits/Text-Animations/true-focus/README.md` |
| VariableProximity | `Components/React-Bits/Text-Animations/variable-proximity/` | — | Letter styling changes continuously with pointer distance mapping. | `Components/React-Bits/Text-Animations/variable-proximity/README.md` |
| WarpText | `Components/React-Bits/Text-Animations/warp-text/` | ogl@^1.0.11 | WebGL warp that bends and refracts the text around the pointer. | `Components/React-Bits/Text-Animations/warp-text/README.md` |

### Components/React-Bits/Animations (39 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AnimatedContent | `Components/React-Bits/Animations/animated-content/` | gsap@^3.13.0 | Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children. | `Components/React-Bits/Animations/animated-content/README.md` |
| BlobCursor | `Components/React-Bits/Animations/blob-cursor/` | three@^0.180.0 | Liquid metal blob cursor that stretches, sloshes and bursts into droplets, in chrome, jelly, pearl or ink. | `Components/React-Bits/Animations/blob-cursor/README.md` |
| ClickSpark | `Components/React-Bits/Animations/click-spark/` | — | Bursts of sparks at every click, as dashes, comets, dots or stars, that can spill around buttons. | `Components/React-Bits/Animations/click-spark/README.md` |
| Crosshair | `Components/React-Bits/Animations/crosshair/` | — | Crosshair cursor with live coordinates that locks onto links and buttons and measures them. | `Components/React-Bits/Animations/crosshair/README.md` |
| CrystalizedBall | `Components/React-Bits/Animations/crystalized-ball/` | ogl@^1.0.11 | A glass ball with a crackling electric rim and glowing dust that swirls with the cursor. | `Components/React-Bits/Animations/crystalized-ball/README.md` |
| Cubes | `Components/React-Bits/Animations/cubes/` | — | A grid of outlined 3D cubes that turn to face the cursor, spin when swept and ripple on click. | `Components/React-Bits/Animations/cubes/README.md` |
| CursorGrid | `Components/React-Bits/Animations/cursor-grid/` | — | A crisp grid whose cells light up and fade behind the cursor, with grid styles, tiles and click pulses. | `Components/React-Bits/Animations/cursor-grid/README.md` |
| DitherVeil | `Components/React-Bits/Animations/dither-veil/` | ogl@^1.0.11 | A 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell. | `Components/React-Bits/Animations/dither-veil/README.md` |
| ElasticMesh | `Components/React-Bits/Animations/elastic-mesh/` | — | Turns text or any logo into a puffy inflated shape you can press, poke and stretch like jelly. | `Components/React-Bits/Animations/elastic-mesh/README.md` |
| ElectricBorder | `Components/React-Bits/Animations/electric-border/` | — | Wraps any element in crackling strands of current that surge near the cursor and leap off in sparks. | `Components/React-Bits/Animations/electric-border/README.md` |
| ElectricLogo | `Components/React-Bits/Animations/electric-logo/` | ogl@^1.0.11 | Turns any logo into a living lightning outline, with arcs that leap off its edges. | `Components/React-Bits/Animations/electric-logo/README.md` |
| FadeContent | `Components/React-Bits/Animations/fade-content/` | gsap@^3.13.0 | Wrapper that fades content in on scroll, plain or out of focus, from washed-out gray, or through grain, mist and pixel blocks. | `Components/React-Bits/Animations/fade-content/README.md` |
| GhostCursor | `Components/React-Bits/Animations/ghost-cursor/` | — | A ghost of glowing smoke that floats after the cursor and curls away as it rises. | `Components/React-Bits/Animations/ghost-cursor/README.md` |
| GlareHover | `Components/React-Bits/Animations/glare-hover/` | — | A glossy light streak that sweeps across any element in the direction the cursor moves. | `Components/React-Bits/Animations/glare-hover/README.md` |
| GlowCursor | `Components/React-Bits/Animations/glow-cursor/` | — | Light that pours from the cursor, drifts softly through the air and cools as it fades. | `Components/React-Bits/Animations/glow-cursor/README.md` |
| GradualBlur | `Components/React-Bits/Animations/gradual-blur/` | — | Progressive edge blur for headers, footers, captions and carousels, with an optional fade to color that hides at the ends of a scroll. | `Components/React-Bits/Animations/gradual-blur/README.md` |
| HalftoneReveal | `Components/React-Bits/Animations/halftone-reveal/` | — | A halftone print of an image whose dots swell into the real photo under the cursor. | `Components/React-Bits/Animations/halftone-reveal/README.md` |
| ImageTrail | `Components/React-Bits/Animations/image-trail/` | gsap@^3.13.0 | Cursor-based image trail with several built-in variants. | `Components/React-Bits/Animations/image-trail/README.md` |
| LaserFlow | `Components/React-Bits/Animations/laser-flow/` | — | A beam of light that splashes onto your content and pours over its corners. | `Components/React-Bits/Animations/laser-flow/README.md` |
| LogoLoop | `Components/React-Bits/Animations/logo-loop/` | — | Continuously looping marquee of brand or tech logos with seamless repeat and hover pause. | `Components/React-Bits/Animations/logo-loop/README.md` |
| Magnet | `Components/React-Bits/Animations/magnet/` | — | Elements magnetically ease toward the cursor then settle back with spring physics. | `Components/React-Bits/Animations/magnet/README.md` |
| MetaBalls | `Components/React-Bits/Animations/meta-balls/` | — | Liquid metaballs that merge, stretch and pinch apart, with a cursor blob that pushes through them. | `Components/React-Bits/Animations/meta-balls/README.md` |
| MetallicPaint | `Components/React-Bits/Animations/metallic-paint/` | — | Liquid chrome that flows over your logo or text, adapted from Paper's Liquid Metal shader. | `Components/React-Bits/Animations/metallic-paint/README.md` |
| NeonLogo | `Components/React-Bits/Animations/neon-logo/` | — | Turns any logo or word into a neon heat map that melts open under the cursor. | `Components/React-Bits/Animations/neon-logo/README.md` |
| Noise | `Components/React-Bits/Animations/noise/` | — | Film grain overlay for photos and pages, from fine 35mm grain to dust, paper and TV static. | `Components/React-Bits/Animations/noise/README.md` |
| OrbitImages | `Components/React-Bits/Animations/orbit-images/` | — | SVG Path customizable orbiting images effect | `Components/React-Bits/Animations/orbit-images/README.md` |
| PixelSwap | `Components/React-Bits/Animations/pixel-swap/` | — | New content builds in pixel by pixel in a springy wave that starts wherever the cursor enters. | `Components/React-Bits/Animations/pixel-swap/README.md` |
| PixelTrail | `Components/React-Bits/Animations/pixel-trail/` | — | Glossy pixels melt into a fluid goo trail behind the cursor, with color shifts and drips. | `Components/React-Bits/Animations/pixel-trail/README.md` |
| PixelTransition | `Components/React-Bits/Animations/pixel-transition/` | — | Retro pixel dissolve that covers a card in solid pixels, swaps the content underneath and clears again. | `Components/React-Bits/Animations/pixel-transition/README.md` |
| Ribbons | `Components/React-Bits/Animations/ribbons/` | — | Springy ribbons that trail the cursor, in lens, comet or even shapes with an optional wave. | `Components/React-Bits/Animations/ribbons/README.md` |
| RippleDistortion | `Components/React-Bits/Animations/ripple-distortion/` | ogl@^1.0.11 | Pointer-driven water displacement that warps content and leaves a decaying wake. | `Components/React-Bits/Animations/ripple-distortion/README.md` |
| ScrollExpand | `Components/React-Bits/Animations/scroll-expand/` | — | A rounded media frame that grows to full bleed as it scrolls through the viewport. | `Components/React-Bits/Animations/scroll-expand/README.md` |
| ShapeBlur | `Components/React-Bits/Animations/shape-blur/` | — | A crisp logo or shape that drifts out of focus under the pointer like a camera lens. | `Components/React-Bits/Animations/shape-blur/README.md` |
| SplashCursor | `Components/React-Bits/Animations/splash-cursor/` | — | A fluid simulation that trails the cursor in swirling ink and bursts into a splash on click. | `Components/React-Bits/Animations/splash-cursor/README.md` |
| StarBorder | `Components/React-Bits/Animations/star-border/` | — | A twinkling star that travels the exact outline of any button, pill or card, trailing light and stardust. | `Components/React-Bits/Animations/star-border/README.md` |
| StickerPeel | `Components/React-Bits/Animations/sticker-peel/` | — | A die-cut sticker you can peel at any edge, drag, throw and swing, in gloss, matte or holographic finishes. | `Components/React-Bits/Animations/sticker-peel/README.md` |
| Strands | `Components/React-Bits/Animations/strands/` | — | Spectral strands that twist inside a frosted glass orb and swell into a smooth bulge where they come together, like the new Siri. | `Components/React-Bits/Animations/strands/README.md` |
| SwarmCursor | `Components/React-Bits/Animations/swarm-cursor/` | — | A liquid swarm of particles that flows after the cursor, curls into eddies and pours around hovered buttons. | `Components/React-Bits/Animations/swarm-cursor/README.md` |
| TargetCursor | `Components/React-Bits/Animations/target-cursor/` | react-dom@^19.0.0 | A reticle cursor whose corner brackets snap around targets, matching their shape. | `Components/React-Bits/Animations/target-cursor/README.md` |

### Components/React-Bits/Components (48 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AccordionGallery | `Components/React-Bits/Components/accordion-gallery/` | gsap@^3.13.0 | Panels expand on hover or focus, revealing parallax imagery and captions. | `Components/React-Bits/Components/accordion-gallery/README.md` |
| AnimatedList | `Components/React-Bits/Components/animated-list/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A scrolling list whose rows spring into view, with a gliding selection and arrow keys. | `Components/React-Bits/Components/animated-list/README.md` |
| BorderGlow | `Components/React-Bits/Components/border-glow/` | — | Glowing mesh-gradient border that follows cursor direction and intensifies near edges. | `Components/React-Bits/Components/border-glow/README.md` |
| BounceCards | `Components/React-Bits/Components/bounce-cards/` | — | A fan of photo cards that bounce in, then spread apart and straighten the one you hover. | `Components/React-Bits/Components/bounce-cards/README.md` |
| BubbleMenu | `Components/React-Bits/Components/bubble-menu/` | gsap@^3.13.0 | Floating circular expanding menu with staggered item reveal. | `Components/React-Bits/Components/bubble-menu/README.md` |
| CardNav | `Components/React-Bits/Components/card-nav/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A navigation bar that springs open into a row of cards, each with its own links. | `Components/React-Bits/Components/card-nav/README.md` |
| CardSwap | `Components/React-Bits/Components/card-swap/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A 3D stack of cards that sends the front card to the back on a timer, or when you fling it. | `Components/React-Bits/Components/card-swap/README.md` |
| Carousel | `Components/React-Bits/Components/carousel/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Swipeable cards for feature tours, stories and galleries, with five transitions and an autoplay timer. | `Components/React-Bits/Components/carousel/README.md` |
| ChromaGrid | `Components/React-Bits/Components/chroma-grid/` | — | A grid of grayscale photo cards where a spotlight follows the cursor and brings back color. | `Components/React-Bits/Components/chroma-grid/README.md` |
| CircularCarousel | `Components/React-Bits/Components/circular-carousel/` | — | A 3D ring of images with bendable cards, momentum drag, snapping and click to focus. | `Components/React-Bits/Components/circular-carousel/README.md` |
| CircularGallery | `Components/React-Bits/Components/circular-gallery/` | — | A curved image gallery you can drag, scroll or tab through, with cards that open to the full image. | `Components/React-Bits/Components/circular-gallery/README.md` |
| Counter | `Components/React-Bits/Components/counter/` | — | An odometer-style number whose digits roll to every new value, with currency, separators and locales. | `Components/React-Bits/Components/counter/README.md` |
| CurvedInput | `Components/React-Bits/Components/curved-input/` | — | Arc-bent input bar with text, caret and submit button all following the curve. | `Components/React-Bits/Components/curved-input/README.md` |
| DecayCard | `Components/React-Bits/Components/decay-card/` | — | An image card that tears and melts as the pointer moves, then pulls itself back together. | `Components/React-Bits/Components/decay-card/README.md` |
| DepthCarousel | `Components/React-Bits/Components/depth-carousel/` | gsap@^3.13.0 | Cards recede into depth on a 3D rail, with drag, keyboard and auto-advance. | `Components/React-Bits/Components/depth-carousel/README.md` |
| Dock | `Components/React-Bits/Components/dock/` | react-dom@^19.0.0 | macOS style dock with smooth magnification, launch bounce, badges and context menus. | `Components/React-Bits/Components/dock/README.md` |
| DomeGallery | `Components/React-Bits/Components/dome-gallery/` | @use-gesture/react@^10.2.27 | Immersive 3D dome gallery projecting images on a hemispheric surface. | `Components/React-Bits/Components/dome-gallery/README.md` |
| DriftWall | `Components/React-Bits/Components/drift-wall/` | — | An endless perspective wall of tiles drifting past, lifting on hover. | `Components/React-Bits/Components/drift-wall/README.md` |
| ElasticSlider | `Components/React-Bits/Components/elastic-slider/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A slider that grows under your cursor and stretches like rubber when pulled past either end, then springs back. | `Components/React-Bits/Components/elastic-slider/README.md` |
| FlexCarousel | `Components/React-Bits/Components/flex-carousel/` | ogl@^1.0.11 | An infinite image row that flows through invisible liquid glass at its edges. | `Components/React-Bits/Components/flex-carousel/README.md` |
| FlowingMenu | `Components/React-Bits/Components/flowing-menu/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A full-height menu with a liquid band that glides between rows and reveals a scrolling marquee of each item. | `Components/React-Bits/Components/flowing-menu/README.md` |
| FluidGlass | `Components/React-Bits/Components/fluid-glass/` | — | A 3D glass object that refracts your headline, image or video, follows the cursor and melts between shapes. | `Components/React-Bits/Components/fluid-glass/README.md` |
| FlyingPosters | `Components/React-Bits/Components/flying-posters/` | — | 3D posters that twist and flip as you scroll or drag through an endless column. | `Components/React-Bits/Components/flying-posters/README.md` |
| Folder | `Components/React-Bits/Components/folder/` | — | Folder that drops its flap open or swings open like a book, with pages you can pick. | `Components/React-Bits/Components/folder/README.md` |
| GlassIcons | `Components/React-Bits/Components/glass-icons/` | — | Liquid glass icons that bend the color behind them, for app grids, docks and social links. | `Components/React-Bits/Components/glass-icons/README.md` |
| GlassSurface | `Components/React-Bits/Components/glass-surface/` | — | Apple-style liquid glass that bends what is behind it, in a rounded panel or any logo shape. | `Components/React-Bits/Components/glass-surface/README.md` |
| GooeyNav | `Components/React-Bits/Components/gooey-nav/` | — | A navigation bar whose active pill breaks into goo that flows over to the item you pick. | `Components/React-Bits/Components/gooey-nav/README.md` |
| HoloCard | `Components/React-Bits/Components/holo-card/` | — | Collectible trading card with a real holographic foil and glitter that sparkles as it tilts. | `Components/React-Bits/Components/holo-card/README.md` |
| InfiniteMenu | `Components/React-Bits/Components/infinite-menu/` | — | A draggable sphere of image tiles that snaps the nearest one forward and shows its title. | `Components/React-Bits/Components/infinite-menu/README.md` |
| InfiniteSpiral | `Components/React-Bits/Components/infinite-spiral/` | — | An endlessly looping 3D helix of images with adjustable motion, depth and spacing. | `Components/React-Bits/Components/infinite-spiral/README.md` |
| Lanyard | `Components/React-Bits/Components/lanyard/` | three@^0.180.0 | Swinging 3D badge on a stretchy woven band that you can drag, throw or click to flip. | `Components/React-Bits/Components/lanyard/README.md` |
| LineSidebar | `Components/React-Bits/Components/line-sidebar/` | — | Static list navigation with a cursor-proximity effect that shifts and highlights nearby items. | `Components/React-Bits/Components/line-sidebar/README.md` |
| MagicBento | `Components/React-Bits/Components/magic-bento/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A bento grid of feature cards with live artwork, edge light that follows the cursor and a click wave. | `Components/React-Bits/Components/magic-bento/README.md` |
| Masonry | `Components/React-Bits/Components/masonry/` | react-dom@^19.0.0, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A masonry gallery that springs into place, reflows as it resizes and opens images in a lightbox. | `Components/React-Bits/Components/masonry/README.md` |
| ModelViewer | `Components/React-Bits/Components/model-viewer/` | @react-three/fiber@^9.3.0, @react-three/drei@^10.7.4, three@^0.180.0 | A product-style 3D model viewer that frames itself and floats over a soft shadow. | `Components/React-Bits/Components/model-viewer/README.md` |
| MorphSlider | `Components/React-Bits/Components/morph-slider/` | ogl@^1.0.11, gsap@^3.13.0 | WebGL slider that melts between images with a displacement transition. | `Components/React-Bits/Components/morph-slider/README.md` |
| OptionWheel | `Components/React-Bits/Components/option-wheel/` | — | Curved option picker that spins with scroll, drag or arrow keys, tilting items away. | `Components/React-Bits/Components/option-wheel/README.md` |
| PillNav | `Components/React-Bits/Components/pill-nav/` | — | A pill navigation bar where a fill rises through each link as its label rolls over, with a sliding active dot. | `Components/React-Bits/Components/pill-nav/README.md` |
| PixelCard | `Components/React-Bits/Components/pixel-card/` | — | A card that fills with twinkling pixels on hover, rippling out from the center or the cursor. | `Components/React-Bits/Components/pixel-card/README.md` |
| ProfileCard | `Components/React-Bits/Components/profile-card/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A framed profile card that tilts toward the cursor, with holographic foil shining through a tiled pattern. | `Components/React-Bits/Components/profile-card/README.md` |
| ReflectiveCard | `Components/React-Bits/Components/reflective-card/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A metal ID card that reflects your camera or a looping video and catches the light as it tilts. | `Components/React-Bits/Components/reflective-card/README.md` |
| ScrollStack | `Components/React-Bits/Components/scroll-stack/` | — | Cards pin and stack as you scroll, settling back into a dimmed deck with smooth, jitter-free motion. | `Components/React-Bits/Components/scroll-stack/README.md` |
| SpecularButton | `Components/React-Bits/Components/specular-button/` | — | Glass button whose edge catches the light, with a highlight that glides toward the cursor. | `Components/React-Bits/Components/specular-button/README.md` |
| SpotlightCard | `Components/React-Bits/Components/spotlight-card/` | — | Card lit by a soft spotlight that follows the pointer, catches its edge and reaches nearby cards. | `Components/React-Bits/Components/spotlight-card/README.md` |
| Stack | `Components/React-Bits/Components/stack/` | motion@^12.23.12 | Pile of cards you can drag, flick or click through, with thrown cards tucking underneath. | `Components/React-Bits/Components/stack/README.md` |
| StaggeredMenu | `Components/React-Bits/Components/staggered-menu/` | gsap@^3.13.0 | Menu with staggered item animations and smooth transitions on open/close. | `Components/React-Bits/Components/staggered-menu/README.md` |
| Stepper | `Components/React-Bits/Components/stepper/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | A multi-step flow with a gliding step indicator, spring transitions and horizontal or vertical layouts. | `Components/React-Bits/Components/stepper/README.md` |
| TiltedCard | `Components/React-Bits/Components/tilted-card/` | — | A 3D card that tilts toward the cursor, with glare, a soft shadow, floating layers and a flip side. | `Components/React-Bits/Components/tilted-card/README.md` |

### Components/React-Bits/Micro (35 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| BellToggle | `Components/React-Bits/Micro/bell-toggle/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Pill toggle where a press rings the bell, crossfades the label and unfurls the pill. | `Components/React-Bits/Micro/bell-toggle/README.md` |
| BranchedMenu | `Components/React-Bits/Micro/branched-menu/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Collapsible menu that branches each section from a trunk and traces a line to your pick. | `Components/React-Bits/Micro/branched-menu/README.md` |
| CallChip | `Components/React-Bits/Micro/call-chip/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red. | `Components/React-Bits/Micro/call-chip/README.md` |
| CodeSlots | `Components/React-Bits/Micro/code-slots/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | One-time code input whose digits spring into their slots, with paste and SMS autofill. | `Components/React-Bits/Micro/code-slots/README.md` |
| CometDial | `Components/React-Bits/Micro/comet-dial/` | motion@^12.23.12 | Tick-ring dial you flick by angle, with a comet that streaks behind the lit head. | `Components/React-Bits/Micro/comet-dial/README.md` |
| DodgeField | `Components/React-Bits/Micro/dodge-field/` | motion@^12.23.12 | Wrapper that makes any child dodge the pointer until it relents and glides home. | `Components/React-Bits/Micro/dodge-field/README.md` |
| FlipCard | `Components/React-Bits/Micro/flip-card/` | motion@^12.23.12 | Two-faced card that flips in 3D on a click, drag or flick and settles on a spring. | `Components/React-Bits/Micro/flip-card/README.md` |
| FlyingButton | `Components/React-Bits/Micro/flying-button/` | — | Button that fires its thrusters on hover, lifts off on a WebGL smoke plume and lands back in its own cloud. | `Components/React-Bits/Micro/flying-button/README.md` |
| FolderFloat | `Components/React-Bits/Micro/folder-float/` | matter-js@^0.20.0 | Folder whose notes spring out into a floating cloud when it opens on hover or press. | `Components/React-Bits/Micro/folder-float/README.md` |
| FuseButton | `Components/React-Bits/Micro/fuse-button/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Action button whose done state carries an undo on a burning fuse. | `Components/React-Bits/Micro/fuse-button/README.md` |
| GlideSelect | `Components/React-Bits/Micro/glide-select/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Select chip whose menu pops from its corner and whose highlight glides between rows. | `Components/React-Bits/Micro/glide-select/README.md` |
| HoldButton | `Components/React-Bits/Micro/hold-button/` | — | Hold-to-confirm button whose liquid fill rises while pressed and snaps back if you let go. | `Components/React-Bits/Micro/hold-button/README.md` |
| JellyRadio | `Components/React-Bits/Micro/jelly-radio/` | motion@^12.23.12 | Radio group of chips where the chosen one swells and barges its neighbours outward. | `Components/React-Bits/Micro/jelly-radio/README.md` |
| LatticeLoader | `Components/React-Bits/Micro/lattice-loader/` | — | Agent status row with a lattice of cells that brighten in a wave beside a live stopwatch. | `Components/React-Bits/Micro/lattice-loader/README.md` |
| PaperCrumple | `Components/React-Bits/Micro/paper-crumple/` | three@^0.180.0 | An image that crumples into a textured 3D sheet while you hold and drag it. | `Components/React-Bits/Micro/paper-crumple/README.md` |
| PeekRating | `Components/React-Bits/Micro/peek-rating/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Star rating that lifts a wave of stars up to the pointer, then commits with a pop on click. | `Components/React-Bits/Micro/peek-rating/README.md` |
| PromptBar | `Components/React-Bits/Micro/prompt-bar/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Chat composer with @ sources, / commands, a model picker, dictation and attachments. | `Components/React-Bits/Micro/prompt-bar/README.md` |
| PulseHeart | `Components/React-Bits/Micro/pulse-heart/` | @hugeicons/core-free-icons@^4.3.3 | Like button that contracts to a dot, flips colour and pulses back as the count ticks over. | `Components/React-Bits/Micro/pulse-heart/README.md` |
| RefineFrame | `Components/React-Bits/Micro/refine-frame/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Media frame that steps an image through generation stages without any layout shift. | `Components/React-Bits/Micro/refine-frame/README.md` |
| RubberSegment | `Components/React-Bits/Micro/rubber-segment/` | motion@^12.23.12 | Segmented control whose rubber thumb stretches across the gap and squashes into place. | `Components/React-Bits/Micro/rubber-segment/README.md` |
| ScrubField | `Components/React-Bits/Micro/scrub-field/` | motion@^12.23.12 | Number chip you drag to scrub, with rubber-band limits and click to type. | `Components/React-Bits/Micro/scrub-field/README.md` |
| Shredder | `Components/React-Bits/Micro/shredder/` | react-dom@^19.0.0 | A list with a paper shredder at the bottom that cuts dragged rows into curling strips. | `Components/React-Bits/Micro/shredder/README.md` |
| SlideCommit | `Components/React-Bits/Micro/slide-commit/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Slide-to-confirm handle that spins while your action runs and unfurls into a done pill. | `Components/React-Bits/Micro/slide-commit/README.md` |
| SlingButton | `Components/React-Bits/Micro/sling-button/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Send button you pull back like a slingshot and release to fire. | `Components/React-Bits/Micro/sling-button/README.md` |
| SloshGauge | `Components/React-Bits/Micro/slosh-gauge/` | — | Tank gauge whose liquid chases the value, tilts as it moves and splashes when it fills. | `Components/React-Bits/Micro/slosh-gauge/README.md` |
| SpringCheck | `Components/React-Bits/Micro/spring-check/` | motion@^12.23.12, @hugeicons/core-free-icons@^4.3.3 | Checkbox row where one spring fills the box, draws the tick and strikes through the label. | `Components/React-Bits/Micro/spring-check/README.md` |
| SquishSwitch | `Components/React-Bits/Micro/squish-switch/` | motion@^12.23.12 | Switch whose thumb stretches with speed and squashes against the end when you flick it. | `Components/React-Bits/Micro/squish-switch/README.md` |
| StatusMark | `Components/React-Bits/Micro/status-mark/` | motion@^12.23.12 | Agent task status glyph that morphs from an idle ring to a progress arc, then a check. | `Components/React-Bits/Micro/status-mark/README.md` |
| SwipeRow | `Components/React-Bits/Micro/swipe-row/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | List row that swipes open to reveal actions and deletes on a full swipe. | `Components/React-Bits/Micro/swipe-row/README.md` |
| SwipeToast | `Components/React-Bits/Micro/swipe-toast/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Toast that swipes down to dismiss and burns a thin fuse for its remaining time. | `Components/React-Bits/Micro/swipe-toast/README.md` |
| TearTicket | `Components/React-Bits/Micro/tear-ticket/` | motion@^12.23.12 | Ticket whose perforated stub tears off by hand, fibre by fibre, and drops away. | `Components/React-Bits/Micro/tear-ticket/README.md` |
| ThoughtLine | `Components/React-Bits/Micro/thought-line/` | motion@^12.23.12, @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Reasoning trace header with a live clock that folds its steps into one line when done. | `Components/React-Bits/Micro/thought-line/README.md` |
| VoicePill | `Components/React-Bits/Micro/voice-pill/` | @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3 | Mic button that swells into a capsule of live equalizer bars and a timer while recording. | `Components/React-Bits/Micro/voice-pill/README.md` |
| WakeSlider | `Components/React-Bits/Micro/wake-slider/` | motion@^12.23.12 | Thumbless range slider of thin bars where drag speed raises a wake behind the handle. | `Components/React-Bits/Micro/wake-slider/README.md` |
| WarmTooltip | `Components/React-Bits/Micro/warm-tooltip/` | react-dom@^19.0.0, motion@^12.23.12 | Tooltip group where the first label waits, then its siblings open instantly while warm. | `Components/React-Bits/Micro/warm-tooltip/README.md` |

### Components/React-Bits/Backgrounds (68 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| AcidSquares | `Components/React-Bits/Backgrounds/acid-squares/` | — | A rolling field of glossy squares that ripples under two drifting colored lights. | `Components/React-Bits/Backgrounds/acid-squares/README.md` |
| AeroShards | `Components/React-Bits/Backgrounds/aero-shards/` | vgpu@^0.3.1 | Silk ribbons of thick glass shards streaming on layered depths among survey markers, catching light along their edges. | `Components/React-Bits/Backgrounds/aero-shards/README.md` |
| Antigravity | `Components/React-Bits/Backgrounds/antigravity/` | — | A field of particles that lifts into a glowing ring around the cursor and bursts outward on click. | `Components/React-Bits/Backgrounds/antigravity/README.md` |
| Aurora | `Components/React-Bits/Backgrounds/aurora/` | — | A soft, calm aurora that flows across the top of the page and drifts toward the cursor. | `Components/React-Bits/Backgrounds/aurora/README.md` |
| Balatro | `Components/React-Bits/Backgrounds/balatro/` | — | The swirling Balatro paint shader, with crisp pixels, a cursor that stirs the paint and click whirlpools. | `Components/React-Bits/Backgrounds/balatro/README.md` |
| Ballpit | `Components/React-Bits/Backgrounds/ballpit/` | — | A soft-lit pit of physics balls you can shove with the cursor, grab, throw and blast apart. | `Components/React-Bits/Backgrounds/ballpit/README.md` |
| Beams | `Components/React-Bits/Backgrounds/beams/` | — | Glossy ribbons that ripple in the dark and catch the light, which follows your cursor. | `Components/React-Bits/Backgrounds/beams/README.md` |
| ColorBends | `Components/React-Bits/Backgrounds/color-bends/` | three@^0.180.0 | Vibrant color bends with smooth flowing animation. | `Components/React-Bits/Backgrounds/color-bends/README.md` |
| CRTWarp | `Components/React-Bits/Backgrounds/crt-warp/` | — | A blocky plasma glowing on a curved CRT, with real scanlines, a phosphor mask, afterglow and a power-on intro. | `Components/React-Bits/Backgrounds/crt-warp/README.md` |
| DarkVeil | `Components/React-Bits/Backgrounds/dark-veil/` | — | A silky veil of light that drifts in the dark and bends around the cursor. | `Components/React-Bits/Backgrounds/dark-veil/README.md` |
| Dither | `Components/React-Bits/Backgrounds/dither/` | — | Retro dithered waves with Bayer, halftone, line and noise patterns, palettes and cursor trails. | `Components/React-Bits/Backgrounds/dither/README.md` |
| DotField | `Components/React-Bits/Backgrounds/dot-field/` | — | A gradient dot field seen through a lens that follows the cursor, magnifying, pinching or swirling the dots. | `Components/React-Bits/Backgrounds/dot-field/README.md` |
| DotGrid | `Components/React-Bits/Backgrounds/dot-grid/` | — | A springy dot grid that the cursor flicks and drags through like jelly, with click shockwaves. | `Components/React-Bits/Backgrounds/dot-grid/README.md` |
| EvilEye | `Components/React-Bits/Backgrounds/evil-eye/` | ogl@^1.0.11 | Procedural evil eye shader with animated iris, slit pupil, and fiery outer glow. | `Components/React-Bits/Backgrounds/evil-eye/README.md` |
| FaultyTerminal | `Components/React-Bits/Backgrounds/faulty-terminal/` | — | A flickering CRT terminal of glowing glyphs, with phosphor trails under the cursor and glitches on click. | `Components/React-Bits/Backgrounds/faulty-terminal/README.md` |
| Ferrofluid | `Components/React-Bits/Backgrounds/ferrofluid/` | — | A glossy sea of magnetic fluid where swells of spikes roll in and the cursor raises a crown. | `Components/React-Bits/Backgrounds/ferrofluid/README.md` |
| FloatingLines | `Components/React-Bits/Backgrounds/floating-lines/` | — | Ribbons of fine glowing lines that drift in waves, part around the cursor and curl when clicked. | `Components/React-Bits/Backgrounds/floating-lines/README.md` |
| FluxLines | `Components/React-Bits/Backgrounds/flux-lines/` | — | Glowing flux lines tracing a churning magnetic fluid. The cursor magnet reveals and curls them. | `Components/React-Bits/Backgrounds/flux-lines/README.md` |
| Galaxy | `Components/React-Bits/Backgrounds/galaxy/` | — | Endless flight through a twinkling starfield with warp jumps, cursor repulsion and star palettes. | `Components/React-Bits/Backgrounds/galaxy/README.md` |
| GhostFibers | `Components/React-Bits/Backgrounds/ghost-fibers/` | — | Layered ribbons of fine glowing fibers that twist, fold and drift through soft depth of field. | `Components/React-Bits/Backgrounds/ghost-fibers/README.md` |
| GradientASCII | `Components/React-Bits/Backgrounds/gradient-ascii/` | — | Soft gradient glows drawn in ASCII characters that scramble under the cursor. | `Components/React-Bits/Backgrounds/gradient-ascii/README.md` |
| GradientBlinds | `Components/React-Bits/Backgrounds/gradient-blinds/` | — | Satin gradient blinds lit by a spotlight that follows the cursor, swaying and turning toward the light. | `Components/React-Bits/Backgrounds/gradient-blinds/README.md` |
| GradientWaves | `Components/React-Bits/Backgrounds/gradient-waves/` | — | Lit satin waves rolling in from a hazy horizon, with a light that follows the cursor and swells on click. | `Components/React-Bits/Backgrounds/gradient-waves/README.md` |
| Grainient | `Components/React-Bits/Backgrounds/grainient/` | — | Flowing grainy gradients you can stir with the cursor. | `Components/React-Bits/Backgrounds/grainient/README.md` |
| GridDistortion | `Components/React-Bits/Backgrounds/grid-distortion/` | — | Image background that breaks into a grid of blocks under the cursor and settles back into place. | `Components/React-Bits/Backgrounds/grid-distortion/README.md` |
| GridMotion | `Components/React-Bits/Backgrounds/grid-motion/` | — | A tilted wall of drifting tiles that slides with the pointer and lights up where it rests. | `Components/React-Bits/Backgrounds/grid-motion/README.md` |
| GridScan | `Components/React-Bits/Backgrounds/grid-scan/` | — | A 3D grid room swept by a scanning light that follows your view. | `Components/React-Bits/Backgrounds/grid-scan/README.md` |
| Heatwave | `Components/React-Bits/Backgrounds/heatwave/` | — | Arcs of heat that rise from a single point, warm up around the cursor and send a heat wave out on click. | `Components/React-Bits/Backgrounds/heatwave/README.md` |
| HoloMosaic | `Components/React-Bits/Backgrounds/holo-mosaic/` | — | Holographic tiles that split light into sweeping color as it moves, with glitter, a flip-in intro and click waves. | `Components/React-Bits/Backgrounds/holo-mosaic/README.md` |
| Hyperspeed | `Components/React-Bits/Backgrounds/hyperspeed/` | three@^0.180.0 | Night highway of glowing light trails on a winding road that warps into hyperspace while you hold. | `Components/React-Bits/Backgrounds/hyperspeed/README.md` |
| Iridescence | `Components/React-Bits/Backgrounds/iridescence/` | — | Liquid iridescent surface with shifting folds that you can stir with the cursor. | `Components/React-Bits/Backgrounds/iridescence/README.md` |
| LetterGlitch | `Components/React-Bits/Backgrounds/letter-glitch/` | — | A calm field of letters that flicker, scramble and glitch in color, stirred by the cursor and torn by clicks. | `Components/React-Bits/Backgrounds/letter-glitch/README.md` |
| LightPillar | `Components/React-Bits/Backgrounds/light-pillar/` | — | A swirling pillar of light that ignites on load, leans toward the cursor and surges on click. | `Components/React-Bits/Backgrounds/light-pillar/README.md` |
| LightRays | `Components/React-Bits/Backgrounds/light-rays/` | — | Volumetric light rays from any edge, with source glow and haze. The cursor steers the beam and casts a shadow. | `Components/React-Bits/Backgrounds/light-rays/README.md` |
| LightTunnel | `Components/React-Bits/Backgrounds/light-tunnel/` | — | A swirling fibre-optic tunnel where comets of light race into depth, steered by the cursor. | `Components/React-Bits/Backgrounds/light-tunnel/README.md` |
| Lightfall | `Components/React-Bits/Backgrounds/lightfall/` | — | Streaks of light falling down a curved tunnel, bending around the cursor and stretching into warp trails on hold. | `Components/React-Bits/Backgrounds/lightfall/README.md` |
| Lightning | `Components/React-Bits/Backgrounds/lightning/` | — | Crackling, branching lightning that bends toward the cursor and strikes wherever you click. | `Components/React-Bits/Backgrounds/lightning/README.md` |
| LineSpiral | `Components/React-Bits/Backgrounds/line-spiral/` | — | Glowing lines that spiral down an endless 3D tunnel, brighten around the cursor and send a wave of light on click. | `Components/React-Bits/Backgrounds/line-spiral/README.md` |
| LineWaves | `Components/React-Bits/Backgrounds/line-waves/` | — | Fine lines that flow in silky waves while a band of light drifts through them. | `Components/React-Bits/Backgrounds/line-waves/README.md` |
| LiquidChrome | `Components/React-Bits/Backgrounds/liquid-chrome/` | — | Soft ribbons of liquid chrome that swirl through a dark pool, ripple under the cursor and catch the light as it moves. | `Components/React-Bits/Backgrounds/liquid-chrome/README.md` |
| LiquidEther | `Components/React-Bits/Backgrounds/liquid-ether/` | — | A glowing liquid that swirls under the cursor, colored by how fast it flows. | `Components/React-Bits/Backgrounds/liquid-ether/README.md` |
| MagicRings | `Components/React-Bits/Backgrounds/magic-rings/` | — | Glowing rings that pulse outward in a wave, swell toward the cursor and flare on click. | `Components/React-Bits/Backgrounds/magic-rings/README.md` |
| MagnetLines | `Components/React-Bits/Backgrounds/magnet-lines/` | — | A field of magnetic lines that swing toward the cursor, ripple outward and spin with every click. | `Components/React-Bits/Backgrounds/magnet-lines/README.md` |
| MicroSlats | `Components/React-Bits/Backgrounds/micro-slats/` | ogl@^1.0.11 | A wall of tiny slats that becomes a rolling sea in perspective, with glinting crests. | `Components/React-Bits/Backgrounds/micro-slats/README.md` |
| MoltenMetal | `Components/React-Bits/Backgrounds/molten-metal/` | — | Swirling caustic filaments with white-hot cores that heat up under the cursor and flare on click. | `Components/React-Bits/Backgrounds/molten-metal/README.md` |
| NeonGlyphs | `Components/React-Bits/Backgrounds/neon-glyphs/` | — | A deep field of glowing neon glyphs floating through a 3D plane, with bloom and a color-split edge fade. | `Components/React-Bits/Backgrounds/neon-glyphs/README.md` |
| Orb | `Components/React-Bits/Backgrounds/orb/` | — | A glowing ring of swirling color that breathes, trails an orbiting light and reaches toward the cursor. | `Components/React-Bits/Backgrounds/orb/README.md` |
| Particles | `Components/React-Bits/Backgrounds/particles/` | — | A drifting 3D field of particles with glow, twinkle, constellation lines and cursor interaction. | `Components/React-Bits/Backgrounds/particles/README.md` |
| PatternWaves | `Components/React-Bits/Backgrounds/pattern-waves/` | ogl@^1.0.11 | A lit halftone surface of dots, lines or glyphs that moves like draped silk. | `Components/React-Bits/Backgrounds/pattern-waves/README.md` |
| PixelBlast | `Components/React-Bits/Backgrounds/pixel-blast/` | — | Dithered pixel clouds that drift, shimmer and light up under the cursor, with ripples, shapes and a perspective floor. | `Components/React-Bits/Backgrounds/pixel-blast/README.md` |
| PixelSnow | `Components/React-Bits/Backgrounds/pixel-snow/` | — | Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor. | `Components/React-Bits/Backgrounds/pixel-snow/README.md` |
| Plasma | `Components/React-Bits/Backgrounds/plasma/` | — | Folds of satin light twisting slowly through the dark, turning to follow the cursor. | `Components/React-Bits/Backgrounds/plasma/README.md` |
| PlasmaWave | `Components/React-Bits/Backgrounds/plasma-wave/` | — | Two ribbons of plasma curling through each other, with soft glow and white-hot cores. | `Components/React-Bits/Backgrounds/plasma-wave/README.md` |
| Prism | `Components/React-Bits/Backgrounds/prism/` | — | Rotating prism of glowing spectral light with configurable shape, colors and motion. | `Components/React-Bits/Backgrounds/prism/README.md` |
| PrismaticBurst | `Components/React-Bits/Backgrounds/prismatic-burst/` | — | A burst of prismatic light rays that leans toward the cursor and sends a wave of light outward on click. | `Components/React-Bits/Backgrounds/prismatic-burst/README.md` |
| Radar | `Components/React-Bits/Backgrounds/radar/` | — | A radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts. | `Components/React-Bits/Backgrounds/radar/README.md` |
| RippleGrid | `Components/React-Bits/Backgrounds/ripple-grid/` | — | A crisp grid that ripples like water, bending and lighting up as waves pass through it. | `Components/React-Bits/Backgrounds/ripple-grid/README.md` |
| Scanner | `Components/React-Bits/Backgrounds/scanner/` | — | Glowing interference lines swept by a scan beam, with a CRT finish, cursor lensing and click pings. | `Components/React-Bits/Backgrounds/scanner/README.md` |
| ShapeGrid | `Components/React-Bits/Backgrounds/shape-grid/` | — | A drifting grid of shapes that lights up under the cursor, with perspective tilt and rainbow trails. | `Components/React-Bits/Backgrounds/shape-grid/README.md` |
| ShapeWaves | `Components/React-Bits/Backgrounds/shape-waves/` | vgpu@^0.3.1 | A field of triangles, circles and squares that brighten and grow along rolling waves. | `Components/React-Bits/Backgrounds/shape-waves/README.md` |
| SideRays | `Components/React-Bits/Backgrounds/side-rays/` | — | Shafts of light that fan in from a corner or side, shimmer slowly and lean toward the cursor. | `Components/React-Bits/Backgrounds/side-rays/README.md` |
| Silk | `Components/React-Bits/Backgrounds/silk/` | — | Flowing satin folds with glossy highlights that turn toward the cursor and ripple on click. | `Components/React-Bits/Backgrounds/silk/README.md` |
| SlicedWaves | `Components/React-Bits/Backgrounds/sliced-waves/` | — | Waves of colored light sliced into glowing bars, seen in depth with a focus that follows the cursor. | `Components/React-Bits/Backgrounds/sliced-waves/README.md` |
| SoftAurora | `Components/React-Bits/Backgrounds/soft-aurora/` | — | Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes. | `Components/React-Bits/Backgrounds/soft-aurora/README.md` |
| Threads | `Components/React-Bits/Backgrounds/threads/` | — | Flowing threads that fray apart and part around the cursor, from fine silk to contour lines. | `Components/React-Bits/Backgrounds/threads/README.md` |
| Topography | `Components/React-Bits/Backgrounds/topography/` | — | A 3D landscape drawn in glowing contour lines that rises under the cursor, with light pulses on click. | `Components/React-Bits/Backgrounds/topography/README.md` |
| Waves | `Components/React-Bits/Backgrounds/waves/` | — | Dense flowing lines that sway like silk, bend around the cursor and spring back into place. | `Components/React-Bits/Backgrounds/waves/README.md` |
| WebThreads | `Components/React-Bits/Backgrounds/web-threads/` | — | Glowing threads woven through luminous pinch points that light up under the cursor and carry light on click. | `Components/React-Bits/Backgrounds/web-threads/README.md` |

### Components/React-Bits/Sounds (201 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| SoundAdvance | `Components/React-Bits/Sounds/sound-advance/` | — | A light step up for next and forward. | `Components/React-Bits/Sounds/sound-advance/README.md` |
| SoundAnvil | `Components/React-Bits/Sounds/sound-anvil/` | — | A resonant metallic hit with a ringing tail. | `Components/React-Bits/Sounds/sound-anvil/README.md` |
| SoundAppear | `Components/React-Bits/Sounds/sound-appear/` | — | A soft pop for text popping in. | `Components/React-Bits/Sounds/sound-appear/README.md` |
| SoundArrive | `Components/React-Bits/Sounds/sound-arrive/` | — | A soft vibraphone two-tone for someone joining. | `Components/React-Bits/Sounds/sound-arrive/README.md` |
| SoundAscent | `Components/React-Bits/Sounds/sound-ascent/` | — | A soft four second rise of air and warm tone. | `Components/React-Bits/Sounds/sound-ascent/README.md` |
| SoundAurora | `Components/React-Bits/Sounds/sound-aurora/` | — | A bright, glittering rise of high tones. | `Components/React-Bits/Sounds/sound-aurora/README.md` |
| SoundBackdraft | `Components/React-Bits/Sounds/sound-backdraft/` | — | A reversed whoosh that sucks into the cut. | `Components/React-Bits/Sounds/sound-backdraft/README.md` |
| SoundBalloon | `Components/React-Bits/Sounds/sound-balloon/` | — | A soft balloon pop without the harshness. | `Components/React-Bits/Sounds/sound-balloon/README.md` |
| SoundBanner | `Components/React-Bits/Sounds/sound-banner/` | — | A clean sweep and click for lower thirds. | `Components/React-Bits/Sounds/sound-banner/README.md` |
| SoundBead | `Components/React-Bits/Sounds/sound-bead/` | — | A small, glassy ping for picking an item. | `Components/React-Bits/Sounds/sound-bead/README.md` |
| SoundBitflip | `Components/React-Bits/Sounds/sound-bitflip/` | — | A short digital stutter. | `Components/React-Bits/Sounds/sound-bitflip/README.md` |
| SoundBloom | `Components/React-Bits/Sounds/sound-bloom/` | — | Two warm notes that rise into a success. | `Components/React-Bits/Sounds/sound-bloom/README.md` |
| SoundBlop | `Components/React-Bits/Sounds/sound-blop/` | — | A round mouth pop for playful motion graphics. | `Components/React-Bits/Sounds/sound-blop/README.md` |
| SoundBoop | `Components/React-Bits/Sounds/sound-boop/` | — | A playful, rubbery pop for friendly buttons. | `Components/React-Bits/Sounds/sound-boop/README.md` |
| SoundBraam | `Components/React-Bits/Sounds/sound-braam/` | — | A huge low brass-like blast for trailers. | `Components/React-Bits/Sounds/sound-braam/README.md` |
| SoundBreeze | `Components/React-Bits/Sounds/sound-breeze/` | — | A soft rise for opening a sheet or modal. | `Components/React-Bits/Sounds/sound-breeze/README.md` |
| SoundBubble | `Components/React-Bits/Sounds/sound-bubble/` | — | Two round notes for a message in an open chat. | `Components/React-Bits/Sounds/sound-bubble/README.md` |
| SoundBurble | `Components/React-Bits/Sounds/sound-burble/` | — | A string of bubbles rising. | `Components/React-Bits/Sounds/sound-burble/README.md` |
| SoundCallout | `Components/React-Bits/Sounds/sound-callout/` | — | A clear rising pair when you are mentioned. | `Components/React-Bits/Sounds/sound-callout/README.md` |
| SoundCalm | `Components/React-Bits/Sounds/sound-calm/` | — | A warm, quiet pad for calm scenes. | `Components/React-Bits/Sounds/sound-calm/README.md` |
| SoundCaption | `Components/React-Bits/Sounds/sound-caption/` | — | Real key clicks for type-on titles. | `Components/React-Bits/Sounds/sound-caption/README.md` |
| SoundCheck | `Components/React-Bits/Sounds/sound-check/` | — | A light wooden tock for checkboxes. | `Components/React-Bits/Sounds/sound-check/README.md` |
| SoundChiclet | `Components/React-Bits/Sounds/sound-chiclet/` | — | Light, low-profile key taps like a modern laptop. | `Components/React-Bits/Sounds/sound-chiclet/README.md` |
| SoundChime | `Components/React-Bits/Sounds/sound-chime/` | — | Three soft bells for a new notification. | `Components/React-Bits/Sounds/sound-chime/README.md` |
| SoundCircuit | `Components/React-Bits/Sounds/sound-circuit/` | — | A clean electronic logo sting. | `Components/React-Bits/Sounds/sound-circuit/README.md` |
| SoundClasp | `Components/React-Bits/Sounds/sound-clasp/` | — | A soft two step click that turns a switch on. | `Components/React-Bits/Sounds/sound-clasp/README.md` |
| SoundClockwork | `Components/React-Bits/Sounds/sound-clockwork/` | — | A steady clock tick that builds unease. | `Components/React-Bits/Sounds/sound-clockwork/README.md` |
| SoundCoin | `Components/React-Bits/Sounds/sound-coin/` | — | A bright two-note coin for rewards. | `Components/React-Bits/Sounds/sound-coin/README.md` |
| SoundConfetti | `Components/React-Bits/Sounds/sound-confetti/` | — | A soft pop and a shower of sparkles for celebrations. | `Components/React-Bits/Sounds/sound-confetti/README.md` |
| SoundCork | `Components/React-Bits/Sounds/sound-cork/` | — | A round cork pop with a little fizz. | `Components/React-Bits/Sounds/sound-cork/README.md` |
| SoundCorrupt | `Components/React-Bits/Sounds/sound-corrupt/` | — | A crunchy digital error hit. | `Components/React-Bits/Sounds/sound-corrupt/README.md` |
| SoundCountdown | `Components/React-Bits/Sounds/sound-countdown/` | — | Three beeps and a go. | `Components/React-Bits/Sounds/sound-countdown/README.md` |
| SoundCounter | `Components/React-Bits/Sounds/sound-counter/` | — | Fast rising ticks for counting numbers. | `Components/React-Bits/Sounds/sound-counter/README.md` |
| SoundCrest | `Components/React-Bits/Sounds/sound-crest/` | — | A brighter four note lift for bigger wins. | `Components/React-Bits/Sounds/sound-crest/README.md` |
| SoundCrystal | `Components/React-Bits/Sounds/sound-crystal/` | — | A clear glassy impact with a shimmering tail. | `Components/React-Bits/Sounds/sound-crystal/README.md` |
| SoundCue | `Components/React-Bits/Sounds/sound-cue/` | — | A gentle three-note rise for upcoming events. | `Components/React-Bits/Sounds/sound-cue/README.md` |
| SoundCushion | `Components/React-Bits/Sounds/sound-cushion/` | — | A muffled, padded thump for gentle cuts. | `Components/React-Bits/Sounds/sound-cushion/README.md` |
| SoundData | `Components/React-Bits/Sounds/sound-data/` | — | A quick chirp of digital data. | `Components/React-Bits/Sounds/sound-data/README.md` |
| SoundDawn | `Components/React-Bits/Sounds/sound-dawn/` | — | A rising glow for power on and connect. | `Components/React-Bits/Sounds/sound-dawn/README.md` |
| SoundDaylight | `Components/React-Bits/Sounds/sound-daylight/` | — | A bright little rise for switching to light mode. | `Components/React-Bits/Sounds/sound-daylight/README.md` |
| SoundDeep | `Components/React-Bits/Sounds/sound-deep/` | — | A muffled underwater drone with a few bubbles. | `Components/React-Bits/Sounds/sound-deep/README.md` |
| SoundDescent | `Components/React-Bits/Sounds/sound-descent/` | — | A falling noise sweep that settles the energy. | `Components/React-Bits/Sounds/sound-descent/README.md` |
| SoundDew | `Components/React-Bits/Sounds/sound-dew/` | — | A round, liquid pop that lifts as it lands. | `Components/React-Bits/Sounds/sound-dew/README.md` |
| SoundDing | `Components/React-Bits/Sounds/sound-ding/` | — | A clean bell ding for highlights. | `Components/React-Bits/Sounds/sound-ding/README.md` |
| SoundDip | `Components/React-Bits/Sounds/sound-dip/` | — | A quick half second drop for beat cuts. | `Components/React-Bits/Sounds/sound-dip/README.md` |
| SoundDispatch | `Components/React-Bits/Sounds/sound-dispatch/` | — | A quick airy lift for sending a message. | `Components/React-Bits/Sounds/sound-dispatch/README.md` |
| SoundDissolve | `Components/React-Bits/Sounds/sound-dissolve/` | — | A soft granular shimmer for fading between scenes. | `Components/React-Bits/Sounds/sound-dissolve/README.md` |
| SoundDistant | `Components/React-Bits/Sounds/sound-distant/` | — | A far-off boom with a long echo. | `Components/React-Bits/Sounds/sound-distant/README.md` |
| SoundDive | `Components/React-Bits/Sounds/sound-dive/` | — | A quick dip for drilling into a folder. | `Components/React-Bits/Sounds/sound-dive/README.md` |
| SoundDot | `Components/React-Bits/Sounds/sound-dot/` | — | A pure, minimal tone for radio buttons. | `Components/React-Bits/Sounds/sound-dot/README.md` |
| SoundDownlink | `Components/React-Bits/Sounds/sound-downlink/` | — | A falling breath that lands softly when a download finishes. | `Components/React-Bits/Sounds/sound-downlink/README.md` |
| SoundDrawer | `Components/React-Bits/Sounds/sound-drawer/` | — | A sliding glide that lands with a soft stop. | `Components/React-Bits/Sounds/sound-drawer/README.md` |
| SoundDread | `Components/React-Bits/Sounds/sound-dread/` | — | A slow, swelling dark breath. | `Components/React-Bits/Sounds/sound-dread/README.md` |
| SoundDrift | `Components/React-Bits/Sounds/sound-drift/` | — | A slow, airy pass with a gentle tail. | `Components/React-Bits/Sounds/sound-drift/README.md` |
| SoundDrizzle | `Components/React-Bits/Sounds/sound-drizzle/` | — | Soft rain on glass. | `Components/React-Bits/Sounds/sound-drizzle/README.md` |
| SoundDusk | `Components/React-Bits/Sounds/sound-dusk/` | — | A falling fade for power off and disconnect. | `Components/React-Bits/Sounds/sound-dusk/README.md` |
| SoundEllipsis | `Components/React-Bits/Sounds/sound-ellipsis/` | — | Three faint dots for someone typing. | `Components/React-Bits/Sounds/sound-ellipsis/README.md` |
| SoundEmber | `Components/React-Bits/Sounds/sound-ember/` | — | A dim, flickering tone for low battery. | `Components/React-Bits/Sounds/sound-ember/README.md` |
| SoundEmblem | `Components/React-Bits/Sounds/sound-emblem/` | — | A minimal piano-like sting for logos. | `Components/React-Bits/Sounds/sound-emblem/README.md` |
| SoundEngine | `Components/React-Bits/Sounds/sound-engine/` | — | The tiny Web Audio engine that renders and plays React Bits sounds, with a useSound hook. | `Components/React-Bits/Sounds/sound-engine/README.md` |
| SoundEnigma | `Components/React-Bits/Sounds/sound-enigma/` | — | A curious, unresolved sting. | `Components/React-Bits/Sounds/sound-enigma/README.md` |
| SoundEnter | `Components/React-Bits/Sounds/sound-enter/` | — | A real key press that lands with a soft confirm. | `Components/React-Bits/Sounds/sound-enter/README.md` |
| SoundErase | `Components/React-Bits/Sounds/sound-erase/` | — | A softer key with a little sweep, for delete and backspace. | `Components/React-Bits/Sounds/sound-erase/README.md` |
| SoundExhale | `Components/React-Bits/Sounds/sound-exhale/` | — | A gentle breath out after the cut. | `Components/React-Bits/Sounds/sound-exhale/README.md` |
| SoundFall | `Components/React-Bits/Sounds/sound-fall/` | — | A falling tone and air for exits. | `Components/React-Bits/Sounds/sound-fall/README.md` |
| SoundFelt | `Components/React-Bits/Sounds/sound-felt/` | — | A muted, padded press for quiet buttons. | `Components/React-Bits/Sounds/sound-felt/README.md` |
| SoundFill | `Components/React-Bits/Sounds/sound-fill/` | — | A smooth rising tick for accepting a suggestion. | `Components/React-Bits/Sounds/sound-fill/README.md` |
| SoundFinale | `Components/React-Bits/Sounds/sound-finale/` | — | A warm, resolving chord to end a video. | `Components/React-Bits/Sounds/sound-finale/README.md` |
| SoundFizz | `Components/React-Bits/Sounds/sound-fizz/` | — | A cluster of tiny bubbles. | `Components/React-Bits/Sounds/sound-fizz/README.md` |
| SoundFlick | `Components/React-Bits/Sounds/sound-flick/` | — | A very short flick for swipe to dismiss. | `Components/React-Bits/Sounds/sound-flick/README.md` |
| SoundFocus | `Components/React-Bits/Sounds/sound-focus/` | — | A camera focus whir and confirm beeps for emphasis. | `Components/React-Bits/Sounds/sound-focus/README.md` |
| SoundFold | `Components/React-Bits/Sounds/sound-fold/` | — | The matching flutter that tucks away, for collapsing. | `Components/React-Bits/Sounds/sound-fold/README.md` |
| SoundGale | `Components/React-Bits/Sounds/sound-gale/` | — | A heavy, wide whoosh with low weight. | `Components/React-Bits/Sounds/sound-gale/README.md` |
| SoundGlide | `Components/React-Bits/Sounds/sound-glide/` | — | A smooth, rounded slide for tab changes. | `Components/React-Bits/Sounds/sound-glide/README.md` |
| SoundGlimmer | `Components/React-Bits/Sounds/sound-glimmer/` | — | A quick sparkle for small wins. | `Components/React-Bits/Sounds/sound-glimmer/README.md` |
| SoundGlint | `Components/React-Bits/Sounds/sound-glint/` | — | A bright glint for shiny highlights. | `Components/React-Bits/Sounds/sound-glint/README.md` |
| SoundGlow | `Components/React-Bits/Sounds/sound-glow/` | — | A warm chord that blooms upward into the cut. | `Components/React-Bits/Sounds/sound-glow/README.md` |
| SoundGravity | `Components/React-Bits/Sounds/sound-gravity/` | — | A heavy pitch dive with a deep landing. | `Components/React-Bits/Sounds/sound-gravity/README.md` |
| SoundGust | `Components/React-Bits/Sounds/sound-gust/` | — | A full, soft whoosh that passes left to right. | `Components/React-Bits/Sounds/sound-gust/README.md` |
| SoundHalo | `Components/React-Bits/Sounds/sound-halo/` | — | A warm confirm for choosing a card. | `Components/React-Bits/Sounds/sound-halo/README.md` |
| SoundHaze | `Components/React-Bits/Sounds/sound-haze/` | — | A soft low boom that fades into air. | `Components/React-Bits/Sounds/sound-haze/README.md` |
| SoundHeart | `Components/React-Bits/Sounds/sound-heart/` | — | A warm double pulse for likes and favorites. | `Components/React-Bits/Sounds/sound-heart/README.md` |
| SoundHeartbeat | `Components/React-Bits/Sounds/sound-heartbeat/` | — | A slow, deep heartbeat for suspense. | `Components/React-Bits/Sounds/sound-heartbeat/README.md` |
| SoundHerald | `Components/React-Bits/Sounds/sound-herald/` | — | A short, bright brass-like fanfare. | `Components/React-Bits/Sounds/sound-herald/README.md` |
| SoundHighland | `Components/React-Bits/Sounds/sound-highland/` | — | A soft wind with gentle gusts. | `Components/React-Bits/Sounds/sound-highland/README.md` |
| SoundHint | `Components/React-Bits/Sounds/sound-hint/` | — | A neutral, airy tone for tips and info. | `Components/React-Bits/Sounds/sound-hint/README.md` |
| SoundHold | `Components/React-Bits/Sounds/sound-hold/` | — | A soft spin down for pausing playback. | `Components/React-Bits/Sounds/sound-hold/README.md` |
| SoundHover | `Components/React-Bits/Sounds/sound-hover/` | — | A faint glow when a drop target is ready. | `Components/React-Bits/Sounds/sound-hover/README.md` |
| SoundHuddle | `Components/React-Bits/Sounds/sound-huddle/` | — | A warm rising chord for joining a call. | `Components/React-Bits/Sounds/sound-huddle/README.md` |
| SoundInhale | `Components/React-Bits/Sounds/sound-inhale/` | — | A soft reversed swell that pulls into the cut. | `Components/React-Bits/Sounds/sound-inhale/README.md` |
| SoundKeycap | `Components/React-Bits/Sounds/sound-keycap/` | — | Real laptop key presses, a different take on every keystroke. | `Components/React-Bits/Sounds/sound-keycap/README.md` |
| SoundLantern | `Components/React-Bits/Sounds/sound-lantern/` | — | A mellow wooden pair for calm reminders. | `Components/React-Bits/Sounds/sound-lantern/README.md` |
| SoundLeaf | `Components/React-Bits/Sounds/sound-leaf/` | — | A soft paper turn for pages and steps. | `Components/React-Bits/Sounds/sound-leaf/README.md` |
| SoundLevel | `Components/React-Bits/Sounds/sound-level/` | — | A tiny tuned detent for volume and value steps. | `Components/React-Bits/Sounds/sound-level/README.md` |
| SoundLift | `Components/React-Bits/Sounds/sound-lift/` | — | A quick, airy swell for fast cuts. | `Components/React-Bits/Sounds/sound-lift/README.md` |
| SoundMarble | `Components/React-Bits/Sounds/sound-marble/` | — | A smooth glassy click for carousels and pickers. | `Components/React-Bits/Sounds/sound-marble/README.md` |
| SoundMark | `Components/React-Bits/Sounds/sound-mark/` | — | A soft plucked tick for each completed step. | `Components/React-Bits/Sounds/sound-mark/README.md` |
| SoundNebula | `Components/React-Bits/Sounds/sound-nebula/` | — | A soft, airy space pad. | `Components/React-Bits/Sounds/sound-nebula/README.md` |
| SoundNib | `Components/React-Bits/Sounds/sound-nib/` | — | A tiny, gentle tick for small controls. | `Components/React-Bits/Sounds/sound-nib/README.md` |
| SoundNightfall | `Components/React-Bits/Sounds/sound-nightfall/` | — | A soft settle for switching to dark mode. | `Components/React-Bits/Sounds/sound-nightfall/README.md` |
| SoundNocturne | `Components/React-Bits/Sounds/sound-nocturne/` | — | A dark, slow drone with faint night insects. | `Components/React-Bits/Sounds/sound-nocturne/README.md` |
| SoundNotch | `Components/React-Bits/Sounds/sound-notch/` | — | A soft detent for steppers, sliders and tabs. | `Components/React-Bits/Sounds/sound-notch/README.md` |
| SoundNudge | `Components/React-Bits/Sounds/sound-nudge/` | — | A soft double tap that asks for attention. | `Components/React-Bits/Sounds/sound-nudge/README.md` |
| SoundOrbit | `Components/React-Bits/Sounds/sound-orbit/` | — | A circling shimmer for syncing. | `Components/React-Bits/Sounds/sound-orbit/README.md` |
| SoundPass | `Components/React-Bits/Sounds/sound-pass/` | — | A light, quick fly by. | `Components/React-Bits/Sounds/sound-pass/README.md` |
| SoundPebble | `Components/React-Bits/Sounds/sound-pebble/` | — | A soft, rounded tap for primary buttons. | `Components/React-Bits/Sounds/sound-pebble/README.md` |
| SoundPetal | `Components/React-Bits/Sounds/sound-petal/` | — | Two light notes for picking a swatch or card. | `Components/React-Bits/Sounds/sound-petal/README.md` |
| SoundPickup | `Components/React-Bits/Sounds/sound-pickup/` | — | A soft lift as an item is picked up. | `Components/React-Bits/Sounds/sound-pickup/README.md` |
| SoundPing | `Components/React-Bits/Sounds/sound-ping/` | — | One clear bell with a quiet tail. | `Components/React-Bits/Sounds/sound-ping/README.md` |
| SoundPixel | `Components/React-Bits/Sounds/sound-pixel/` | — | Tiny 8-bit blips for pixel graphics. | `Components/React-Bits/Sounds/sound-pixel/README.md` |
| SoundPlace | `Components/React-Bits/Sounds/sound-place/` | — | A gentle landing as an item is placed. | `Components/React-Bits/Sounds/sound-place/README.md` |
| SoundPluck | `Components/React-Bits/Sounds/sound-pluck/` | — | A soft string pluck for picking from a list. | `Components/React-Bits/Sounds/sound-pluck/README.md` |
| SoundPlug | `Components/React-Bits/Sounds/sound-plug/` | — | A rounded click and rise for connecting a device. | `Components/React-Bits/Sounds/sound-plug/README.md` |
| SoundPlunge | `Components/React-Bits/Sounds/sound-plunge/` | — | A deep sub drop that lands heavy. | `Components/React-Bits/Sounds/sound-plunge/README.md` |
| SoundPlush | `Components/React-Bits/Sounds/sound-plush/` | — | A cushioned press that springs back, for cards and large buttons. | `Components/React-Bits/Sounds/sound-plush/README.md` |
| SoundPopover | `Components/React-Bits/Sounds/sound-popover/` | — | A tiny lift for opening menus and popovers. | `Components/React-Bits/Sounds/sound-popover/README.md` |
| SoundPortal | `Components/React-Bits/Sounds/sound-portal/` | — | A swirling warp for magical transitions. | `Components/React-Bits/Sounds/sound-portal/README.md` |
| SoundPuff | `Components/React-Bits/Sounds/sound-puff/` | — | A breathy, toneless tap for minimal interfaces. | `Components/React-Bits/Sounds/sound-puff/README.md` |
| SoundPulse | `Components/React-Bits/Sounds/sound-pulse/` | — | A calm, breathing pulse while something loads. | `Components/React-Bits/Sounds/sound-pulse/README.md` |
| SoundPunchline | `Components/React-Bits/Sounds/sound-punchline/` | — | A playful drum sting for comedic beats. | `Components/React-Bits/Sounds/sound-punchline/README.md` |
| SoundQuake | `Components/React-Bits/Sounds/sound-quake/` | — | A low rumble that drops out from under you. | `Components/React-Bits/Sounds/sound-quake/README.md` |
| SoundRebound | `Components/React-Bits/Sounds/sound-rebound/` | — | A springy return when a drag is cancelled. | `Components/React-Bits/Sounds/sound-rebound/README.md` |
| SoundReceipt | `Components/React-Bits/Sounds/sound-receipt/` | — | Two tiny ticks for delivered and read. | `Components/React-Bits/Sounds/sound-receipt/README.md` |
| SoundRelease | `Components/React-Bits/Sounds/sound-release/` | — | A soft click that opens into air, for unlock. | `Components/React-Bits/Sounds/sound-release/README.md` |
| SoundRetreat | `Components/React-Bits/Sounds/sound-retreat/` | — | A light step down for back and previous. | `Components/React-Bits/Sounds/sound-retreat/README.md` |
| SoundReveal | `Components/React-Bits/Sounds/sound-reveal/` | — | A soft swell into a warm chord for logo reveals. | `Components/React-Bits/Sounds/sound-reveal/README.md` |
| SoundRewind | `Components/React-Bits/Sounds/sound-rewind/` | — | A quick tape rewind for flashbacks. | `Components/React-Bits/Sounds/sound-rewind/README.md` |
| SoundRipple | `Components/React-Bits/Sounds/sound-ripple/` | — | Two round blips for an incoming message. | `Components/React-Bits/Sounds/sound-ripple/README.md` |
| SoundRocker | `Components/React-Bits/Sounds/sound-rocker/` | — | A sturdy two-part click for big switches. | `Components/React-Bits/Sounds/sound-rocker/README.md` |
| SoundRoll | `Components/React-Bits/Sounds/sound-roll/` | — | A quick spin up for starting playback. | `Components/React-Bits/Sounds/sound-roll/README.md` |
| SoundScramble | `Components/React-Bits/Sounds/sound-scramble/` | — | A fast scramble of tones for tech reveals. | `Components/React-Bits/Sounds/sound-scramble/README.md` |
| SoundSeal | `Components/React-Bits/Sounds/sound-seal/` | — | A soft, settled click for save and lock. | `Components/React-Bits/Sounds/sound-seal/README.md` |
| SoundSecond | `Components/React-Bits/Sounds/sound-second/` | — | A dry clock tick for countdowns and timers. | `Components/React-Bits/Sounds/sound-second/README.md` |
| SoundSettle | `Components/React-Bits/Sounds/sound-settle/` | — | A single warm note that quietly says done. | `Components/React-Bits/Sounds/sound-settle/README.md` |
| SoundShake | `Components/React-Bits/Sounds/sound-shake/` | — | A quick muted shake for invalid input. | `Components/React-Bits/Sounds/sound-shake/README.md` |
| SoundShimmer | `Components/React-Bits/Sounds/sound-shimmer/` | — | A quiet glassy sweep between scenes. | `Components/React-Bits/Sounds/sound-shimmer/README.md` |
| SoundShrug | `Components/React-Bits/Sounds/sound-shrug/` | — | A gentle falling pair that says not quite. | `Components/React-Bits/Sounds/sound-shrug/README.md` |
| SoundShuffle | `Components/React-Bits/Sounds/sound-shuffle/` | — | A light double slide for reordering items. | `Components/React-Bits/Sounds/sound-shuffle/README.md` |
| SoundShutter | `Components/React-Bits/Sounds/sound-shutter/` | — | A soft mechanical shutter for photos and screenshots. | `Components/React-Bits/Sounds/sound-shutter/README.md` |
| SoundSignal | `Components/React-Bits/Sounds/sound-signal/` | — | A clear repeating pulse for time-sensitive alerts. | `Components/React-Bits/Sounds/sound-signal/README.md` |
| SoundSilk | `Components/React-Bits/Sounds/sound-silk/` | — | A smooth, silky swish like fabric. | `Components/React-Bits/Sounds/sound-silk/README.md` |
| SoundSink | `Components/React-Bits/Sounds/sound-sink/` | — | A smooth bass slide down into silence. | `Components/React-Bits/Sounds/sound-sink/README.md` |
| SoundSiren | `Components/React-Bits/Sounds/sound-siren/` | — | A distant, soft siren swell. | `Components/React-Bits/Sounds/sound-siren/README.md` |
| SoundSkip | `Components/React-Bits/Sounds/sound-skip/` | — | A quick double flick for skipping tracks. | `Components/React-Bits/Sounds/sound-skip/README.md` |
| SoundSlam | `Components/React-Bits/Sounds/sound-slam/` | — | A tight, punchy hit for hard cuts. | `Components/React-Bits/Sounds/sound-slam/README.md` |
| SoundSlide | `Components/React-Bits/Sounds/sound-slide/` | — | A short tonal slide that lands, for titles moving in. | `Components/React-Bits/Sounds/sound-slide/README.md` |
| SoundSlowdown | `Components/React-Bits/Sounds/sound-slowdown/` | — | A tape stop that winds the scene down. | `Components/React-Bits/Sounds/sound-slowdown/README.md` |
| SoundSnap | `Components/React-Bits/Sounds/sound-snap/` | — | A quick pull and crisp snap onto a grid or slot. | `Components/React-Bits/Sounds/sound-snap/README.md` |
| SoundSnow | `Components/React-Bits/Sounds/sound-snow/` | — | A brief burst of soft static. | `Components/React-Bits/Sounds/sound-snow/README.md` |
| SoundSpark | `Components/React-Bits/Sounds/sound-spark/` | — | A tiny electric spark for callouts. | `Components/React-Bits/Sounds/sound-spark/README.md` |
| SoundSpin | `Components/React-Bits/Sounds/sound-spin/` | — | A whirling whoosh that circles around. | `Components/React-Bits/Sounds/sound-spin/README.md` |
| SoundSpiral | `Components/React-Bits/Sounds/sound-spiral/` | — | An endless-feeling rise that keeps climbing. | `Components/React-Bits/Sounds/sound-spiral/README.md` |
| SoundSpring | `Components/React-Bits/Sounds/sound-spring/` | — | A playful springy wobble for fun toggles. | `Components/React-Bits/Sounds/sound-spring/README.md` |
| SoundSprout | `Components/React-Bits/Sounds/sound-sprout/` | — | A springy little pop for elements appearing. | `Components/React-Bits/Sounds/sound-sprout/README.md` |
| SoundSqueak | `Components/React-Bits/Sounds/sound-squeak/` | — | A soft rubber squeak for cute moments. | `Components/React-Bits/Sounds/sound-squeak/README.md` |
| SoundStack | `Components/React-Bits/Sounds/sound-stack/` | — | A soft cascade as items stack together. | `Components/React-Bits/Sounds/sound-stack/README.md` |
| SoundStalk | `Components/React-Bits/Sounds/sound-stalk/` | — | A pulsing low bass for suspense. | `Components/React-Bits/Sounds/sound-stalk/README.md` |
| SoundStamp | `Components/React-Bits/Sounds/sound-stamp/` | — | A firm stamp for bold kinetic text. | `Components/React-Bits/Sounds/sound-stamp/README.md` |
| SoundStardust | `Components/React-Bits/Sounds/sound-stardust/` | — | A few soft twinkles that settle. | `Components/React-Bits/Sounds/sound-stardust/README.md` |
| SoundStrain | `Components/React-Bits/Sounds/sound-strain/` | — | A tense, rising string-like swell. | `Components/React-Bits/Sounds/sound-strain/README.md` |
| SoundStreak | `Components/React-Bits/Sounds/sound-streak/` | — | A quick wooden run for keeping a streak. | `Components/React-Bits/Sounds/sound-streak/README.md` |
| SoundStroke | `Components/React-Bits/Sounds/sound-stroke/` | — | A quick marker stroke for underlines and circles. | `Components/React-Bits/Sounds/sound-stroke/README.md` |
| SoundStudio | `Components/React-Bits/Sounds/sound-studio/` | — | A quiet room tone to fill silence. | `Components/React-Bits/Sounds/sound-studio/README.md` |
| SoundSummit | `Components/React-Bits/Sounds/sound-summit/` | — | A quick climbing run that blooms when everything is complete. | `Components/React-Bits/Sounds/sound-summit/README.md` |
| SoundSuspense | `Components/React-Bits/Sounds/sound-suspense/` | — | High, trembling tones that hang in the air. | `Components/React-Bits/Sounds/sound-suspense/README.md` |
| SoundSweep | `Components/React-Bits/Sounds/sound-sweep/` | — | A falling breath for closing and dismissing. | `Components/React-Bits/Sounds/sound-sweep/README.md` |
| SoundSwell | `Components/React-Bits/Sounds/sound-swell/` | — | A reversed cymbal swell that pulls into the hit. | `Components/React-Bits/Sounds/sound-swell/README.md` |
| SoundSwish | `Components/React-Bits/Sounds/sound-swish/` | — | A short, airy swipe for sliding panels. | `Components/React-Bits/Sounds/sound-swish/README.md` |
| SoundSwoop | `Components/React-Bits/Sounds/sound-swoop/` | — | A fast, deep swoop with a tonal edge. | `Components/React-Bits/Sounds/sound-swoop/README.md` |
| SoundTab | `Components/React-Bits/Sounds/sound-tab/` | — | A crisp little flick for switching tabs. | `Components/React-Bits/Sounds/sound-tab/README.md` |
| SoundTally | `Components/React-Bits/Sounds/sound-tally/` | — | A clear double beep when recording starts. | `Components/React-Bits/Sounds/sound-tally/README.md` |
| SoundThock | `Components/React-Bits/Sounds/sound-thock/` | — | Deeper real key presses with a rounded, muted body. | `Components/React-Bits/Sounds/sound-thock/README.md` |
| SoundThrottle | `Components/React-Bits/Sounds/sound-throttle/` | — | A rising pulse that speeds up into the cut. | `Components/React-Bits/Sounds/sound-throttle/README.md` |
| SoundThunder | `Components/React-Bits/Sounds/sound-thunder/` | — | A deep cinematic boom with a long rumble. | `Components/React-Bits/Sounds/sound-thunder/README.md` |
| SoundTickertape | `Components/React-Bits/Sounds/sound-tickertape/` | — | Rapid soft ticks for letter by letter text. | `Components/React-Bits/Sounds/sound-tickertape/README.md` |
| SoundTide | `Components/React-Bits/Sounds/sound-tide/` | — | A slow eight second build of air and low drone. | `Components/React-Bits/Sounds/sound-tide/README.md` |
| SoundTimber | `Components/React-Bits/Sounds/sound-timber/` | — | A dry wooden thud for warm cuts. | `Components/React-Bits/Sounds/sound-timber/README.md` |
| SoundTine | `Components/React-Bits/Sounds/sound-tine/` | — | A plucked kalimba pair for friendly notifications. | `Components/React-Bits/Sounds/sound-tine/README.md` |
| SoundTink | `Components/React-Bits/Sounds/sound-tink/` | — | A tiny metallic tap for links and icons. | `Components/React-Bits/Sounds/sound-tink/README.md` |
| SoundTracking | `Components/React-Bits/Sounds/sound-tracking/` | — | A wobbly tape glitch like old VHS. | `Components/React-Bits/Sounds/sound-tracking/README.md` |
| SoundTreasure | `Components/React-Bits/Sounds/sound-treasure/` | — | A warm thump that opens into a shimmering chord. | `Components/React-Bits/Sounds/sound-treasure/README.md` |
| SoundTwin | `Components/React-Bits/Sounds/sound-twin/` | — | Two quick passes, one after the other. | `Components/React-Bits/Sounds/sound-twin/README.md` |
| SoundUnclasp | `Components/React-Bits/Sounds/sound-unclasp/` | — | The matching release that turns it off. | `Components/React-Bits/Sounds/sound-unclasp/README.md` |
| SoundUndo | `Components/React-Bits/Sounds/sound-undo/` | — | A soft rewind for undo and revert. | `Components/React-Bits/Sounds/sound-undo/README.md` |
| SoundUnease | `Components/React-Bits/Sounds/sound-unease/` | — | A low, uneasy drone. | `Components/React-Bits/Sounds/sound-unease/README.md` |
| SoundUnfold | `Components/React-Bits/Sounds/sound-unfold/` | — | A soft flutter that opens up, for expanding sections. | `Components/React-Bits/Sounds/sound-unfold/README.md` |
| SoundUnplug | `Components/React-Bits/Sounds/sound-unplug/` | — | The matching fall and click for disconnecting. | `Components/React-Bits/Sounds/sound-unplug/README.md` |
| SoundUpgrade | `Components/React-Bits/Sounds/sound-upgrade/` | — | A rising power-up for leveling up. | `Components/React-Bits/Sounds/sound-upgrade/README.md` |
| SoundUplift | `Components/React-Bits/Sounds/sound-uplift/` | — | A bright, uplifting chord swell. | `Components/React-Bits/Sounds/sound-uplift/README.md` |
| SoundUplink | `Components/React-Bits/Sounds/sound-uplink/` | — | A rising breath and bright ping when an upload finishes. | `Components/React-Bits/Sounds/sound-uplink/README.md` |
| SoundUpswing | `Components/React-Bits/Sounds/sound-upswing/` | — | A half second rise for quick cuts. | `Components/React-Bits/Sounds/sound-upswing/README.md` |
| SoundVanish | `Components/React-Bits/Sounds/sound-vanish/` | — | A soft airy fade for text disappearing. | `Components/React-Bits/Sounds/sound-vanish/README.md` |
| SoundVelvet | `Components/React-Bits/Sounds/sound-velvet/` | — | A soft, round hit with a warm low tail. | `Components/React-Bits/Sounds/sound-velvet/README.md` |
| SoundVerdict | `Components/React-Bits/Sounds/sound-verdict/` | — | A dark, dramatic hit and chord. | `Components/React-Bits/Sounds/sound-verdict/README.md` |
| SoundWand | `Components/React-Bits/Sounds/sound-wand/` | — | A quick magical flourish. | `Components/React-Bits/Sounds/sound-wand/README.md` |
| SoundWhip | `Components/React-Bits/Sounds/sound-whip/` | — | A sharp, quick whip for snappy cuts. | `Components/React-Bits/Sounds/sound-whip/README.md` |
| SoundWink | `Components/React-Bits/Sounds/sound-wink/` | — | A bright little pop for adding a reaction. | `Components/React-Bits/Sounds/sound-wink/README.md` |
| SoundWipe | `Components/React-Bits/Sounds/sound-wipe/` | — | A clean tonal sweep for wipes and slides. | `Components/React-Bits/Sounds/sound-wipe/README.md` |
| SoundWrap | `Components/React-Bits/Sounds/sound-wrap/` | — | A falling pair of beeps when recording stops. | `Components/React-Bits/Sounds/sound-wrap/README.md` |
| SoundZap | `Components/React-Bits/Sounds/sound-zap/` | — | A quick electric zap. | `Components/React-Bits/Sounds/sound-zap/README.md` |
| SoundZoom | `Components/React-Bits/Sounds/sound-zoom/` | — | A punchy zoom-in with a tonal rise and a landing. | `Components/React-Bits/Sounds/sound-zoom/README.md` |

## Components: shadcn-ui (61 items)

UI components from [shadcn/ui](https://ui.shadcn.com) (github.com/shadcn-ui/ui), registry components only, with upstream examples where provided. Copy a component folder into a shadcn project, or install with `npx shadcn@latest add <name>` after `npx shadcn@latest init`. MIT License. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/shadcn-ui/README.md`. Manifest: `docs/components-shadcn-ui.json`. Refresh with `python3 scripts/pull-shadcn-coss.py`.

| Category | Items |
|---|---:|
| Components/shadcn-ui/Forms | 19 |
| Components/shadcn-ui/Navigation | 7 |
| Components/shadcn-ui/Overlays | 9 |
| Components/shadcn-ui/Data Display | 10 |
| Components/shadcn-ui/Feedback | 5 |
| Components/shadcn-ui/Layout | 6 |
| Components/shadcn-ui/Messaging | 5 |

### Components/shadcn-ui/Forms (19 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Button | `Components/shadcn-ui/Forms/button/` | class-variance-authority, cn, radix-ui | Displays a button or a component that looks like a button. | `Components/shadcn-ui/Forms/button/README.md` |
| Button Group | `Components/shadcn-ui/Forms/button-group/` | class-variance-authority, cn, radix-ui | A container that groups related buttons together with consistent styling. | `Components/shadcn-ui/Forms/button-group/README.md` |
| Calendar | `Components/shadcn-ui/Forms/calendar/` | cn, lucide-react, react-day-picker | A calendar component that allows users to select a date or a range of dates. | `Components/shadcn-ui/Forms/calendar/README.md` |
| Checkbox | `Components/shadcn-ui/Forms/checkbox/` | cn, lucide-react, radix-ui | A control that allows the user to toggle between checked and not checked. | `Components/shadcn-ui/Forms/checkbox/README.md` |
| Combobox | `Components/shadcn-ui/Forms/combobox/` | @base-ui/react, cn, lucide-react | Autocomplete input with a list of suggestions. | `Components/shadcn-ui/Forms/combobox/README.md` |
| Field | `Components/shadcn-ui/Forms/field/` | class-variance-authority, cn | Combine labels, controls, and help text to compose accessible form fields and grouped inputs. | `Components/shadcn-ui/Forms/field/README.md` |
| Form | `Components/shadcn-ui/Forms/form/` | cn, radix-ui, react-hook-form | Form scaffolding built on react-hook-form: Form, FormField, FormItem, FormLabel, FormControl, FormDescription and FormMessage wiring validation state and accessibility attributes together. | `Components/shadcn-ui/Forms/form/README.md` |
| Input | `Components/shadcn-ui/Forms/input/` | cn | A text input component for forms and user data entry with built-in styling and accessibility features. | `Components/shadcn-ui/Forms/input/README.md` |
| Input Group | `Components/shadcn-ui/Forms/input-group/` | class-variance-authority, cn | Add addons, buttons, and helper content to inputs. | `Components/shadcn-ui/Forms/input-group/README.md` |
| Input OTP | `Components/shadcn-ui/Forms/input-otp/` | cn, input-otp, lucide-react | Accessible one-time password component with copy-paste functionality. | `Components/shadcn-ui/Forms/input-otp/README.md` |
| Label | `Components/shadcn-ui/Forms/label/` | cn, radix-ui | Renders an accessible label associated with controls. | `Components/shadcn-ui/Forms/label/README.md` |
| Native Select | `Components/shadcn-ui/Forms/native-select/` | cn, lucide-react | A styled native HTML select element with consistent design system integration. | `Components/shadcn-ui/Forms/native-select/README.md` |
| Radio Group | `Components/shadcn-ui/Forms/radio-group/` | cn, lucide-react, radix-ui | A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time. | `Components/shadcn-ui/Forms/radio-group/README.md` |
| Select | `Components/shadcn-ui/Forms/select/` | cn, lucide-react, radix-ui | Displays a list of options for the user to pick from—triggered by a button. | `Components/shadcn-ui/Forms/select/README.md` |
| Slider | `Components/shadcn-ui/Forms/slider/` | cn, radix-ui | An input where the user selects a value from within a given range. | `Components/shadcn-ui/Forms/slider/README.md` |
| Switch | `Components/shadcn-ui/Forms/switch/` | cn, radix-ui | A control that allows the user to toggle between checked and not checked. | `Components/shadcn-ui/Forms/switch/README.md` |
| Textarea | `Components/shadcn-ui/Forms/textarea/` | cn | Displays a form textarea or a component that looks like a textarea. | `Components/shadcn-ui/Forms/textarea/README.md` |
| Toggle | `Components/shadcn-ui/Forms/toggle/` | class-variance-authority, cn, radix-ui | A two-state button that can be either on or off. | `Components/shadcn-ui/Forms/toggle/README.md` |
| Toggle Group | `Components/shadcn-ui/Forms/toggle-group/` | class-variance-authority, cn, radix-ui | A set of two-state buttons that can be toggled on or off. | `Components/shadcn-ui/Forms/toggle-group/README.md` |

### Components/shadcn-ui/Navigation (7 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Breadcrumb | `Components/shadcn-ui/Navigation/breadcrumb/` | cn, lucide-react, radix-ui | Displays the path to the current resource using a hierarchy of links. | `Components/shadcn-ui/Navigation/breadcrumb/README.md` |
| Command | `Components/shadcn-ui/Navigation/command/` | cmdk, cn, lucide-react | Command menu for search and quick actions. | `Components/shadcn-ui/Navigation/command/README.md` |
| Menubar | `Components/shadcn-ui/Navigation/menubar/` | cn, lucide-react, radix-ui | A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands. | `Components/shadcn-ui/Navigation/menubar/README.md` |
| Navigation Menu | `Components/shadcn-ui/Navigation/navigation-menu/` | class-variance-authority, cn, lucide-react, radix-ui | A collection of links for navigating websites. | `Components/shadcn-ui/Navigation/navigation-menu/README.md` |
| Pagination | `Components/shadcn-ui/Navigation/pagination/` | cn, lucide-react | Pagination with page navigation, next and previous links. | `Components/shadcn-ui/Navigation/pagination/README.md` |
| Sidebar | `Components/shadcn-ui/Navigation/sidebar/` | class-variance-authority, cn, lucide-react, radix-ui | A composable, themeable and customizable sidebar component. | `Components/shadcn-ui/Navigation/sidebar/README.md` |
| Tabs | `Components/shadcn-ui/Navigation/tabs/` | class-variance-authority, cn, radix-ui | A set of layered sections of content—known as tab panels—that are displayed one at a time. | `Components/shadcn-ui/Navigation/tabs/README.md` |

### Components/shadcn-ui/Overlays (9 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Alert Dialog | `Components/shadcn-ui/Overlays/alert-dialog/` | cn, radix-ui | A modal dialog that interrupts the user with important content and expects a response. | `Components/shadcn-ui/Overlays/alert-dialog/README.md` |
| Context Menu | `Components/shadcn-ui/Overlays/context-menu/` | cn, lucide-react, radix-ui | Displays a menu of actions triggered by a right click. | `Components/shadcn-ui/Overlays/context-menu/README.md` |
| Dialog | `Components/shadcn-ui/Overlays/dialog/` | cn, lucide-react, radix-ui | A window overlaid on either the primary window or another dialog window, rendering the content underneath inert. | `Components/shadcn-ui/Overlays/dialog/README.md` |
| Drawer | `Components/shadcn-ui/Overlays/drawer/` | cn, vaul | A drawer component for React. | `Components/shadcn-ui/Overlays/drawer/README.md` |
| Dropdown Menu | `Components/shadcn-ui/Overlays/dropdown-menu/` | cn, lucide-react, radix-ui | Displays a menu to the user — such as a set of actions or functions — triggered by a button. | `Components/shadcn-ui/Overlays/dropdown-menu/README.md` |
| Hover Card | `Components/shadcn-ui/Overlays/hover-card/` | cn, radix-ui | For sighted users to preview content available behind a link. | `Components/shadcn-ui/Overlays/hover-card/README.md` |
| Popover | `Components/shadcn-ui/Overlays/popover/` | cn, radix-ui | Displays rich content in a portal, triggered by a button. | `Components/shadcn-ui/Overlays/popover/README.md` |
| Sheet | `Components/shadcn-ui/Overlays/sheet/` | cn, lucide-react, radix-ui | Extends the Dialog component to display content that complements the main content of the screen. | `Components/shadcn-ui/Overlays/sheet/README.md` |
| Tooltip | `Components/shadcn-ui/Overlays/tooltip/` | cn, radix-ui | A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it. | `Components/shadcn-ui/Overlays/tooltip/README.md` |

### Components/shadcn-ui/Data Display (10 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Aspect Ratio | `Components/shadcn-ui/Data Display/aspect-ratio/` | radix-ui | Displays content within a desired ratio. | `Components/shadcn-ui/Data Display/aspect-ratio/README.md` |
| Avatar | `Components/shadcn-ui/Data Display/avatar/` | cn, radix-ui | An image element with a fallback for representing the user. | `Components/shadcn-ui/Data Display/avatar/README.md` |
| Badge | `Components/shadcn-ui/Data Display/badge/` | class-variance-authority, cn, radix-ui | Displays a badge or a component that looks like a badge. | `Components/shadcn-ui/Data Display/badge/README.md` |
| Card | `Components/shadcn-ui/Data Display/card/` | cn | Displays a card with header, content, and footer. | `Components/shadcn-ui/Data Display/card/README.md` |
| Carousel | `Components/shadcn-ui/Data Display/carousel/` | cn, embla-carousel-react, lucide-react | A carousel with motion and swipe built using Embla. | `Components/shadcn-ui/Data Display/carousel/README.md` |
| Chart | `Components/shadcn-ui/Data Display/chart/` | cn, recharts | Beautiful charts. Built using Recharts. Copy and paste into your apps. | `Components/shadcn-ui/Data Display/chart/README.md` |
| Empty | `Components/shadcn-ui/Data Display/empty/` | class-variance-authority, cn | Use the Empty component to display an empty state. | `Components/shadcn-ui/Data Display/empty/README.md` |
| Item | `Components/shadcn-ui/Data Display/item/` | class-variance-authority, cn, radix-ui | A versatile component for displaying content with media, title, description, and actions. | `Components/shadcn-ui/Data Display/item/README.md` |
| Kbd | `Components/shadcn-ui/Data Display/kbd/` | cn | Used to display textual user input from keyboard. | `Components/shadcn-ui/Data Display/kbd/README.md` |
| Table | `Components/shadcn-ui/Data Display/table/` | cn | A responsive table component. | `Components/shadcn-ui/Data Display/table/README.md` |

### Components/shadcn-ui/Feedback (5 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Alert | `Components/shadcn-ui/Feedback/alert/` | class-variance-authority, cn | Displays a callout for user attention. | `Components/shadcn-ui/Feedback/alert/README.md` |
| Progress | `Components/shadcn-ui/Feedback/progress/` | cn, radix-ui | Displays an indicator showing the completion progress of a task, typically displayed as a progress bar. | `Components/shadcn-ui/Feedback/progress/README.md` |
| Skeleton | `Components/shadcn-ui/Feedback/skeleton/` | cn | Use to show a placeholder while content is loading. | `Components/shadcn-ui/Feedback/skeleton/README.md` |
| Sonner | `Components/shadcn-ui/Feedback/sonner/` | lucide-react, next-themes, sonner | An opinionated toast component for React. | `Components/shadcn-ui/Feedback/sonner/README.md` |
| Spinner | `Components/shadcn-ui/Feedback/spinner/` | cn, lucide-react | An indicator that can be used to show a loading state. | `Components/shadcn-ui/Feedback/spinner/README.md` |

### Components/shadcn-ui/Layout (6 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Accordion | `Components/shadcn-ui/Layout/accordion/` | cn, lucide-react, radix-ui | A vertically stacked set of interactive headings that each reveal a section of content. | `Components/shadcn-ui/Layout/accordion/README.md` |
| Collapsible | `Components/shadcn-ui/Layout/collapsible/` | radix-ui | An interactive component which expands/collapses a panel. | `Components/shadcn-ui/Layout/collapsible/README.md` |
| Direction | `Components/shadcn-ui/Layout/direction/` | radix-ui | A provider component that sets the text direction for your application. | `Components/shadcn-ui/Layout/direction/README.md` |
| Resizable | `Components/shadcn-ui/Layout/resizable/` | cn, lucide-react, react-resizable-panels | Accessible resizable panel groups and layouts with keyboard support. | `Components/shadcn-ui/Layout/resizable/README.md` |
| Scroll Area | `Components/shadcn-ui/Layout/scroll-area/` | cn, radix-ui | Augments native scroll functionality for custom, cross-browser styling. | `Components/shadcn-ui/Layout/scroll-area/README.md` |
| Separator | `Components/shadcn-ui/Layout/separator/` | cn, radix-ui | Visually or semantically separates content. | `Components/shadcn-ui/Layout/separator/README.md` |

### Components/shadcn-ui/Messaging (5 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Attachment | `Components/shadcn-ui/Messaging/attachment/` | class-variance-authority, cn, radix-ui | Displays a file or image attachment with media, metadata, upload state, and actions. | `Components/shadcn-ui/Messaging/attachment/README.md` |
| Bubble | `Components/shadcn-ui/Messaging/bubble/` | class-variance-authority, cn, radix-ui | Displays conversational content in a message bubble. Supports variants, alignment, grouping, reactions, and collapsible content. | `Components/shadcn-ui/Messaging/bubble/README.md` |
| Marker | `Components/shadcn-ui/Messaging/marker/` | class-variance-authority, cn, radix-ui | Displays an inline status, system note, bordered row, or labeled separator in a conversation. | `Components/shadcn-ui/Messaging/marker/README.md` |
| Message | `Components/shadcn-ui/Messaging/message/` | cn | Displays a message in a conversation, with optional avatar, header, footer, and alignment. | `Components/shadcn-ui/Messaging/message/README.md` |
| Message Scroller | `Components/shadcn-ui/Messaging/message-scroller/` | @shadcn/react, cn, lucide-react | A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message. | `Components/shadcn-ui/Messaging/message-scroller/README.md` |

## Components: coss-ui (76 items)

Components from [coss ui](https://coss.com/ui) (github.com/cosscom/ui), the Cal.com design system, packages/ui only, with examples where provided. MIT License. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/coss-ui/README.md`. Manifest: `docs/components-coss-ui.json`. Refresh with `python3 scripts/pull-shadcn-coss.py`.

| Category | Items |
|---|---:|
| Components/coss-ui/Forms | 23 |
| Components/coss-ui/Navigation | 6 |
| Components/coss-ui/Overlays | 9 |
| Components/coss-ui/Data Display | 9 |
| Components/coss-ui/Feedback | 5 |
| Components/coss-ui/Layout | 4 |
| Components/coss-ui/Chat | 20 |

### Components/coss-ui/Forms (23 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Autocomplete | `Components/coss-ui/Forms/autocomplete/` | @base-ui/react, lucide-react | An input that suggests options as you type. | `Components/coss-ui/Forms/autocomplete/README.md` |
| Button | `Components/coss-ui/Forms/button/` | @base-ui/react, class-variance-authority | A button or a component that looks like a button. | `Components/coss-ui/Forms/button/README.md` |
| Calendar | `Components/coss-ui/Forms/calendar/` | @daypicker/react, lucide-react | A date picker component with range and multi-select support. | `Components/coss-ui/Forms/calendar/README.md` |
| Checkbox | `Components/coss-ui/Forms/checkbox/` | @base-ui/react | A control allowing the user to toggle between checked and not checked. | `Components/coss-ui/Forms/checkbox/README.md` |
| Checkbox Group | `Components/coss-ui/Forms/checkbox-group/` | @base-ui/react | Provides shared state to a series of checkboxes. | `Components/coss-ui/Forms/checkbox-group/README.md` |
| Combobox | `Components/coss-ui/Forms/combobox/` | @base-ui/react, lucide-react | An input combined with a list of predefined items to select. | `Components/coss-ui/Forms/combobox/README.md` |
| Composer | `Components/coss-ui/Forms/composer/` | @base-ui/react | A composer for chat and AI assistant interfaces, with a growing input, persistent actions, and optional mentions or slash commands. | `Components/coss-ui/Forms/composer/README.md` |
| Field | `Components/coss-ui/Forms/field/` | @base-ui/react | A component that provides labelling and validation for form controls. | `Components/coss-ui/Forms/field/README.md` |
| Fieldset | `Components/coss-ui/Forms/fieldset/` | @base-ui/react | A native fieldset element with a legend. | `Components/coss-ui/Forms/fieldset/README.md` |
| Form | `Components/coss-ui/Forms/form/` | @base-ui/react | A form wrapper component that simplifies validation and submission. | `Components/coss-ui/Forms/form/README.md` |
| Input | `Components/coss-ui/Forms/input/` | @base-ui/react | A native input element. | `Components/coss-ui/Forms/input/README.md` |
| Input Group | `Components/coss-ui/Forms/input-group/` | class-variance-authority | A flexible component for grouping inputs with addons, buttons, and other elements. | `Components/coss-ui/Forms/input-group/README.md` |
| Label | `Components/coss-ui/Forms/label/` | @base-ui/react | Renders an accessible label associated with controls. | `Components/coss-ui/Forms/label/README.md` |
| Number Field | `Components/coss-ui/Forms/number-field/` | @base-ui/react, lucide-react | A numeric input element with increment and decrement buttons, and a scrub area. | `Components/coss-ui/Forms/number-field/README.md` |
| OTP Field | `Components/coss-ui/Forms/otp-field/` | @base-ui/react | A segmented input for one-time passwords and verification codes. | `Components/coss-ui/Forms/otp-field/README.md` |
| Radio Group | `Components/coss-ui/Forms/radio-group/` | @base-ui/react | A set of checkable buttons where no more than one of the buttons can be checked at a time. | `Components/coss-ui/Forms/radio-group/README.md` |
| Segmented Control | `Components/coss-ui/Forms/segmented-control/` | @base-ui/react | A visual pattern for presenting related choices, navigation destinations, filters, or content views. | `Components/coss-ui/Forms/segmented-control/README.md` |
| Select | `Components/coss-ui/Forms/select/` | @base-ui/react, class-variance-authority, lucide-react | A common form component for choosing a predefined value in a dropdown menu. | `Components/coss-ui/Forms/select/README.md` |
| Slider | `Components/coss-ui/Forms/slider/` | @base-ui/react | An input where the user selects a value from within a given range. | `Components/coss-ui/Forms/slider/README.md` |
| Switch | `Components/coss-ui/Forms/switch/` | @base-ui/react | A control that indicates whether a setting is on or off. | `Components/coss-ui/Forms/switch/README.md` |
| Textarea | `Components/coss-ui/Forms/textarea/` | @base-ui/react | A native textarea element. | `Components/coss-ui/Forms/textarea/README.md` |
| Toggle | `Components/coss-ui/Forms/toggle/` | @base-ui/react, class-variance-authority | A two-state button that can be toggled on or off. | `Components/coss-ui/Forms/toggle/README.md` |
| Toggle Group | `Components/coss-ui/Forms/toggle-group/` | @base-ui/react, class-variance-authority | Provides a shared state to a series of toggle buttons. | `Components/coss-ui/Forms/toggle-group/README.md` |

### Components/coss-ui/Navigation (6 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Breadcrumb | `Components/coss-ui/Navigation/breadcrumb/` | @base-ui/react, lucide-react | Displays the path to the current resource using a hierarchy of links. | `Components/coss-ui/Navigation/breadcrumb/README.md` |
| Command | `Components/coss-ui/Navigation/command/` | @base-ui/react, lucide-react | A command palette component built with Dialog and Autocomplete for searching and executing commands. | `Components/coss-ui/Navigation/command/README.md` |
| Pagination | `Components/coss-ui/Navigation/pagination/` | @base-ui/react, lucide-react | A pagination with page navigation, next and previous links. | `Components/coss-ui/Navigation/pagination/README.md` |
| Sidebar | `Components/coss-ui/Navigation/sidebar/` | @base-ui/react, class-variance-authority, lucide-react | A composable, collapsible app sidebar with provider, header, content groups, menus and a mobile sheet variant. | `Components/coss-ui/Navigation/sidebar/README.md` |
| Tabs | `Components/coss-ui/Navigation/tabs/` | @base-ui/react | A component for toggling between related panels on the same page. | `Components/coss-ui/Navigation/tabs/README.md` |
| Toolbar | `Components/coss-ui/Navigation/toolbar/` | @base-ui/react | A container for grouping a set of buttons and controls. | `Components/coss-ui/Navigation/toolbar/README.md` |

### Components/coss-ui/Overlays (9 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Alert Dialog | `Components/coss-ui/Overlays/alert-dialog/` | @base-ui/react | A dialog that requires user response to proceed. | `Components/coss-ui/Overlays/alert-dialog/README.md` |
| Context Menu | `Components/coss-ui/Overlays/context-menu/` | @base-ui/react, lucide-react | A menu that appears at the pointer on right click or long press. | `Components/coss-ui/Overlays/context-menu/README.md` |
| Dialog | `Components/coss-ui/Overlays/dialog/` | @base-ui/react, lucide-react | A popup that opens on top of the entire page. | `Components/coss-ui/Overlays/dialog/README.md` |
| Drawer | `Components/coss-ui/Overlays/drawer/` | @base-ui/react, lucide-react | A panel that slides in from the edge of the screen with swipe gestures, snap points, and nested drawer support. | `Components/coss-ui/Overlays/drawer/README.md` |
| Menu | `Components/coss-ui/Overlays/menu/` | @base-ui/react, lucide-react | A list of actions in a dropdown, enhanced with keyboard navigation. | `Components/coss-ui/Overlays/menu/README.md` |
| Popover | `Components/coss-ui/Overlays/popover/` | @base-ui/react | An accessible popup anchored to a button. | `Components/coss-ui/Overlays/popover/README.md` |
| Preview Card | `Components/coss-ui/Overlays/preview-card/` | @base-ui/react | A popup that appears when a link is hovered, showing a preview for sighted users. | `Components/coss-ui/Overlays/preview-card/README.md` |
| Sheet | `Components/coss-ui/Overlays/sheet/` | @base-ui/react, lucide-react | A flyout that opens from the side of the screen, based on the dialog component. | `Components/coss-ui/Overlays/sheet/README.md` |
| Tooltip | `Components/coss-ui/Overlays/tooltip/` | @base-ui/react | A popup that appears when an element is hovered or focused, showing a hint for sighted users. | `Components/coss-ui/Overlays/tooltip/README.md` |

### Components/coss-ui/Data Display (9 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Avatar | `Components/coss-ui/Data Display/avatar/` | @base-ui/react | An image element with a fallback for representing the user. | `Components/coss-ui/Data Display/avatar/README.md` |
| Badge | `Components/coss-ui/Data Display/badge/` | @base-ui/react, class-variance-authority | A badge or a component that looks like a badge. | `Components/coss-ui/Data Display/badge/README.md` |
| Card | `Components/coss-ui/Data Display/card/` | @base-ui/react | A content container for grouping related information. | `Components/coss-ui/Data Display/card/README.md` |
| Empty | `Components/coss-ui/Data Display/empty/` | class-variance-authority | A container for displaying empty state information. | `Components/coss-ui/Data Display/empty/README.md` |
| Frame | `Components/coss-ui/Data Display/frame/` | — | A framed container for grouping related information. | `Components/coss-ui/Data Display/frame/README.md` |
| Group | `Components/coss-ui/Data Display/group/` | @base-ui/react, class-variance-authority | A component for visually grouping a series of controls. | `Components/coss-ui/Data Display/group/README.md` |
| Kbd | `Components/coss-ui/Data Display/kbd/` | — | A component for displaying keyboard keys and shortcuts. | `Components/coss-ui/Data Display/kbd/README.md` |
| Meter | `Components/coss-ui/Data Display/meter/` | @base-ui/react | A graphical display of a numeric value within a range. | `Components/coss-ui/Data Display/meter/README.md` |
| Table | `Components/coss-ui/Data Display/table/` | @base-ui/react | A simple table component for displaying tabular data. | `Components/coss-ui/Data Display/table/README.md` |

### Components/coss-ui/Feedback (5 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Alert | `Components/coss-ui/Feedback/alert/` | class-variance-authority | A callout for displaying important information. | `Components/coss-ui/Feedback/alert/README.md` |
| Progress | `Components/coss-ui/Feedback/progress/` | @base-ui/react | Displays the status of a task that takes a long time. | `Components/coss-ui/Feedback/progress/README.md` |
| Skeleton | `Components/coss-ui/Feedback/skeleton/` | — | A loading state skeleton for your components. | `Components/coss-ui/Feedback/skeleton/README.md` |
| Spinner | `Components/coss-ui/Feedback/spinner/` | lucide-react | An indicator that can be used to show a loading state. | `Components/coss-ui/Feedback/spinner/README.md` |
| Toast | `Components/coss-ui/Feedback/toast/` | @base-ui/react, lucide-react | A temporary notification that appears on screen to inform users. | `Components/coss-ui/Feedback/toast/README.md` |

### Components/coss-ui/Layout (4 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Accordion | `Components/coss-ui/Layout/accordion/` | @base-ui/react, lucide-react | A set of collapsible panels with headings and content. | `Components/coss-ui/Layout/accordion/README.md` |
| Collapsible | `Components/coss-ui/Layout/collapsible/` | @base-ui/react | A collapsible panel controlled by a button trigger. | `Components/coss-ui/Layout/collapsible/README.md` |
| Scroll Area | `Components/coss-ui/Layout/scroll-area/` | @base-ui/react | A native scroll container with custom scrollbars. | `Components/coss-ui/Layout/scroll-area/README.md` |
| Separator | `Components/coss-ui/Layout/separator/` | @base-ui/react | A separator element accessible to screen readers. | `Components/coss-ui/Layout/separator/README.md` |

### Components/coss-ui/Chat (20 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Chat Bubble | `Components/coss-ui/Chat/chat-bubble/` | @base-ui/react | Chat Bubble — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-bubble/README.md` |
| Chat Collapsible Message | `Components/coss-ui/Chat/chat-collapsible-message/` | lucide-react | Chat Collapsible Message — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-collapsible-message/README.md` |
| Chat Conversation | `Components/coss-ui/Chat/chat-conversation/` | — | Chat Conversation — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-conversation/README.md` |
| Chat Date Pill | `Components/coss-ui/Chat/chat-date-pill/` | — | Chat Date Pill — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-date-pill/README.md` |
| Chat Delivery Indicator | `Components/coss-ui/Chat/chat-delivery-indicator/` | lucide-react | Chat Delivery Indicator — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-delivery-indicator/README.md` |
| Chat Jump To Latest Button | `Components/coss-ui/Chat/chat-jump-to-latest-button/` | lucide-react | Chat Jump To Latest Button — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-jump-to-latest-button/README.md` |
| Chat Members | `Components/coss-ui/Chat/chat-members/` | — | Chat Members — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-members/README.md` |
| Chat Message | `Components/coss-ui/Chat/chat-message/` | — | Chat Message — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message/README.md` |
| Chat Message Actions | `Components/coss-ui/Chat/chat-message-actions/` | lucide-react | Chat Message Actions — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message-actions/README.md` |
| Chat Message Bubble | `Components/coss-ui/Chat/chat-message-bubble/` | motion | Chat Message Bubble — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message-bubble/README.md` |
| Chat Message Info | `Components/coss-ui/Chat/chat-message-info/` | — | Chat Message Info — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message-info/README.md` |
| Chat Message Layout | `Components/coss-ui/Chat/chat-message-layout/` | @base-ui/react | Chat Message Layout — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message-layout/README.md` |
| Chat Message Text | `Components/coss-ui/Chat/chat-message-text/` | — | Chat Message Text — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-message-text/README.md` |
| Chat Reaction Chip | `Components/coss-ui/Chat/chat-reaction-chip/` | motion | Chat Reaction Chip — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-reaction-chip/README.md` |
| Chat Reaction Picker | `Components/coss-ui/Chat/chat-reaction-picker/` | lucide-react | Chat Reaction Picker — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-reaction-picker/README.md` |
| Chat Reply Preview | `Components/coss-ui/Chat/chat-reply-preview/` | lucide-react, motion | Chat Reply Preview — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-reply-preview/README.md` |
| Chat Reply Reference | `Components/coss-ui/Chat/chat-reply-reference/` | lucide-react | Chat Reply Reference — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-reply-reference/README.md` |
| Chat States | `Components/coss-ui/Chat/chat-states/` | — | Chat States — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-states/README.md` |
| Chat Typing Indicator | `Components/coss-ui/Chat/chat-typing-indicator/` | motion | Chat Typing Indicator — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-typing-indicator/README.md` |
| Chat Unread Divider | `Components/coss-ui/Chat/chat-unread-divider/` | — | Chat Unread Divider — part of the coss ui chat component set; see shared/chat-demo/ for a full assembled conversation. | `Components/coss-ui/Chat/chat-unread-divider/README.md` |

## Components: Keyline Icons (20200 items)

Every icon from `@keyline-icons/react`, extracted as individual files by style (stroke, two-tone, duotone, fill; rounded/sharp), 24x24 grid, built for shadcn/ui. Install in a project with `npm i @keyline-icons/react`. MIT License. Pulled 2026-12-12 as data (no install commands run, no code executed). Index: `Components/Keyline-Icons/README.md`. Manifest: `docs/components-keyline-icons.json`. Refresh with `python3 scripts/pull-keyline-icons.py`.

| Category | Items |
|---|---:|
| Components/Keyline-Icons/stroke | 2525 |
| Components/Keyline-Icons/two-tone | 2525 |
| Components/Keyline-Icons/duotone | 2525 |
| Components/Keyline-Icons/fill | 2525 |
| Components/Keyline-Icons/sharp-stroke | 2525 |
| Components/Keyline-Icons/sharp-two-tone | 2525 |
| Components/Keyline-Icons/sharp-duotone | 2525 |
| Components/Keyline-Icons/sharp-fill | 2525 |

### Components/Keyline-Icons/stroke (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Stroke (rounded) | `Components/Keyline-Icons/stroke/` | — | 2525 stroke (rounded) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react. | `Components/Keyline-Icons/stroke/README.md` |

### Components/Keyline-Icons/two-tone (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Two-tone (rounded) | `Components/Keyline-Icons/two-tone/` | — | 2525 two-tone (rounded) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/two-tone. | `Components/Keyline-Icons/two-tone/README.md` |

### Components/Keyline-Icons/duotone (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Duotone (rounded) | `Components/Keyline-Icons/duotone/` | — | 2525 duotone (rounded) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/duotone. | `Components/Keyline-Icons/duotone/README.md` |

### Components/Keyline-Icons/fill (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Fill (rounded) | `Components/Keyline-Icons/fill/` | — | 2525 fill (rounded) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/fill. | `Components/Keyline-Icons/fill/README.md` |

### Components/Keyline-Icons/sharp-stroke (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Stroke (sharp) | `Components/Keyline-Icons/sharp-stroke/` | — | 2525 stroke (sharp) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/sharp. | `Components/Keyline-Icons/sharp-stroke/README.md` |

### Components/Keyline-Icons/sharp-two-tone (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Two-tone (sharp) | `Components/Keyline-Icons/sharp-two-tone/` | — | 2525 two-tone (sharp) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/sharp/two-tone. | `Components/Keyline-Icons/sharp-two-tone/README.md` |

### Components/Keyline-Icons/sharp-duotone (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Duotone (sharp) | `Components/Keyline-Icons/sharp-duotone/` | — | 2525 duotone (sharp) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/sharp/duotone. | `Components/Keyline-Icons/sharp-duotone/README.md` |

### Components/Keyline-Icons/sharp-fill (1 items)

| Item | Path | Dependencies | What it does | Example |
|---|---|---|---|---|
| Keyline Icons — Fill (sharp) | `Components/Keyline-Icons/sharp-fill/` | — | 2525 fill (sharp) icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: @keyline-icons/react/sharp/fill. | `Components/Keyline-Icons/sharp-fill/README.md` |

**All 2525 distinct icon names** (each in every style above; per-style indexes with file links are in each style folder's README):

AArrowDown, AArrowUp, ATextCursor, Abacus, AccentGrave, Accessibility, Activity, ActivitySparkles, AirVent, Airplay, Airpods, AirpodsOpen, AlarmClock, AlarmClockAlert, AlarmClockCheck, AlarmClockMinus, AlarmClockPlus, AlarmClockX, AlarmSmoke, Alert, AlertDouble, Alien, AlignCenterHorizontal, AlignCenterVertical, AlignEndHorizontal, AlignEndVertical, AlignHorizontalDistributeCenter, AlignHorizontalDistributeEnd, AlignHorizontalDistributeStart, AlignHorizontalJustifyCenter, AlignHorizontalJustifyEnd, AlignHorizontalJustifyStart, AlignHorizontalSpaceAround, AlignHorizontalSpaceBetween, AlignOffsetBottom, AlignOffsetLeft, AlignOffsetRight, AlignOffsetTop, AlignStartHorizontal, AlignStartVertical, AlignVerticalDistributeCenter, AlignVerticalDistributeEnd, AlignVerticalDistributeStart, AlignVerticalSpaceAround, AlignVerticalSpaceBetween, Alt, AmericanFootball, Anchor, Anchor2, Angle, Aperture, AppCheck, AppDot, AppMinus, AppPlus, AppWindow, AppWindow2, AppWindowCheck, AppWindowCursor, AppWindowFrown, AppWindowMinus, AppWindowOff, AppWindowPlus, AppWindowShield, AppWindowSparkles, AppWindowTerminal, AppWindowX, AppX, Apple, Archive, ArchiveX, Armchair, ArrowBigDown, ArrowBigDownDash, ArrowBigDownShort, ArrowBigLeft, ArrowBigLeftDash, ArrowBigLeftShort, ArrowBigRight, ArrowBigRightDash, ArrowBigRightShort, ArrowBigUp, ArrowBigUpDash, ArrowBigUpShort, ArrowDown, ArrowDownDashedPanel, ArrowDownLeft, ArrowDownLeftDashedPanel, ArrowDownNarrowWide, ArrowDownRight, ArrowDownRightDashedPanel, ArrowDownThroughLine, ArrowDownToLine, ArrowDownUp, ArrowDownUp2, ArrowDownUp3, ArrowDownWideNarrow, ArrowInDownDashedPanel, ArrowInDownLeftDashedPanel, ArrowInDownRightDashedPanel, ArrowInLeftDashedPanel, ArrowInRightDashedPanel, ArrowInUpDashedPanel, ArrowInUpLeftDashedPanel, ArrowInUpRightDashedPanel, ArrowLeft, ArrowLeftDashedPanel, ArrowLeftRight, ArrowLeftRight2, ArrowLeftRight3, ArrowLeftThroughLine, ArrowLeftToLine, ArrowPull, ArrowRight, ArrowRightDashedPanel, ArrowRightLeft, ArrowRightLeft2, ArrowRightLeft3, ArrowRightLeft4, ArrowRightThroughLine, ArrowRightToLine, ArrowSwap, ArrowUTurnDownLine, ArrowUTurnDownLineFlip, ArrowUTurnLeft, ArrowUTurnLeftLine, ArrowUTurnLeftLineFlip, ArrowUTurnRight, ArrowUTurnRightLine, ArrowUTurnRightLineFlip, ArrowUTurnUpLine, ArrowUTurnUpLineFlip, ArrowUp, ArrowUpDashedPanel, ArrowUpDown, ArrowUpDown2, ArrowUpDown3, ArrowUpLeft, ArrowUpLeftDashedPanel, ArrowUpNarrowWide, ArrowUpRight, ArrowUpRightDashedPanel, ArrowUpThroughLine, ArrowUpToLine, ArrowUpWideNarrow, AspectRatio, Asterisk, At, Atm, Atom, AudioLines, AudioLinesLow, AudioLinesMid, AudioLinesSearch, AudioLinesSparkles, Avocado, Award, Baby2Boy, Baby2Girl, BabyBoy, BabyGirl, Backpack, Badge, BadgeAlert, BadgeCheck, BadgeCode, BadgeDollarSign, BadgeInfo, BadgeMinus, BadgePercent, BadgePlus, BadgeQuestion, BadgeStar, BadgeTerminal, BadgeX, BaggageClaim, Ban, BanSquare, BanSquareFlip, Banana, Bandage, BandageSparkles, Banknote, Banknote2, Banknote2Check, Banknote2Minus, Banknote2Plus, Banknote2X, BanknoteCheck, BanknoteMinus, BanknotePlus, BanknoteX, BarChart, BarChart2, BarChart2Down, BarChart2HorizontalEnd, BarChart2HorizontalStart, BarChartDown, BarChartHorizontalEnd, BarChartHorizontalStart, Barn, BarsProgress, Baseball, Baseline, BaselineShift, Basketball, Bath, Battery, BatteryCharging, BatteryFull, BatteryLow, BatteryMedium, BatterySparkles, Bed, BedBunk, BedDouble, BedSingle, Bee, Beef, Beehouse, Beer, BeforeAndAfter, Bell, BellCheck, BellDot, BellMinus, BellOff, BellPlus, BellRing, BellSparkles, BellX, BellZ, BellZap, Bike, Bike2, Bike2Off, BikeFast, BikeOff, Bikini, Bin, Bin2, BinOff, BinX, Binary, Binoculars, Bird, Bitcoin, Blinds, Blocks, Blocks2, BloodPressure, Bluetooth, BluetoothConnected, BluetoothSearching, Blur, Bold, Bolt, Bomb, Bone, BoneFractured, Book, BookCheck, BookLock, BookMinus, BookOpen, BookOpen2, BookOpenSparkles, BookOpenText, BookPlus, BookX, Bookmark, BookmarkCheck, BookmarkOff, BookmarkPlus, BookmarkStar, BookmarkX, Bookmarks, BoomBox, BorderBottom, BorderInside, BorderInsideHorizontal, BorderInsideVertical, BorderLeft, BorderRight, BorderTop, Bot, BotCircle, BotCloud, BotDroplet, BotFrown, BotHeart, BotMessage, BotNetwork, BotOff, BotPlus, BotSimple, BotSquare, BotStar, Bottle, BottleBaby, BottleBeer, BottleChampagne, BottlePump, BottleSoda, BottleWine, BowTie, BowlingBall, Box, Boy, Bra, BraceLeft, BraceRight, Braces, BracesEllipsis, BracketArrowDown, BracketArrowLeft, BracketArrowRight, BracketArrowUp, BracketLeft, BracketRight, Brackets, BracketsEllipsis, Brain, BrainCircuit, BrainCog, BrainOff, BrainSide, BrainSparkles, Breakfast, BrickWall, Bridge, Briefcase, BriefcaseArrowDown, BriefcaseMedical, BriefcaseOff, Broadcast, Broom, BroomSparkles, Brush, Bubbles, BubblesSparkles, Bug, Building, BuildingComplex, Buildings, BurgerBoxHot, Bus, BusDoubleDecker, BusFront, BusOff, Cabin, Cable, CableCar, Cake, Calculator, CalculatorSparkles, Calendar, CalendarAlert, CalendarArrowDown, CalendarArrowLeft, CalendarArrowRight, CalendarArrowUp, CalendarCheck, CalendarClock, CalendarCog, CalendarDays, CalendarLock, CalendarMinus, CalendarOff, CalendarPen, CalendarPlus, CalendarQuestion, CalendarSearch, CalendarSparkles, CalendarStar, CalendarUser, CalendarX, CalendarZap, Camera, CameraOff, CameraSparkles, CanSoda, Cap, Captions, CaptionsOff, CaptionsSparkles, Capture, Car, CarBattery, CarElectric, CarFront, CarFrontOff, CarOff, CarSparkles, CarTaxi, CarTaxiFront, CarTaxiFrontOff, CarWash, Caravan, CardChip, CardSim, CaretDown, CaretLeft, CaretRight, CaretUp, CaseLower, CaseSensitive, CaseUpper, CassetteTape, Cast, CastAlert, CastPause, CastX, Castle, Cctv, CctvOff, Champagne, ChartArea, ChartAreaSparkles, ChartAreaStacked, ChartBar, ChartBarBig, ChartBarSparkles, ChartBarStacked, ChartBullet, ChartCandlestick, ChartColumn, ChartColumnBig, ChartColumnSparkles, ChartColumnStacked, ChartDiagram, ChartForecast, ChartFunnel, ChartGantt, ChartGanttSparkles, ChartLine, ChartLineDecreasing, ChartLineDown, ChartLineIncreasing, ChartLineIncreasingSparkles, ChartLineSparkles, ChartLineUp, ChartNetwork, ChartNoAxesCombined, ChartNoAxesCombinedSparkles, ChartPie, ChartPyramid, ChartScatter, ChartScatter3d, ChartScatterBubble, ChartScatterBubbleSparkles, ChartScatterSparkles, ChartSpline, ChartSplineSparkles, ChartStockDown, ChartStockUp, ChartTreeMap, ChartWaterfall, Check, ChefHat, ChessRook, ChevronDown, ChevronDownToLine, ChevronLeft, ChevronLeftToLine, ChevronRight, ChevronRightToLine, ChevronUp, ChevronUpToLine, ChevronsCompactFourDirections, ChevronsDown, ChevronsDown1, ChevronsDown2, ChevronsDown3, ChevronsDownUp, ChevronsFourDirections, ChevronsLeft, ChevronsLeftRight, ChevronsLeftRightEllipsis, ChevronsRight, ChevronsUp, ChevronsUp1, ChevronsUp2, ChevronsUp3, ChevronsUpDown, Church, Cigarette, CigaretteOff, Circle, CircleActivity, CircleAlert, CircleAlignOffsetBottom, CircleAlignOffsetLeft, CircleAlignOffsetRight, CircleAlignOffsetTop, CircleArrowDown, CircleArrowDownLeft, CircleArrowDownRight, CircleArrowLeft, CircleArrowRight, CircleArrowUTurnLeft, CircleArrowUTurnRight, CircleArrowUp, CircleArrowUpLeft, CircleArrowUpRight, CircleAsterisk, CircleBarChart, CircleBarChart2, CircleBarChart2Down, CircleBarChart2HorizontalEnd, CircleBarChart2HorizontalStart, CircleBarChartDown, CircleBarChartHorizontalEnd, CircleBarChartHorizontalStart, CircleBookmark, CircleBraces, CircleCaretDown, CircleCaretLeft, CircleCaretRight, CircleCaretUp, CircleCheck, CircleCheckLine, CircleCheckPlus, CircleCheckSparkles, CircleChevronDown, CircleChevronLeft, CircleChevronRight, CircleChevronUp, CircleChevronsDown, CircleChevronsLeft, CircleChevronsRight, CircleChevronsUp, CircleCursor, CircleDashed, CircleDashedCheck, CircleDashedFull, CircleDashedHalf, CircleDashedMinus, CircleDashedPlus, CircleDashedQuarter, CircleDashedSparkles, CircleDashedThreeQuarter, CircleDashedUser, CircleDiamond, CircleDiff, CircleDivide, CircleDollarSign, CircleDot, CircleDotDashed, CircleDotLock, CircleEqual, CircleEuro, CircleFiveEighth, CircleFull, CircleFunction, CircleHalf, CircleHeart, CircleIndianRupee, CircleJapaneseYen, CircleListFilter, CircleMenu, CircleMinus, CircleMoon, CircleMoreHorizontal, CircleMoreVertical, CircleNavigation, CircleOff, CirclePause, CirclePen, CirclePercent, CirclePi, CirclePlay, CirclePlayOff, CirclePlus, CirclePoundSterling, CircleProgressArrowDown, CircleProgressArrowUp, CircleProgressCheck, CircleProgressHalf, CircleProgressPause, CircleProgressPlay, CircleProgressPlus, CircleProgressQuarter, CircleProgressStop, CircleProgressThreeQuarter, CircleProgressX, CircleQuarter, CircleQuestion, CircleRadical, CircleRecord, CircleSearch, CircleSevenEighth, CircleSigma, CircleSlash, CircleSlash2, CircleSpeedLines, CircleSquare, CircleSquareDashed, CircleStar, CircleStop, CircleSwissFranc, CircleThreeEighth, CircleThreeQuarter, CircleTrendingDown, CircleTrendingUp, CircleTrendingUpSparkles, CircleUser, CircleVolumeLow, CircleX, CircleZap, Circles, CirclesCheck, CirclesDashed, CirclesFive, CirclesThree, CircuitBoard, Clapperboard, ClapperboardOff, Clarinet, Clipboard, ClipboardAlert, ClipboardCheck, ClipboardCode, ClipboardCopy, ClipboardHeart, ClipboardList, ClipboardMinus, ClipboardOff, ClipboardPaste, ClipboardPlus, ClipboardTerminal, ClipboardType, ClipboardX, Clock, Clock1, Clock10, Clock11, Clock12, Clock2, Clock3, Clock4, Clock5, Clock6, Clock7, Clock8, Clock9, ClockAlert, ClockArrowDown, ClockArrowLeft, ClockArrowRight, ClockArrowUp, ClockCheck, ClockFading, ClockMinus, ClockPlus, ClockSparkles, ClockX, ClockZap, ClothesButton, Cloud, CloudAlert, CloudCheck, CloudClock, CloudCog, CloudDownload, CloudDrizzle, CloudFog, CloudHail, CloudLightning, CloudLightningRain, CloudMoon, CloudMoonLightning, CloudMoonRain, CloudNetwork, CloudOff, CloudPackage, CloudPlay, CloudPlus, CloudRain, CloudRainHeavy, CloudRainWind, CloudRainbow, CloudSearch, CloudShield, CloudSignal, CloudSleet, CloudSnow, CloudSparkles, CloudSun, CloudSunLightning, CloudSunRain, CloudSync, CloudTerminal, CloudUpload, CloudX, Clouds, Clover, Club, CocktailTropical, Code, CodePanel, CodeXml, Coffee, CoffeeMaker, CoffeePot, Cog, CogDot, Coin, Coins, Colon, Columns2, Columns3, Columns4, Comma, Command, Compact, Compass, CompassOff, ComputerClassic, ConciergeBell, Cone, Connection, Connections, Construction, Contacts, Container, ContextMenu, Cookie, CookingPot, CookingPotOff, Copy, CopyArrowRight, CopyCheck, CopyMinus, CopyOff, CopyPlus, CopyX, Copyright, CornerChamfer, CornerDownLeft, CornerDownRight, CornerInverted, CornerLeftDown, CornerLeftUp, CornerNotch, CornerRightDown, CornerRightUp, CornerSharp, Couch, Coupon, Cpu, CpuSparkles, Crane, CreditCard, CreditCard2, CreditCard2Sparkles, CreditCardCheck, CreditCardMinus, CreditCardOff, CreditCardPlus, CreditCardSparkles, CreditCardX, CricketBat, Croissant, Crop, Cross, Crosshair, CrosshairX, Crown, Cuboid, CupSoda, Cupcake, Cursor, CursorClick, CursorDashedPanel, CursorOff, CursorPanel, CursorSignal, CursorSparkles, CursorText, CursorWindow, Curtains, CurtainsOpen, Curves, Cylinder, Database, DatabaseArrowDown, DatabaseArrowLeft, DatabaseArrowRight, DatabaseArrowUp, DatabaseCheck, DatabaseCog, DatabaseMinus, DatabaseNetwork, DatabaseOff, DatabasePlus, DatabaseSparkles, DatabaseX, DatabaseZap, Delete, DeleteForward, Desk, DeskOffice, DiagramPredecessor, DiagramProject, DiagramSubtask, DiagramSuccessor, Diamond, DiamondAlert, DiamondCheck, DiamondDot, DiamondMinus, DiamondNodes, DiamondPlus, Diamonds, Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Dice6Horizontal, DiceD10, DiceD12, DiceD20, DiceD4, DiceD8, Diff, Directions, Disc, Divide, Dna, DollarSign, DollarSignSparkles, Donut, Door, DoorOpen, Dot, DoubleCheck, Download, DraftingCompass, Dress, Drill, Droplet, DropletDegree, DropletHalf, DropletOff, Droplets, Drum, Drumstick, Dumbbell, Ear, EarListen, EarWaveform, Earbuds, EarbudsOff, Earth, EaseIn, EaseInOut, EaseLinear, EaseOut, Easel, EaselChart, EaselSparkles, EighthNote, EighthNotePlus, Eject, ElectricKettle, Elevator, Equal, EqualApproximately, EqualApproximatelyNot, EqualNot, Eraser, EraserSparkles, Escalator, Escape, EthernetPort, Euro, EvCharger, EvChargerOff, ExpandDashedDownLeft, ExpandDashedDownLeftBox, ExpandDashedDownRight, ExpandDashedDownRightBox, ExpandDashedUpLeft, ExpandDashedUpLeftBox, ExpandDashedUpRight, ExpandDashedUpRightBox, ExpandHorizontal, ExpandSparkles, ExpandVertical, Explosion, Eye, EyeClosed, EyeOff, EyeSparkles, FaceAngry, FaceExpressionless, FaceFrown, FaceFrustrated, FaceHeartEyes, FaceKiss, FaceLaugh, FaceNeutral, FaceRofl, FaceSmile, FaceSmilePlus, FaceSquint, FaceStarEyes, FaceSunglasses, FaceTearsJoy, FaceTongue, Facemask, Factory, FastForward, Fax, Feather, Feather2, Fence, FerrisWheel, File, FileAac, FileAi, FileAlert, FileArrowDown, FileArrowLeft, FileArrowRight, FileArrowUp, FileAudio, FileBmp, FileChartColumn, FileCheck, FileCode, FileCog, FileCs, FileCss, FileCsv, FileDiff, FileDoc, FileExe, FileGif, FileHeic, FileHtml, FileImage, FileJava, FileJpg, FileJs, FileJson, FileJsx, FileKey, FileLock, FileM4p, FileMd, FileMdx, FileMinus, FileMov, FileMp3, FileMp4, FileOff, FileOtf, FilePdf, FilePhp, FilePlus, FilePng, FilePpt, FilePsd, FilePy, FileQuestion, FileRaw, FileRb, FileSearch, FileSh, FileSignature, FileSparkles, FileSpreadsheet, FileSql, FileSvg, FileTerminal, FileText, FileTiff, FileTsx, FileTtf, FileTxt, FileType, FileTypeCorner, FileVideo, FileWav, FileX, FileXls, FileXml, FileYml, FileZap, FileZip, Files, Film, FilmPlus, FilmReel, FilmScan, FilmSparkles, Filter, FilterDashedPanel, FilterOff, FingerprintPattern, FireExtinguisher, FireTruck, Fish, FitHeight, FitWidth, Flag, FlagChequered, FlagHill, FlagOff, FlagSwallowtail, FlagTriangleRight, Flame, Flame2, FlameOff, Flashlight, FlashlightOff, FlaskConical, FlaskConicalBan, FlaskConicalOff, FlaskRound, Flip2Horizontal, Flip2Vertical, Flip3Horizontal, Flip3Vertical, FlipHorizontal, FlipVertical, FlowDelay, FlowDisplay, FlowDocument, FlowDocuments, FlowLoopLimit, FlowManualInput, FlowManualOperation, FlowOffPage, FlowSort, FlowStoredData, FlowTerminator, Flower, Focus, FoldHorizontal, FoldVertical, Folder, FolderArrowDown, FolderArrowLeft, FolderArrowRight, FolderArrowUp, FolderArrowUpRight, FolderCheck, FolderCog, FolderDashed, FolderLines, FolderMinus, FolderOpen, FolderPen, FolderPlus, FolderSearch, FolderSparkles, FolderTree, FolderX, FolderZap, FolderZip, Folders, Footprints, Forward, Fountain, Frame, FryingPan, Fuel, Fullscreen, Fullscreen2, FullscreenExit, FullscreenExit2, Function, GalleryHorizontal, GalleryHorizontalEnd, GalleryHorizontalStart, GalleryImage, GalleryPlay, GalleryThumbnails, GalleryVertical, GalleryVerticalEnd, GalleryVerticalStart, Gamepad, GamepadDirectional, GamepadOff, GamepadRetro, Garage, GarageOpen, GateAnd, GateBuffer, GateBufferTriState, GateNand, GateNor, GateNot, GateOr, GateXnor, GateXor, Gauge, GaugeAlert, GaugeDashedHalf, GaugeHigh, GaugeLow, Gavel, Gearbox, Gem, Ghost, Gif, Gift, GiftSparkles, Girl, GitArrowRight, GitBranch, GitBranchCheck, GitBranchMinus, GitBranchPlus, GitCheck, GitCommitHorizontal, GitCommitVertical, GitCompare, GitCompareArrows, GitConnection, GitFork, GitGraph, GitJoin, GitMerge, GitMergeConflict, GitMergeQueue, GitPullRequest, GitPullRequestArrow, GitPullRequestCheck, GitPullRequestClosed, GitPullRequestCreate, GitPullRequestCreateArrow, GitPullRequestDraft, GitPullRequestPlus, GitRefresh, GitReturn, GitX, GlassWater, Glasses, Globe, GlobeCheck, GlobeClock, GlobeCog, GlobeCursor, GlobeNetwork, GlobeOff, GlobePlus, GlobeSearch, GlobeShield, GlobeX, GoldBars, GolfHole, GradientLinear, GraduationCap, Grape, GreaterThan, GreaterThanEqual, Grid2x2, Grid2x2Check, Grid2x2Plus, Grid2x2X, Grid2x3, Grid3x2, Grid3x3, GridCircles, GridCirclesCheck, GridCirclesPlus, GridCirclesX, GridDots, GridMasonry, GridSquares, GridSquaresCheck, GridSquaresPlus, GridSquaresX, Grill, Grip, GripHorizontal, GripVertical, Gripper, Group, Guesthouse, Guidepoint, GuidepointArrowDown, GuidepointArrowUp, GuidepointVerticalArrowLeft, GuidepointVerticalArrowRight, Guitar, Gun, HairDryer, Hamburger, Hammer, HandBell, HandClosed, HandCoins, HandHeart, HandOpen, HandOpenOff, HandPointer, HandPointerDown, HandPointerLeft, HandPointerRight, HandPointerSparkles, HandSparkles, Handbag, HandbagSearch, HandbagSparkles, Hanger, HardDrive, HardDriveAlert, HardDriveCheck, HardDrivePlus, HardDriveX, HardHat, Hash, Hat, HatGlasses, HazardLight, Haze, Heading, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, Headlight, Headphones, HeadphonesOff, Headset, Headset2, HeadsetOff, Heart, HeartCrack, HeartHandshake, HeartOff, HeartPlus, HeartPulse, HeartSparkles, HeartZap, Hearts, Heater, Helicopter, Hexagon, HexagonFiveSixth, HexagonFull, HexagonHalf, HexagonQuarter, HexagonThird, HexagonThreeQuarter, HexagonTwoThird, Hexagons, Highlighter, History, HistoryCheck, HistoryCog, HistoryPause, HistoryX, HockeyPuck, HockeySticks, Home, HomeCheck, HomeHeart, HomePlay, HomePlus, HomeSimple, HomeSmile, HomeX, HomeZap, Homes, Hook, Hospital, HotTea, HotTub, Hotel, Hourglass, HourglassEnd, HourglassHalf, HourglassStart, House, HouseAlert, HouseCast, HouseCheck, HouseChimney, HouseCog, HouseCrack, HouseHeart, HouseOff, HousePlay, HousePlug, HousePlus, HouseSimple, HouseSparkles, HouseWifi, HouseX, HouseZap, Houses, Humidity, IceSkate, IdBadge, IdCard, IdCardSparkles, Iframe, IframeOff, Image, ImageAlignLeft, ImageAlignRight, ImageArrowDown, ImageArrowLeft, ImageArrowRight, ImageArrowUp, ImageCheck, ImageInline, ImageMinus, ImageOff, ImagePen, ImagePlay, ImagePlus, ImageScan, ImageSearch, ImageSparkles, ImageWrapLeft, ImageWrapRight, ImageX, Images, Inbox, InboxArrowDown, InboxArrowUp, InboxCheck, InboxDot, InboxSparkles, Inboxes, IndianRupee, Infinity, Info, Input, InputCursor, InputSparkles, InputTextCursor, Italic, IvBag, Jacket, JapaneseYen, JerryCan, Joystick, Kerning, Key, KeyOff, KeyRound, KeySquare, Keyboard, KeyboardLock, KeyboardOff, Keyframes, Lambda, Lamp, LampCeiling, LampDesk, LampFloor, Landmark, Language, LanguageSparkles, Laptop, LaptopOff, LaptopSmartphone, LaptopSmartphoneOff, LaptopSparkles, Lasso, LaundryBasket, LayerArrowDown, LayerArrowUp, LayerBoxes, LayerMask, LayerMaskOff, Layers, Layers2, Layers2Horizontal, Layers3, Layers3Horizontal, LayersArrowDown, LayersArrowUp, LayersCheck, LayersDashed, LayersHorizontal, LayersMerge, LayersMinus, LayersPlus, LayersSparkles, LayersX, LayoutBento, LayoutColumns, LayoutDashboard, LayoutDashboardPlus, Leaf, LessThan, LessThanEqual, LetterSpacing, LibraryBig, Lifebuoy, LightMax, LightMin, Lightbulb, LightbulbOff, LightbulbOn, LightbulbSparkles, Lighthouse, LineDashed, LineDiamondLeftHorizontal, LineDotLeftHorizontal, LineTriangleLeftHorizontal, Link, Link2, Link2Off, LinkPlus, Lipstick, List, ListBulletIndent, ListCheck, ListChecks, ListCollapse, ListCollapseHorizontal, ListFilter, ListFilterPlus, ListFilterX, ListIndentDecrease, ListIndentIncrease, ListMinus, ListMusic, ListNested, ListOrdered, ListPen, ListPin, ListPlus, ListSort, ListSortHorizontal, ListSparkles, ListTodo, ListTodoCircle, ListVideo, ListX, Loader, LoaderCircle, Locate, LocateFixed, LocateOff, Lock, LockCheck, LockClock, LockOff, LockPlus, LockX, LogIn, LogOut, Lotus, Luggage, Lungs, Magnet, Mail, MailAlert, MailArrowDown, MailArrowLeft, MailArrowRight, MailArrowUp, MailAsterisk, MailCheck, MailCog, MailDot, MailForward, MailMinus, MailOpen, MailPlus, MailScan, MailSearch, MailShield, MailSparkles, MailX, MailZap, Mailbox, Mails, Map, MapPin, MapPin2, MapPinCheck, MapPinHeart, MapPinMinus, MapPinOff, MapPinPlus, MapPinSearch, MapPinSparkles, MapPinX, Mars, Martini, MaskTheater, MathSymbols, Maximize, Maximize2, Megaphone, Menu, MenuSparkles, Merge, Message, MessageArrowUp, MessageCheck, MessageClock, MessageCode, MessageCog, MessageDashed, MessageDashedCheck, MessageDot, MessageLines, MessageMinus, MessageMore, MessageOff, MessagePen, MessagePlus, MessageQuestion, MessageSparkle, MessageSparkles, MessageSquare, MessageSquareAlert, MessageSquareArrowUp, MessageSquareArrowUpRight, MessageSquareCheck, MessageSquareCode, MessageSquareDashed, MessageSquareDashedCheck, MessageSquareDot, MessageSquareInfo, MessageSquareLines, MessageSquareLock, MessageSquareMinus, MessageSquareMore, MessageSquareOff, MessageSquarePen, MessageSquarePlus, MessageSquareSparkle, MessageSquareSparkles, MessageSquareX, MessageX, Messages, MessagesSquare, Mic, MicOff, MicPlus, MicSparkles, MicX, Microscope, Microwave, Milestone, Minimize, Minimize2, Minus, MinusForwardSlashPlus, MirrorRound, MoneyBag, MoneyBagCheck, MoneyBagDollarSign, MoneyBagMinus, MoneyBagPlus, MoneyBagX, Monitor, Monitor2, Monitor2Activity, Monitor2Alert, Monitor2ArrowDown, Monitor2ArrowInUpRight, Monitor2ArrowUp, Monitor2Check, Monitor2Cog, Monitor2Dot, Monitor2Minus, Monitor2Pause, Monitor2Play, Monitor2Plus, Monitor2Return, Monitor2Stop, Monitor2User, Monitor2X, Monitor2Zap, MonitorOff, MonitorSmartphone, MonitorSparkles, MonitorSpeaker, Moon, MoonHaze, MoonSparkles, MoonStar, MoonZ, Moonrise, Moonset, Moped, MoreHorizontal, MoreVertical, Mosque, Mount, MountainSnow, Mouse, MouseLock, MouseOff, MousePointer, Move, Move3d, MoveDashedPanel, MoveDiagonal, MoveDiagonalFlip, MoveDown, MoveDownLeft, MoveDownRight, MoveHorizontal, MoveLeft, MoveRight, MoveUp, MoveUpLeft, MoveUpRight, MoveVertical, Mushroom, MusicNote, MusicNoteOff, Mustache, Navigation, NavigationLine, NavigationOff, NavigationUpRight, Necktie, Newspaper, Nfc, NodesCycle, Notebook, NotebookPen, Octagon, OctagonAlert, OctagonDot, OctagonMinus, OctagonX, Omega, Option, OutdoorSeating, Oven, OvenOff, Package, PackageAlert, PackageArrowDown, PackageArrowLeft, PackageArrowRight, PackageArrowUp, PackageCheck, PackageMinus, PackageOpen, PackagePlus, PackageX, PackageZap, PaintBucket, PaintRoller, Paintbrush, Palette, PaletteSparkles, PanelBottom, PanelBottomClose, PanelBottomCloseDashed, PanelBottomDashed, PanelBottomOpen, PanelBottomOpenDashed, PanelLeft, PanelLeftClose, PanelLeftCloseDashed, PanelLeftDashed, PanelLeftOpen, PanelLeftOpenDashed, PanelLeftSparkles, PanelRight, PanelRightClose, PanelRightCloseDashed, PanelRightDashed, PanelRightOpen, PanelRightOpenDashed, PanelRightSparkles, PanelTop, PanelTopClose, PanelTopCloseDashed, PanelTopDashed, PanelTopOpen, PanelTopOpenDashed, PanelsLeftBottom, PanelsRightBottom, PanelsTopLeft, Pants, PaperBag, PaperBagSparkles, Paperclip, Parallelogram, Parasol, Parentheses, ParenthesesEllipsis, ParenthesesX, ParenthesisLeft, ParenthesisRight, Parking, PartyPopper, Password, Paste, Pause, PawPrint, Peace, Pear, Pen, PenLine, PenOff, PenSparkles, PencilRuler, PencilRuler2, Pentagon, PentagonDashed, Percent, PerfumeBottle, PersonStanding, Perspective, Phi, Phone, PhoneCall, PhoneCheck, PhoneForwarded, PhoneIncoming, PhoneMissed, PhoneOff, PhoneOutgoing, PhonePause, PhonePlus, PhoneSparkles, Pi, Piano, PianoOff, PictureInPicture, PictureInPictureOff, Pig, PiggyBank, Pilcrow, PilcrowLeft, PilcrowRight, Pill, PillBottle, Pin, PinOff, PingPong, Pipe, PipeSection, Pipette, Pitcher, Pizza, Plane, PlaneLanding, PlaneOff, PlaneTakeoff, Planet, PlantPot, Play, PlayBug, PlayOff, PlayPause, Plug, PlugCircle, PlugZap, Plus, PlusForwardSlashMinus, Podcast, Podium, Podium1, Podium2, Podium3, Popcorn, Postcard, PoundSterling, Power, PowerOff, Printer, PrinterOff, Puzzle, PuzzleCheck, PuzzleCrack, PuzzleOff, Pyramid, QrCode, Question, Queue, Quote, QuoteEnd, QuoteSingle, QuoteSingleEnd, Radar, Radical, Radicand, Radio, Radius, Rainbow, Ratio11, Ratio169, Ratio219, Ratio23, Ratio32, Ratio34, Ratio43, Ratio916, Receipt, Record, RectangleGoggles, RectangleGogglesOff, Recycle, Redirect, Redo, RedoDot, RefreshCcw, RefreshCcwDot, RefreshCcwSparkles, RefreshCw, RefreshCwAlert, RefreshCwOff, RefreshCwSparkles, Refrigerator, RefrigeratorMini, Regex, RemoteControl, Repeat, Repeat1, Repeat2, RepeatOff, Replace, Replay, Reply, ReplyAll, Resolution2k, Resolution4k, Resolution5k, Resolution8k, ResolutionHd, ResolutionSd, Rewind, RingDiamond, Rocket, RocketFast, RocketOff, RocketVertical, RocketVerticalOff, RockingChair, Rotate3d, RotateCcw, RotateCcwSquare, RotateCw, RotateCwPlus, RotateCwSquare, Route, Route2, Route2X, Route3, RouteArrowRight, RouteOff, Router, RouterOff, Rows2, Rss, Ruler, RulerDimensionLine, Sailboat, Salad, SatelliteDish, Save, SaveCheck, SaveMinus, SaveOff, SavePlus, SaveX, Scale, Scale3d, ScaleUnbalanced, ScaleUnbalancedFlip, Scaling, Scan, ScanBarcode, ScanBox, ScanBoxOff, ScanCheck, ScanEye, ScanFace, ScanLine, ScanPlus, ScanQrCode, ScanSearch, ScanSparkle, ScanText, ScanTextSparkles, ScanUser, ScanZap, School, Scissors, ScissorsHorizontal, Screwdriver, Scribble, Scroll, SdCard, Search, Search2, Search2Check, Search2List, Search2Minus, Search2Plus, Search2Sparkles, Search2X, SearchActivity, SearchCheck, SearchList, SearchMinus, SearchPlus, SearchSlash, SearchSparkles, SearchX, SecurityKey, Semicolon, Send, SendClock, SendFast, SendHorizontal, SendHorizontalSparkles, SendSparkles, SeparatorHorizontal, SerialPort, SerialPortOff, Server, ServerMinus, ServerOff, ServerPlus, ServerZap, Settings, SettingsDot, Shadows, Shamrock, Shapes, Shapes2, ShapesBlend, ShapesSparkles, Share, Share2, ShepherdsHut, Shield, ShieldAlert, ShieldArrowRight, ShieldCheck, ShieldCog, ShieldGlobe, ShieldHeart, ShieldInfo, ShieldKey, ShieldLock, ShieldMinus, ShieldOff, ShieldPlus, ShieldQuestion, ShieldSearch, ShieldSparkles, ShieldTerminal, ShieldUser, ShieldX, ShieldZap, Ship, ShipOff, ShipWheel, Shirt, ShirtSparkles, ShoppingBag, ShoppingBagCheck, ShoppingBagMinus, ShoppingBasket, ShoppingBasketPlus, ShoppingBasketSearch, ShoppingCart, ShoppingCartMinus, ShoppingCartPlus, ShoppingCartSparkles, Shorts, ShowerHead, Shredder, Shuffle, Shuffle2, ShuffleSparkles, Sigma, Signal, SignalHigh, SignalLow, SignalMedium, SignalSparkles, Signature, Signpost, Sink, Siren, Ski, SkipBack, SkipForward, Skirt, Skull, Slash, Slice, Slider, SliderHorizontal, Sliders2Horizontal, Sliders2Vertical, SlidersHorizontal, SlidersHorizontalSparkles, SlidersVertical, Smartphone, SmartphoneArrowDown, SmartphoneArrowDownLeft, SmartphoneArrowInDownRight, SmartphoneArrowInRight, SmartphoneArrowInUp, SmartphoneArrowInUpRight, SmartphoneArrowLeft, SmartphoneArrowUpLeft, SmartphoneCast, SmartphoneCheck, SmartphoneHorizontal, SmartphoneMinus, SmartphoneNfc, SmartphonePlus, SmartphoneRinging, SmartphoneSparkles, SmartphoneX, SmartphoneZap, Sneaker, SneakerFast, Snorkel, Snowflake, SoapDispenserDroplet, SoccerBall, Socks, Sofa, Solar, SolarPanel, Soup, Space, Spade, Sparkle, Sparkles, Speaker, SpeakerOff, Speakers, SpellCheck, Spiral, Spline, Split, Split2, Spool, SportsCourt, SprayCan, Sprint, Sprout, Square, SquareActivity, SquareAlert, SquareAlignOffsetBottom, SquareAlignOffsetLeft, SquareAlignOffsetRight, SquareAlignOffsetTop, SquareArrowDown, SquareArrowDownLeft, SquareArrowDownRight, SquareArrowInDownLeft, SquareArrowInDownRight, SquareArrowInUpLeft, SquareArrowInUpRight, SquareArrowLeft, SquareArrowOutDownLeft, SquareArrowOutDownRight, SquareArrowOutUpLeft, SquareArrowOutUpRight, SquareArrowOutUpRightOff, SquareArrowRight, SquareArrowUTurnLeft, SquareArrowUTurnRight, SquareArrowUp, SquareArrowUpLeft, SquareArrowUpRight, SquareAsterisk, SquareBarChart, SquareBarChart2, SquareBarChart2Down, SquareBarChart2HorizontalEnd, SquareBarChart2HorizontalStart, SquareBarChartDown, SquareBarChartHorizontalEnd, SquareBarChartHorizontalStart, SquareBookmark, SquareBraces, SquareCaretDown, SquareCaretLeft, SquareCaretRight, SquareCaretUp, SquareCheck, SquareChevronDown, SquareChevronLeft, SquareChevronRight, SquareChevronUp, SquareChevronsDown, SquareChevronsLeft, SquareChevronsRight, SquareChevronsUp, SquareCode, SquareCursor, SquareDashed, SquareDashedFull, SquareDashedHalf, SquareDashedPen, SquareDashedQuarter, SquareDashedThreeQuarter, SquareDiamond, SquareDiff, SquareDivide, SquareDot, SquareEighthNote, SquareEqual, SquareFull, SquareFunction, SquareHalf, SquareHeart, SquareList, SquareListCheck, SquareListFilter, SquareListPlus, SquareMenu, SquareMinus, SquareMoon, SquareMoreHorizontal, SquareMoreVertical, SquareNavigation, SquareNoise, SquarePadding, SquarePause, SquarePen, SquarePercent, SquarePi, SquarePlay, SquarePlayOff, SquarePlus, SquareQuarter, SquareQuestion, SquareRadical, SquareRecord, SquareRoundCorner, SquareSearch, SquareSigma, SquareSlash, SquareSlash2, SquareSparkles, SquareSplitBottomRight, SquareStar, SquareStop, SquareTerminal, SquareTerminalAsterisk, SquareThreeQuarter, SquareTrendingDown, SquareTrendingUp, SquareType, SquareUser, SquareX, SquareZap, SquaresDivide, SquaresExclude, SquaresIntersect, SquaresSubtract, SquaresUnite, Stairs, Stamp, StampPostage, Star, StarHalf, StarOff, StarShooting, Stars, SteeringWheel, Stethoscope, Sticker, StickyNote, StickyNoteCheck, StickyNoteMinus, StickyNoteOff, StickyNotePlus, StickyNoteSparkles, StickyNoteX, StickyNotes, Stop, Store, Strikethrough, StrokeLineJoinBevel, StrokeLineJoinMiter, StrokeLineJoinRound, Stroller, Student, Subscript, Subtitles, SubtitlesOff, SubtitlesSparkles, Sun, SunDim, SunHorizon, SunLounger, SunMedium, SunMoon, SunRain, Sunglasses, Sunrise, Sunrise2, Sunset, Sunset2, Superscript, SwatchBook, SwissFranc, Sword, Swords, SymmetryHorizontal, SymmetryVertical, Syringe, Tab, Table, TableCellsMerge, TableCellsRows, TableCellsSplit, TableColumnsAddAfter, TableColumnsAddBefore, TableColumnsMergeNext, TableColumnsMergePrevious, TableColumnsMoveAfter, TableColumnsMoveBefore, TableColumnsRemoveAfter, TableColumnsRemoveBefore, TableOff, TablePivot, TableRows, TableRowsAddAbove, TableRowsAddBelow, TableRowsMergeNext, TableRowsMergePrevious, TableRowsMoveDown, TableRowsMoveUp, TableRowsRemoveAbove, TableRowsRemoveBelow, TableTree, Tablet, TabletArrowDown, TabletArrowInRight, TabletArrowInUp, TabletArrowLeft, TabletCheck, TabletMinus, TabletPlus, TabletVertical, TabletX, TabletZap, Taco, Tag, TagHorizontalEnd, TagHorizontalEndPercent, TagHorizontalStart, TagHorizontalStartPercent, TagHorizontalStartSparkles, TagOff, TagSparkles, Tags, Tally1, Tally2, Tally3, Tally4, Tally5, Tangent, Tape, Target, TargetArrow, Teacher, Teapot, Telescope, TemperatureEmpty, TemperatureFull, TemperatureHalf, TemperatureHigh, TemperatureQuarter, Temple, TennisBall, Tent, Terminal, TerminalAsterisk, TerminalCursor, TerminalLock, TerminalPlus, TerminalSparkles, TestTube, TestTubeDiagonal, TestTubes, TextAlign2End, TextAlign2Start, TextAlignBottom, TextAlignCenter, TextAlignEnd, TextAlignJustify, TextAlignJustifyCharacter, TextAlignMiddle, TextAlignStart, TextAlignTop, TextAppend, TextCursor, TextCursorInput, TextInsert, TextLineSummary, TextQuote, TextSelect, TextSplit, TextWordSpacing, TextWrap, Thermometer, ThermometerSnowflake, ThermometerSun, ThumbsDown, ThumbsUp, Tilde, Timer, TimerFast, TimerOff, TimerReset, Toaster, ToggleOff, ToggleOn, Toggles, Toolbox, Tools, TouchpadMouse, TouchpadMouseOff, TowelRack, Tower, Tractor, TrafficCone, TrafficLight, TrainFront, TrainFrontOff, TrainFrontTunnel, TrainTrack, TramFront, TramFrontOff, Treasure, TreeDeciduous, TreePalm, TreePine, TreePineFlame, TrendingDown, TrendingUp, TrendingUpDown, Triangle, TriangleAlert, TriangleDashed, TriangleDot, TriangleRight, TriangleRightSplit, TrianglesCenterlineHorizontal, TrianglesCenterlineInwardHorizontal, TrianglesCenterlineInwardVertical, TrianglesCenterlineVertical, Trophy, Truck, TruckArrowDown, TruckArrowLeft, TruckArrowRight, TruckArrowUp, TruckCheck, TruckElectric, TruckFast, TruckMinus, TruckOff, TruckPlus, TruckSparkles, TruckX, Tulip, Tumbler, Tv, Type, TypeHeight, TypeOff, TypeOnPath, TypeOutline, TypeSize, TypeVariable, TypeVertical, TypeWidth, Umbrella, UmbrellaOff, Underline, Underwear, Undo, UndoDot, UnfoldHorizontal, UnfoldVertical, Ungroup, Unlink, Unlock, Unplug, Upload, Usb, UsbDrive, User, UserAlert, UserArrowLeft, UserArrowRight, UserBan, UserCheck, UserChild, UserCog, UserCursor, UserHeart, UserKey, UserList, UserLock, UserMessage, UserMinus, UserMusic, UserPen, UserPlus, UserQuestion, UserSearch, UserShield, UserSparkles, UserStar, UserUnlock, UserVoice, UserX, UserZap, Users, Users3, UsersPlus, Utensils, Variable, Vault, Vault2, VectorCircle, VectorCorner, VectorDistort, VectorPointMinus, VectorPolygon, VectorSkew, VectorSquare, Venus, Video, Video2, VideoFrame, VideoOff, VideoSparkles, Virus, VisionPro, Voicemail, Volcano, Volleyball, Volume, VolumeLow, VolumeMinus, VolumeOff, VolumePlus, VolumeX, Wallet, WalletCards, WalletSparkles, Wand, WandSparkles, Warehouse, WashingMachine, WashingMachineOff, Watch, WaveSquare, Waves, Waves2, WavesLadder, Webcam, Webhook, Weight, WeightTilde, WhaleTail, Wheelchair, Whistle, WholeWord, Wifi, WifiExclamation, WifiInfo, WifiLow, WifiMedium, WifiPlus, WifiX, Wind, WindTurbine, Windmill, Window, WindowAwning, WindowAwningOpen, WindowHorizontal, WindowHorizontalOpen, WindowOpen, Windsock, Wine, WineCrack, Workflow, Wreath, Wrench, WrenchOff, WrenchSparkles, X, XLineTop, YinYang, Zap, ZapOff, ZapSparkles, ZodiacAquarius, ZodiacAries, ZodiacCancer, ZodiacCapricorn, ZodiacGemini, ZodiacLeo, ZodiacLibra, ZodiacPisces, ZodiacSagittarius, ZodiacScorpio, ZodiacTaurus, ZodiacVirgo

## Inspiration: brand guidelines

Reference boards for brand-guideline work in `Inspiration/` (third-party brand work, inspiration only — do not reuse logos or assets commercially). Index: `Inspiration/README.md`. Deep extraction and reusable playbook: `Inspiration/brand-guideline-maxxing.md`.

- **Arbiter brand guidelines boards** (`Inspiration/images/arbiter-brand-guidelines.png`) — Arbiter Technologies (arbitertechnologies.ca, November 2026) guideline boards: Typography 04 cover, Typeface 4.1 (Geist, Regular/Medium only), Type Scale 4.2 (Display 96px to Caption 14px, sentence case, left aligned), Gradients 5.3 (Fog, Lilac, Stone, Sage, Amber, Dusk, Night, Dawn, Meadow, Sunset; scanline/grain, edge-to-edge, linen type, one per layout), Textured Backgrounds 5.4 (Dusk mesh, Linen mesh, Silk lilac and amber, Fluted lilac and fog, Silk fog, Amber glow, Fluted stone and amber, Plus grid fog, Sage cloud; hero only, crop don't stretch, keep type clear), Brand Applications 06 cover, Social Posts 6.5 (1080x1350), Website Hero 6.6 (light/dark), Out of Home 6.7 (billboard/transit/bus shelter; one line, big and simple, contrast first)
- **Brand boards collage (nine brands)** (`Inspiration/images/brand-boards-collage.png`) — exante (dark, iridescent polyhedron, gradient tiles), Outrider (editorial serif, classical horse imagery, blue/orange/green blocks), Aether Studios (thermal-gradient profile, icon system, Britti Sans, brand colors), Solidroad (roadrunner, illustrated mountains, cyan/yellow/green), Mason (classical columns, DM Sans, green/blue/yellow), cocola (deep green + lime, Figtree, leaf-sun mark, cans), Glide (electric blue, aurora gradients), noct (Aeonik + PP Editorial New, ghost doodles, blue/black), Jolt (orange/cyan, streak mark)
- **Aeonik font poster** (`Inspiration/images/font-aeonik.jpg`) — @KAIL_DESIGNS Font Series 2026 poster: large white Aeonik word over misty green field with church spire and birds
- **PP Mondwest font poster** (`Inspiration/images/font-pp-mondwest.jpg`) — @KAIL_DESIGNS Font Series 2026 poster: white PP Mondwest pixel serif over foggy suspension bridge in a gorge
- **Sohne Breit font poster** (`Inspiration/images/font-sohne-breit.jpg`) — @KAIL_DESIGNS Font Series 2026 poster: bold wide Sohne Breit grotesque over lighthouse and crashing waves at dusk

## Skills from mattpocock/skills

27 skills pulled from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT (Copyright (c) 2026 Matt Pocock)) and installed into the owner's custom skills, so they appear in the category sections above like every other skill. Manifest: `docs/mattpocock-skills.json`.

- **ask-matt** — Ask which skill or flow fits your situation. A router over the skills in this repo.
- **code-review** — Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them…
- **codebase-design** — Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide where a seam goes, make code more testable or AI-navigable, or when another skill needs the deep-module vocabulary.
- **diagnosing-bugs** — Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow.
- **domain-modeling** — Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR.
- **grill-me** — A relentless interview to sharpen a plan or design.
- **grill-with-docs** — A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
- **grilling** — Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
- **handoff** — Compact the current conversation into a handoff document for another agent to pick up.
- **implement** — Implement a piece of work based on a spec or set of tickets.
- **implement-spec** — Implement the result of /to-spec and /to-tickets in code.
- **improve-codebase-architecture** — Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **pr** — Use when writing a PR body.
- **prototype** — Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.
- **research** — Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.
- **retro** — Conduct a retrospective on a coding session.
- **setup-matt-pocock-skills** — Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before first use of the other engineering skills.
- **tdd** — Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.
- **teach** — Teach the user a new skill or concept, within this workspace.
- **to-questionnaire** — Turn a decision you can't fully answer into a questionnaire for someone else to fill in.
- **to-spec** — Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.
- **to-tickets** — Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).
- **triage** — Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs.
- **wait-what** — Stop. That last message did not land: re-pitch it.
- **wayfinder** — Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear.
- **wizard** — Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can…
- **writing-for-agents** — Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.

## ShapeFS (Shape) MCP

[ShapeFS](https://shapefs.app/mcp) is a file-workspace MCP server (files, folders, tags, fields, versions, views). It is **connected to Muse** as the `custom.shapefs` connector (OAuth, scope `shape:mcp`, resource `https://shapefs.app/mcp`) and verified 2026-12-12: `list-tools` returned 37 tools and a root `list_folder` read succeeded. Only the 15 read-capability tools are allowed in the helper (`list_folder`, `view_folder`, `search`, `read_file`, `inspect_file`, `find_in_file`, `list_tags`, `list_fields`, `list_versions`, `list_changes`, `run_view`, `get_link`, `open_link`, `prepare_download`, `read_contact_sheet`); write, organize, trash and publish tools stay blocked until the user approves a task needing them. Connector doc and helper live outside this repo in `~/workspace/custom-connectors/custom.shapefs/`. Nothing is uploaded to Shape without the user's instruction.

## Appendix: Muse system skills (not in this repo)

These 57 skills are built into Muse and are listed here for reference only — they are **not copied into this public repo** (built-ins, no redistribution license). If you use Muse, you already have them.

- **advertising-campaigns** — Identify the business, what's advertised and the result the advertiser needs, such as sales, leads, bookings, messages, visits or awareness.
- **business-finance** — Bookkeeping and Invoicing
- **custom-connector-setup** — This includes API/MCP integrations, read-only balances or transactions, and access through aggregators, third-party servers or integration hubs.
- **customer-outreach** — Establish the business account, the outcome the user wants and who should receive the message.
- **device-data** — Read cached contacts and calendar events directly from Muse storage, without contacting the device.
- **documents** — Start from the user's question or audience.
- **email-management** — "My inbox" and "my email" mean the user's preferred connected account, such as Gmail or Outlook.
- **event-tickets** — Pin down the exact event and the number of tickets before searching seats.
- **file-hosting** — Work out who needs the file, for how long and whether they will edit it.
- **financial-planning** — Financial Planning
- **fitness-tracking** — Use this skill to understand activity, training, sleep, recovery and body measurements over time.
- **flight-booking** — Saved travel preferences, when the user has any, live in memory/travel/PROFILE.md: home airports, airlines, cabin and economy fare tier, seat, stops and loyalty programs for the user and the people they travel with.
- **flight-tracking** — Identify the operating carrier, flight number, local departure date and airports from the request, memory or an authorized confirmation.
- **food-ordering** — Establish the food ordering ask the task concerns: a meal delivered to the user or picked up.
- **forget** — Distinguish forgetting personal information from cancelling a task.
- **form-design** — This skill covers what to ask, how to ask it and how to read the answers.
- **generate_podcast** — Run remote-storage publishing-status before offering or planning publication.
- **goals** — Your role is to help the user create and accomplish their goals.
- **groceries** — Use Shopping for products a grocery store does not sell.
- **health-review** — Health Review and Visit Preparation
- **home-control** — Find the intended home, room and device and the state the user wants.
- **home-search** — Start with the area, budget, property needs and timing the user gave, and begin a useful search with them.
- **hotel-booking** — Saved travel preferences, when the user has any, live in memory/travel/PROFILE.md, including each guest's hotel brands, room and bed preferences and loyalty programs.
- **image-search** — Image Search
- **knowledge-organization** — When the user mentions a notebook, note or document, look where they keep notes before answering or creating anything.
- **live-page-checks** — Use this for a current price, stock or availability check on a specific product at a known store, whether the user asks once or a scheduled watch runs it.
- **marketplaces** — Establish whether the user wants to buy, sell or value an item, and keep its exact model, condition, included parts, location, budget and whether it will be shipped or collected.
- **media-library** — Media Library
- **meeting-follow-up** — Identify the meeting by its title, date and attendees, then read its actual notes, transcript or recording.
- **messaging** — A message sent through a connected account goes out as the user, under their name.
- **mortgage-comparison** — Use the purchase price, down payment, loan purpose, term and rate type the user supplied, and keep missing figures explicit.
- **muse-early-access** — The Muse team selects people from the general early access group for early feature tests.
- **muse-feedback** — Each report goes to the Muse team as a private note.
- **muse_db** — Database inspection with muse.db
- **music-discovery** — When the user names a music service that has a connector, use the connector rather than the service's website.
- **place-discovery** — Establish the area the task concerns: the place the user names, the trip destination when they are planning travel, or their current location when they mean where they are now.
- **proactive-work** — This skill is for private proactive work.
- **remember-products** — Save the products a user chooses to named lists, and show them again as product cards without a new search.
- **restaurant-reservations** — Establish the local date, time window and party size, and search where the restaurant is rather than where the user is now.
- **scheduling** — Settle who must attend, how long it runs, the date range, each person's timezone and any hard limits such as working hours, travel time or buffers.
- **self-awareness** — Answer self-referential questions from observed files and workspace state, not guesses or training-memory.
- **share-ideas** — Requests for a page, post, write-up, social share, or artifact link are outside this skill.
- **shopping** — Find high-quality, low-priced products that match every constraint, and aim to save the user money.
- **smb-product-shots** — Only for photos of items, including items a person wears or holds to sell.
- **social-content-performance** — For post ideas, what to post next, a series or a plan, read Social Publishing and write from there, bringing what you've already found so the ideas build on it.
- **social-publishing** — Identify the account or Page, the audience, the goal of the post and when it should go out.
- **spoken-audio** — To turn an existing recording into text, use Transcribe Recordings.
- **store-operations** — Identify the store and the exact product, variant, order or customer before acting, and read its current state first.
- **subscription-status** — Use this skill only when the user directly asks about their Muse subscription, current plan, usage allowance, tokens, reset timing, or available subscription plans and prices, or to verify information that references the Muse subscription.
- **task-management** — todo.write is your own checklist for the work in front of you.
- **transcribe-recordings** — Use an existing transcript when it meets the request.
- **translation** — Establish the target language and, when it changes the result, the region, audience and purpose.
- **trip-planning** — Saved travel preferences, when the user has any, live in memory/travel/PROFILE.md: home airports, airlines, cabin, seat, hotel brands and loyalty programs for the user and the people they travel with.
- **trip-transport** — Establish the route, local dates and times, the travelers with children's ages, luggage, any vehicle or bike, and how firm each time is.
- **wearables-comms** — Treat "call Alice" as a native phone call the user will speak on, not a conversation Muse conducts.
- **wide-research** — Coordinate one manager subagent that fans out the same research task across many independent inputs and returns a single normalized result set.
- **workout-planning** — If they would rather not share health details, keep to general, low-risk guidance that does not depend on them.
