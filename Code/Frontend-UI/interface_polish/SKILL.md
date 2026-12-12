# Interface Polish

- Use this skill when UI feels off, when polishing components or interactions, or when reviewing frontend changes for the small details that compound into quality.

- It teaches prescriptive interface principles, an animation decision framework, and a quick or full review format that ends in a verdict.

- It does not replace domain reviews. For accessibility, layout, writing, color, or typography as separate disciplines, use the local-skills bundle. For platform conventions, use local-apple-design-skill.

## Apply the polish principles

- Set outer border radius to inner radius plus padding. Equal nested radii make the inner surface look pinched.

- Align optically when geometric centering looks off, for icons beside text, play triangles, and asymmetric glyphs.

- Use layered transparent box-shadows for elevation on buttons, cards, and containers. Keep borders that communicate structure or state, such as dividers, separators, and selected or focus states.

- Apply -webkit-font-smoothing antialiased at the root on macOS. Use font-variant-numeric tabular-nums for dynamically updating numbers so values do not shift layout. Use text-wrap balance on headings and text-wrap pretty on body text.

- Give images a 1px outline at low opacity, pure black in light mode and pure white in dark mode, never a tinted neutral that reads as dirt on the image edge.

- Use one SVG per icon and recolor it per state with currentColor. Default to the outline variant and reserve fill for the active state. Match stroke weight to text weight, 1.5px beside regular and 2px beside semibold, and never mix icon libraries on one surface. Mirror directional icons for RTL.

- Prefer 44px hit areas on touch and 40px in dense desktop UI, extending with a pseudo-element when the visible control is smaller. Never let two hit areas overlap.

- Scale pressable elements to 0.96 on active, staying within 0.95 to 0.98. Anything smaller feels exaggerated.

- Never start an entrance from scale(0). Start at 0.9 or above combined with opacity 0, so nothing appears from nothing.

- Scale popovers from their trigger by setting transform-origin at the trigger point, using var(--transform-origin) in Base UI. Keep modals centered, since they are not anchored to a trigger.

- Delay the first tooltip to prevent accidental activation, then open adjacent tooltips instantly with no animation once one is open.

- Use CSS transitions for anything triggered rapidly, such as toasts, toggles, and state changes, since transitions retarget mid-animation. Reserve keyframes for staged sequences that run once.

- Name exact properties in transitions. Never use transition all.

- Use will-change sparingly, only for transform, opacity, and filter, and only when you see first-frame stutter.

- Animate contextual icons with opacity 0 to 1, scale 0.25 to 1, and blur 4px to 0px. With a motion library use a spring with bounce 0. Without one, keep both icons in the DOM and cross-fade with cubic-bezier(0.2, 0, 0, 1).

- Use clip-path inset() for reveals, hold-to-confirm (slow linear fill on press, 200ms ease-out snap-back on release), tab color transitions, scroll reveals, and comparison sliders. Keep blur under 20px when masking an imperfect crossfade.

- Skip custom animation on high-frequency interactions. Never let motion be the only feedback channel. Pair every animated state change with a static cue such as color, icon, or label.

- Make exits softer and shorter than enters and use ease-out for both. A toast that enters from the bottom leaves through the bottom.

- Stagger entering items by 30 to 80ms. Reserve around 100ms for infrequent staged entrances. Never block interaction while a stagger plays.

- Prefer translate percentages over fixed pixels. Percentages move relative to the element's own size whatever the content.

- Animate transform and opacity only. They skip layout and paint and run on the GPU. Set transform directly on the element instead of driving it from a parent CSS variable, which recalculates styles for every child. In Motion, use the full transform string. The x, y, and scale shorthands run on the main thread and drop frames under load. Prefer CSS animations for predetermined motion under load, and WAAPI for programmatic control with CSS performance.

- Dismiss on velocity, not only distance. A fast flick dismisses even when short. Damp motion past boundaries, capture the pointer once a drag starts, ignore extra touch points, and use friction instead of hard stops.

- Ship good defaults and keep developer experience friction-free. Handle edge cases invisibly, such as pausing timers when the tab hides. Match the motion's personality to the component. Playful can bounce, dashboards stay crisp.

- Treat easing and duration as performance tools. A 180ms ease-out dropdown feels faster than a 400ms one, and a fast spinner makes loading feel shorter.

- Replay motion at 10 percent speed in the browser Animations panel and walk every state: hover, focus, active, loading, empty. What feels off at 10 percent speed is what is subtly wrong at full speed. Review with fresh eyes the next day.

