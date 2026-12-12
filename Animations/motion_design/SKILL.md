# Motion Design

- Use this skill when something on screen should move, when motion quality needs review, or when animation must respect reduced-motion preferences. It covers the full sequence: decide whether it animates, build it, audit existing motion, and gate it for vestibular safety.

- It teaches prescriptive animation decisions, a rule checklist that reports file and line findings, and tiered reduced-motion patterns for CSS and JS. For the severity verdict format on a full interface review, use interface_polish.

## Decide whether anything should move

- Gate on frequency before anything else. More than 100 times a day means no animation, ever. Tens a day means near-imperceptible or nothing. Occasional, such as modals, drawers, and toasts, means standard animation. Rare or first-time, such as onboarding and celebration, is where the delight budget lives.

- Reject animation on keyboard-initiated actions outright. A command palette opened hundreds of times a day stays instant.

- Name the purpose in one word before continuing: feedback, spatial consistency, state indication, preventing a jarring change, explanation (marketing or onboarding only), or delight (rare tier only). If you cannot name it, do not build it.

- Check function before form. Data the user is reading or acting on should not move for style. A decorative tracking effect belongs on a marketing page, not on a graph in a banking app.

- If the task needs a component rather than motion, such as a toast, drawer, dropdown, or command menu, use an established accessible component library instead of hand-rolling one. Hand-rolled primitives are how focus management and keyboard support get lost.

## Build the animation

- Pick the cheapest tool that works. Use a CSS transition for class-driven state, CSS @starting-style for mount entry, a CSS animation for predetermined motion that must stay smooth under load, WAAPI (element.animate()) for programmatic control with CSS performance, and Motion for springs, layout animation, exit animations, and gestures. Never install a motion library for a fade.

- Animate transform and opacity only. They skip layout and paint and run on the GPU. Treat clip-path as the sanctioned fourth property and tolerate height only for accordions, where no transform equivalent exists.

- Never start an entrance at scale(0). Start at 0.9 to 0.97 combined with opacity 0, so nothing appears from nothing.

- Set transform-origin at the trigger for popovers, dropdowns, menus, and tooltips, using var(--transform-origin) in Base UI. Keep modals centered, since they are not anchored to a trigger.

- In Motion, use the full transform string. The x, y, and scale shorthands run on the main thread and drop frames under load.

- Set transform on the element directly. Driving a child transform from a CSS variable on the parent recalculates styles for every child.

- Name exact properties in transitions. Never use transition: all.

- Ease in this order. Entering gets ease-out, on-screen movement gets ease-in-out, hover and color changes get ease, constant motion gets linear, and the default is ease-out. Never use ease-in on UI entrances or exits. Make exits softer and shorter than enters, with ease-out for both, so a toast that slides in from the bottom leaves through the bottom.

- Use the strong curves, since the built-in easings are too weak. Take ease-out as cubic-bezier(0.23, 1, 0.32, 1), ease-in-out as cubic-bezier(0.77, 0, 0.175, 1), and the drawer curve as cubic-bezier(0.32, 0.72, 0, 1). Take any other curve from easing.dev and never hand-roll one.

- Keep durations in range. Button press feedback runs 100 to 160ms, tooltips and small popovers 125 to 200ms, dropdowns and selects 150 to 250ms, modals and drawers 200 to 500ms, and marketing or explanatory motion can run longer. Keep user-initiated UI motion under 300ms. Give context menus an exit animation only, with no entrance.

- Reach for a spring for drag with momentum, elements that should feel alive, gestures the user can interrupt or reverse, and decorative tracking. Prefer the Apple-style config of type spring with duration 0.5 and bounce 0.2. Keep bounce between 0.1 and 0.3, and reserve it for drag-to-dismiss and playful interactions.

- Handle interruption deliberately. Use transitions, not keyframes, for anything triggered rapidly, such as toasts and toggles, since transitions retarget from the current value while keyframes restart from zero. Let exits follow the entrance path, and use asymmetric timing where the user is deciding: slow on the deliberate phase, snappy on the system response.

- Stagger entering items by 30 to 80ms and reserve around 100ms for infrequent staged entrances. Never block interaction while a stagger plays. Keep one focal point animating at a time, dim modal backgrounds to direct focus, and respect z-index layering so animated elements do not slip behind their context.

- Give pressable elements an active state with a subtle scale between 0.95 and 0.98. Gate hover motion behind (hover: hover) and (pointer: fine), since touch devices fire false hovers on tap.

- Ship reduced motion and hover gating with the animation, not as a follow-up. Follow the tiering in Gate motion for reduced motion below.