## Decide whether and how it animates

- Ask how often users see the animation before anything else. 100 or more times a day means no animation, ever. Tens a day means near-imperceptible or nothing. Occasional, such as modals, drawers, and toasts, means standard animation. Rare or first-time, such as onboarding and celebration, is where the delight budget lives. Keyboard-initiated actions are never animated.

- Name the purpose in one word before continuing: feedback, spatial consistency, state indication, preventing a jarring change, explanation, or delight at the rare tier only. If you cannot name it, do not build it.

- Pick the cheapest tool that works. Use a CSS transition for class-driven state, @starting-style for mount entry, a CSS animation for predetermined motion under load, WAAPI for programmatic control with CSS performance, and Motion for springs, layout animation, and gestures. Do not install a motion library for a fade. If the task needs a component such as a toast, drawer, or dropdown, use an established library instead of hand-rolling one.

- Ease in this order. Entering or exiting gets ease-out, on-screen movement gets ease-in-out, hover and color get ease, constant motion gets linear, and the default is ease-out. Never use ease-in on UI. Built-in easings are too weak, so use cubic-bezier(0.23, 1, 0.32, 1) for ease-out, cubic-bezier(0.77, 0, 0.175, 1) for ease-in-out, and cubic-bezier(0.32, 0.72, 0, 1) for drawers. Take other curves from easing.dev and never hand-roll one.

- Keep durations in range. Button press 100 to 160ms, tooltips and small popovers 125 to 200ms, dropdowns 150 to 250ms, modals and drawers 200 to 500ms, marketing can run longer. Keep UI under 300ms.

- Reach for a spring for drag momentum, alive elements, interruptible gestures, and decorative tracking. Prefer the Apple-style config of type spring with duration 0.5 and bounce 0.2. Keep bounce between 0.1 and 0.3 and reserve it for drag-to-dismiss and playful moments.

- Ship reduced motion and hover gating with the animation, not as a follow-up. Keep opacity and color transitions that aid comprehension and remove movement and position changes under prefers-reduced-motion. Gate hover motion behind (hover: hover) and (pointer: fine), since touch devices fire false hovers on tap.

## Review a change

- Choose the mode first. Quick covers the primary user path and reports HIGH and MEDIUM findings only, capped at 5. Full covers typography, surfaces, animations, icons, and performance across the requested scope, capped at 15.

- State the scope before judging: the mode, the exact scope, the framework, the styling conventions, and the review boundary, plus what you inspected in each of the five categories. Never imply an uninspected surface was reviewed.

- Report each finding as a bullet with severity, location, the violated principle, the current code, the replacement, and why it matters to the user. Cite file and line, or screen and component when there is no source. Mark HIGH when an interaction is inaccessible, misleading, unreadable, or repeatedly disruptive. Mark MEDIUM for noticeable usability or consistency problems. Mark LOW for isolated polish, in full mode only. Consolidate a repeated systemic issue into one finding that lists every location.

- List 1 to 3 considered-but-rejected candidates in quick mode, or 2 to 5 in full mode, each with the reason it was rejected. Never invent filler.

- Verify before the verdict. List the exact checks you ran and what you observed. Replay motion at 10 percent speed and walk every state. Label anything you did not run as Not verified.

- Give the verdict. Block when any HIGH finding remains. Choose Needs changes when only MEDIUM or LOW remain. Approve only with no actionable findings, listing every unverified check beside the verdict.

- When building instead of reviewing, apply the principles directly in the project's own styling system, whether Tailwind, plain CSS, or the established CSS-in-JS approach. Never introduce a second styling system for a polish fix.

## Available connectors

- [Figma](/opt/hatch/connectors/figma/CONNECTOR.md) for inspecting the design source behind a review, reading components, variables, and spacing before judging the code.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [easing.dev](https://easing.dev/) for picking a stronger custom curve instead of hand-rolling one. Carry the chosen cubic-bezier values into the implementation.

## Alternatives for better results

- When the task needs the full motion method, deciding whether anything should move, building it with the right tool and curve, auditing existing motion against principle rules, and tiering fallbacks for prefers-reduced-motion, use motion_design.

- When the review spans accessibility, layout, writing, color, and typography as separate disciplines, use the local-skills bundle, where better-interface orchestrates the domains.

- When judging against platform conventions, use local-apple-design-skill.

- For the deep reference files this merge supersedes, read typography, surfaces, animations, icons, and performance notes under ~/workspace/custom-skills/local-make-interfaces-feel-better/skills/make-interfaces-feel-better/.