- When you finish, write the code, then state the gate result (frequency tier and named purpose) in one line, the ingredients (tool, properties, curve, duration or spring config) in one line each, and what needs a feel-check. Settle feel by replaying at reduced speed in the browser animation inspector, stepping frame by frame, testing gestures on a real device, and looking again the next day with fresh eyes.

## Audit existing motion

- Read the specified files, check every animation against the rules below, and report each finding as a bullet with severity, file and line, the rule id, and the fix. Close with a summary of rule counts and severities.

- Fail user-initiated motion that runs longer than 300ms (timing-under-300ms, HIGH).

- Fail similar elements that use different timing values (timing-consistent, MEDIUM). Keep one duration per element class.

- Fail entrance animation on context menus; they animate on exit only (timing-no-entrance-context-menu).

- Fail entrances that do not use ease-out (easing-entrance-ease-out). Fail exits that are not shorter and softer than their entrance (easing-exit-softer).

- Fail linear easing on motion; linear is for progress indicators only (easing-no-linear-motion).

- Fail pressable elements with no active state; they need a subtle scale transform (physics-active-state).

- Fail squash and stretch outside the 0.95 to 1.05 range (physics-subtle-deformation).

- Fail overshoot-and-settle built with easing instead of a spring (physics-spring-for-overshoot).

- Fail stagger delays above 100ms per item; keep the default at 30 to 80ms (physics-no-excessive-stagger).

- Fail scenes where several elements compete for attention; one focal point animates at a time (staging-one-focal-point).

- Fail modal and dialog overlays that do not dim the background (staging-dim-background).

- Fail animated elements that ignore z-index layering and can render behind their context (staging-z-index-hierarchy).

## Gate motion for reduced motion

- Tier motion, do not remove it. An instant state change with no transition can disorient more than a gentle one, and it strips useful affordances.

- Remove Tier 1 entirely: parallax, large-area slides and translates, large scale and zoom, 3D rotation and spin, continuous auto-playing carousels and marquees, smooth-scroll hijacking, scroll-jacked pinned scenes, and motion paths.

- Soften Tier 2: replace movement with a short opacity fade of 200ms or less, keeping the fact of the transition so elements do not teleport.

- Always keep Tier 3: opacity fades, color and background transitions, focus-ring transitions, loading indicators, and motion essential to meaning.

- Write motion as the default, then override under (prefers-reduced-motion: reduce). Start with a global safety net that sets animation and transition durations to 0.01ms (never 0s, so transitionend and animationend still fire), forces animation-iteration-count to 1 to stop infinite spins, and sets scroll-behavior to auto. Layer intentional tiered overrides on top so Tier 3 motion survives. Alternatively, opt elaborate motion in under (prefers-reduced-motion: no-preference).

- Gate JS-driven motion with matchMedia, since no media query reaches JS, canvas, or WebGL. Listen for live changes so toggling the OS setting takes effect without a reload. Use GSAP matchMedia for conditional setups, skip instantiating Lenis entirely when reduced, and use a useReducedMotion hook in React that defaults to motion during server rendering and syncs in an effect to avoid hydration mismatch.

- Give any auto-playing motion longer than 5 seconds a visible pause control, regardless of the media query. Honoring prefers-reduced-motion is the standard technique for WCAG 2.3.3 and C39.

- Verify both paths before finishing. Build the demo so a query flag freezes the timeline and forces the reduced path, emulate the OS preference for the CSS layer, and screenshot normal and reduced mid-animation. Confirm Tier 1 is gone, Tier 2 is a short fade, Tier 3 survives, and no element teleports.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [easing.dev](https://easing.dev/) for picking a stronger custom curve instead of hand-rolling one. Carry the chosen cubic-bezier values into the implementation.

## Alternatives for better results

- When the review needs a severity verdict with considered-but-rejected candidates, use interface_polish.

- When the review spans accessibility, layout, writing, color, and typography as separate disciplines, use the local-skills bundle, where better-interface orchestrates the domains.

- When judging motion against platform conventions, use local-apple-design-skill.

- For ready-to-build component recipes such as button press, dropdown, tooltip, modal, drawer, toast, accordion, stagger, hold-to-confirm, tab indicator, scroll reveal, and drag-to-dismiss, read the recipes under ~/workspace/custom-skills/local-animate/RECIPES.md.

- For the full GSAP matchMedia teardown, Framer MotionConfig, Lenis start and stop on live toggle, a reusable motion-preference wrapper, a marquee with pause control, and a tier-classification audit checklist, read ~/workspace/custom-skills/local-accessible-animation/references/patterns.md.
