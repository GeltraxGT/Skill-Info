# EasyUI components

142 animated React components from [EasyUI](https://easyui.site) by Suraj Maurya, pulled as data from its public shadcn registry and GitHub repo. React + Tailwind CSS + Framer Motion (`framer-motion`), copy-paste ownership via the shadcn CLI.

## Setup

- React 18/19 + Tailwind CSS project with shadcn/ui set up, including the `@/lib/utils` `cn()` helper.
- Install any item with `npx shadcn@latest add Surajmaurya1/easyui/<slug>` (or `npx shadcn@latest add https://easyui.site/r/<slug>.json`).
- Or copy the source file(s) from an item's folder here directly and add its listed dependencies yourself; shared lib files (`utils.ts`, `motion-tokens.ts`, …) are included in each folder.

## Layout

Components live under their upstream category (`<Category>/<slug>/`, from each component's `*.meta.ts`; one inferred, marked in its README). Each folder holds the exact registry source file(s), a README (description, props/features/accessibility where upstream publishes them, dependencies, install command, example) and `metadata.json`.

## License

MIT — see [LICENSE-EasyUI.md](LICENSE-EasyUI.md). Source: https://easyui.site · Registry: https://easyui.site/registry.json · GitHub: https://github.com/Surajmaurya1/easyui · Index: https://easyui.site/llms.txt

## Components (142)

### Auth (2)

| Item | Description | npm deps |
|---|---|---|
| [Login](Auth/login/) | A production-ready authentication card built with the EasyUI form system, featuring password show/hide, remember me, validation states, and social logins. | framer-motion, lucide-react |
| [Sign Up](Auth/sign-up/) | A comprehensive registration card with live password strength metrics, password confirmation matching, terms validation, and social onboarding. | framer-motion, lucide-react |

### Buttons (13)

| Item | Description | npm deps |
|---|---|---|
| [Book Call Button](Buttons/book-call-button/) | A premium "Book a call" pill with a green expanding capsule. At rest, a 36% accent capsule holds a dotted arrow + label; on hover, the capsule fills the pill, the label slides out, and a phone icon with ringing lines fades in centered. | framer-motion |
| [Button](Buttons/button/) | A versatile, production-ready button system with 8 visual variants, 4 sizes, loading spinner states, icon slots, and spring tap feedback. | framer-motion, lucide-react |
| [Code Snippet Deck](Buttons/code-snippet-deck/) | An interactive multi-runtime developer code snippet deck with runtime switching (cURL, TypeScript, Python, Go, Rust), live dynamic parameter customizations, and line highlighting. | framer-motion, lucide-react |
| [Drag to Confirm](Buttons/drag-to-confirm/) | A minimalist physical drag-to-confirm slider for high-stakes and destructive actions, equipped with progressive track fill physics, spring snapback resistance, full light/dark theme adaptation, and accessible keyboard controls. | framer-motion, lucide-react |
| [Liquid Ripple Button](Buttons/liquid-ripple-button/) | A tactile button whose pointer-origin ripple and subtle wave layer make press feedback feel fluid. | framer-motion, lucide-react |
| [Liquid Toggle](Buttons/liquid-toggle/) | A toggle with a liquid/blob-like transition. The internal shape deforms organically as it travels from off to on — stretching along the travel axis and settling into a natural blob shape rather than simply translating. | framer-motion |
| [Magnetic Button](Buttons/magnetic-button/) | A responsive button with subtle proximity-based physics that pulls towards the cursor on hover and snaps back on departure. | framer-motion |
| [Morphing Button](Buttons/morphing-button/) | A layout-stable interactive action button that smoothly transitions between Idle, Loading, Success, and Error states without jarring jumps or dimension shifts. | framer-motion, lucide-react |
| [Neon Edge Button](Buttons/neon-edge-button/) | A button with a restrained light source travelling around the border while the label remains primary. | lucide-react |
| [PressButton](Buttons/press-button/) | A button that compresses slightly on press and settles with a tiny natural overshoot for a tactile, physical feel. | framer-motion |
| [Rainbow Button](Buttons/rainbow-button/) | A vibrant button featuring an animated chromatic rainbow gradient border, dynamic 3D surface reflections, and an ambient blurred rainbow underglow. | — |
| [Split Button](Buttons/split-button/) | A primary action fused with a chevron trigger that reveals related actions in a spring-timed dropdown, sharing a single pill silhouette. | framer-motion, lucide-react |
| [Typewriter Button](Buttons/typewriter-button/) | An interactive button that reveals its label character-by-character with optional synthesized mechanical audio feedback. | framer-motion |

### Feedback (36)

| Item | Description | npm deps |
|---|---|---|
| [Activity Feed](Feedback/activity-feed/) | A developer telemetry and audit log stream featuring category filtering, live real-time event simulation with Framer Motion slide insertions, and expandable JSON payloads. | framer-motion, lucide-react |
| [Activity Heatmap](Feedback/activity-heatmap/) | A GitHub-style contribution calendar and weekday-by-hour activity grid with automatic column fitting, quarterly color levels, hover tooltips, and keyboard navigation. | framer-motion |
| [AI Agent Activity](Feedback/ai-agent-activity/) | A timeline component for tracking AI agent reasoning, tool calls, API queries, database fetches, and execution states with inspectable parameters and results. | framer-motion, lucide-react |
| [AI Response](Feedback/ai-response/) | A production-ready, accessible AI response component supporting streaming markdown, syntax-styled code blocks, citations, feedback actions, and tool execution status. | framer-motion |
| [Alert](Feedback/alert/) | An alert component that collapses smoothly in height and opacity on dismissal, with tone-aware icons, action slot, and accessibility roles. | framer-motion, lucide-react |
| [Badge](Feedback/badge/) | An animated status badge where numbers and strings roll on value change, with live status pulse dot, removable chip actions, and rich tone variants. | framer-motion, lucide-react |
| [Bar Chart](Feedback/bar-chart/) | A hand-written, dependency-free SVG bar chart with grouped and stacked layouts, morphing bar transitions, interactive legend toggles, and accessible hover and keyboard tooltips. | framer-motion |
| [Batch Gesture Tray](Feedback/batch-gesture-tray/) | A touch-ready contextual tray that slides into view upon item selection, presenting bulk actions and real-time count telemetry. | framer-motion, lucide-react |
| [Candlestick Chart](Feedback/candlestick-chart/) | A production-ready financial candlestick chart powered by TradingView lightweight-charts, with an OHLCV crosshair, volume bars, wheel zoom, drag panning, range presets, theme-aware styling, and loading, empty, and error states. | lightweight-charts |
| [Chat](Feedback/chat/) | A production-grade conversational chat component with thread history sidebar, rich message rendering, status indicators, file attachments, and auto-expanding composer. | framer-motion, lucide-react |
| [Donut Chart](Feedback/donut-chart/) | A hand-written SVG donut and half-ring gauge with animated arcs, a live center readout, hover highlighting, and a legend that filters slices without collapsing the ring. | framer-motion |
| [Earnings](Feedback/earnings/) | An earnings summary card that counts up the total, plots a scrubable trend line, and breaks income down by source with a hoverable split bar and a 7D / 30D / 12M period switcher. Light and dark themes, fully responsive. | framer-motion |
| [FAQ](Feedback/faq/) | An expandable accordion FAQ component with smooth spring height calculation, single/multi-open modes, category filtering, search, and full ARIA keyboard accessibility. | framer-motion, lucide-react |
| [Funnel Chart](Feedback/funnel-chart/) | A conversion funnel with per-stage widths, curved drop-off bridges, and a loss chip between every stage. An optional summary line reports overall conversion and the single biggest drop-off, all in hand-written SVG. | framer-motion |
| [Interactive Area Chart](Feedback/interactive-area-chart/) | A hand-written, dependency-free interactive SVG area chart with interruptible dataset morphing, Catmull-Rom spline resampling, scrubbing tooltip, and keyboard accessibility. | framer-motion |
| [Live Line Chart](Feedback/live-line-chart/) | A real-time line chart that scrolls right-to-left, with a large current-value readout, a live delta, and a pause control. Hover or touch the chart to freeze the stream and scrub it with a crosshair tooltip. | framer-motion |
| [Loader](Feedback/loader/) | A minimal, purpose-driven loading indicator with 4 calm, non-anxious motion variants. | framer-motion |
| [Morphing Shape Loader](Feedback/morphing-shape-loader/) | A loading indicator that continuously morphs between configurable SVG shapes via real path interpolation. The transition is a genuine geometric morph — never a fade out / in. | framer-motion |
| [Not Found](Feedback/not-found/) | A minimal, production-ready 404 / route error component featuring floating spring-physics proximity displacement on individual glyphs, clear typography hierarchy, and accessible recovery actions. | framer-motion |
| [Notification Bell](Feedback/notification-bell/) | An interactive notification trigger with animated badge counter, arrival shake feedback, and dropdown panel. | framer-motion, lucide-react |
| [Notification Stack](Feedback/notification-stack/) | A stacked notification card system with physical spring stacking elevation, swipe-to-dismiss drag, and simulation triggers. | framer-motion, lucide-react |
| [Orbital Loading Ring](Feedback/orbital-loading-ring/) | A lightweight loading indicator with layered rings and orbiting particles that communicate active processing. | — |
| [Payment Receipt Printer](Feedback/payment-receipt-printer/) | An animated payment and order receipt printer component for React featuring realistic thermal paper extrusion, chassis micro-vibration, customizable receipt itemization, and replay controls. | framer-motion, lucide-react |
| [Payment Status](Feedback/payment-status/) | A calm, Apple-grade payment confirmation card with animated SVG path checkmark drawing, staged verification lifecycle transitions, receipt inspection, and failure recovery. | framer-motion, lucide-react |
| [Product Tour](Feedback/product-tour/) | An interactive product walkthrough with spring-animated spotlight cutout, auto-scrolling targets, responsive bottom-sheet docking, and keyboard navigation. | framer-motion, lucide-react |
| [Pull to Refresh](Feedback/pull-to-refresh/) | A physical pull-to-refresh component and container featuring realistic elastic resistance curves, smooth cubic bezier line chart visualization with interactive point scrubbing, high/low metrics, and seamless light & dark mode compatibility. | framer-motion, lucide-react |
| [Recovery Ledger](Feedback/recovery-ledger/) | An archival audit timeline and state recovery ledger with chronological snapshot markers, diff inspection, and one-click rollback triggers. | framer-motion, lucide-react |
| [Rocket Party Popper](Feedback/rocket-party-popper/) | An interactive black rocket launch that blasts into a colorful party popper confetti shower to reveal celebratory milestones. | framer-motion, lucide-react |
| [Skeleton](Feedback/skeleton/) | Placeholder blocks with a subtle light sweep, text/avatar presets, and a SkeletonReveal container that eases real content in with a gentle rise and un-blur. | framer-motion |
| [Smooth Accordion](Feedback/smooth-accordion/) | An accordion component with physics height transition, rotating chevron indicators, and accessible keyboard toggles. | framer-motion, lucide-react |
| [Stack Unfold Panel](Feedback/stack-unfold-panel/) | A vertically stacked card deck that unfolds progressively with spring physics, shifting adjacent panels with zero layout jank. | framer-motion, lucide-react |
| [Stat Card](Feedback/stat-card/) | A KPI tile with a count-up headline number, a direction-aware delta pill, and a scrubable sparkline. Pair several with StatGrid for a responsive metrics row that works from phones to wide dashboards. | framer-motion |
| [Traffic Card](Feedback/traffic-card/) | A compact traffic block with a count-up visit total, a Day / Week switcher, and a stacked column chart where every channel is its own rounded capsule. Built with hand-written SVG, light and dark themes, and full keyboard support. | framer-motion |
| [Undo Toast](Feedback/undo-toast/) | An advanced undo notification toast featuring an interactive progress countdown, pause-on-hover mechanics, action reversal animation, and versatile position anchoring. | framer-motion, lucide-react |
| [UnfoldAccordion](Feedback/unfold-accordion/) | An accordion whose content unfolds with the chevron and spacing moving together. The chevron rotates 180° while the content height expands and the inner content slides up to close the gap, producing a single, fluid motion. | framer-motion, lucide-react |
| [VelocityToast](Feedback/velocity-toast/) | A toast that enters with velocity and settles, with a progress indicator that responds naturally — pauses on hover, resumes with no jump, and eases slightly in the final 10% so dismissal feels intentional. | framer-motion, lucide-react |

### Forms (14)

| Item | Description | npm deps |
|---|---|---|
| [Advanced Data Table](Forms/advanced-data-table/) | A powerful, accessible data table component with multi-column sorting, faceted filters, global search, row selection, bulk actions, expandable sub-rows, and pagination. | framer-motion, lucide-react |
| [Animated File Upload](Forms/animated-file-upload/) | A minimal, physical drag-and-drop file uploader with smooth drop reaction, independent file upload tracking, progressive state morphing, and accessible retry flows. | framer-motion, lucide-react |
| [Calendar](Forms/calendar/) | A dependency-free calendar with a selected-day pill that glides from date to date, range support with a live hover preview band, and months that slide in the direction you navigate. | framer-motion, lucide-react |
| [Combobox](Forms/combobox/) | A searchable select where one highlight glides between options as you move (keyboard or mouse), the match underlines as you type, and the check pops in on selection. | framer-motion, lucide-react |
| [Data Table](Forms/data-table/) | A sortable, searchable data table with sticky headers, row selection and range selection, animated bulk actions, paging, responsive stacked cards, and ready-made sparkline and delta cells. | framer-motion |
| [Date Picker](Forms/date-picker/) | A date picker (and date range picker) whose popover pops from the trigger edge with a spring, flips above when there is no room below, lands the selection pill, then closes and hands focus back to the trigger. | framer-motion, lucide-react |
| [DrawCheckbox](Forms/draw-checkbox/) | A checkbox whose checkmark draws itself (path length animation) and settles with a tiny overshoot. The box scales from 0.9 -> 1.04 -> 1.0 for a tactile snap feel. | framer-motion |
| [Form](Forms/form/) | A modular, composable form system with accessible inputs, textareas, custom selects, checkboxes, radio groups, switches, and animated validation messages. | framer-motion, lucide-react |
| [LockInput](Forms/lock-input/) | A text input whose focus state subtly "locks" into place — a focus ring scales in from the center and the border tweens to active, giving the impression that the input snaps closed on itself. | framer-motion |
| [Model Picker](Forms/model-picker/) | A searchable AI model selector that adapts from a desktop popover to a mobile bottom sheet. | framer-motion |
| [OTP Input](Forms/otp-input/) | An accessible one-time-passcode input made of auto-advancing digit boxes, each with a spring-driven pop animation on entry, built with Framer Motion and Tailwind CSS. | framer-motion |
| [Prompt Input](Forms/prompt-input/) | A production-ready AI chat composer with an auto-growing textarea, streaming stop control, attachment chips with drag-and-drop and paste, an accessible model picker, prompt history, and keyboard-first send behavior. | framer-motion |
| [SpringSelect](Forms/spring-select/) | A select dropdown whose menu follows the trigger with a tiny spring. The chevron rotates a hair past 180° before settling, and the panel slides down with a subtle overshoot. | framer-motion, lucide-react |
| [StretchSwitch](Forms/stretch-switch/) | A toggle switch whose thumb stretches slightly while dragging or pressing, then snaps naturally to its destination via a snappy spring. | framer-motion |

### Motion (48)

| Item | Description | npm deps |
|---|---|---|
| [AI Image Reveal](Motion/ai-image-reveal/) | A particle cloud gathers into a finished image, then resolves from a noisy mosaic into a sharp result. | framer-motion, lucide-react |
| [Airport Matrix Clock](Motion/airport-matrix-clock/) | A live world clock that renders local times and city names as crisp dot-matrix characters with restrained, character-level rolling transitions. | framer-motion |
| [Animated Number Morph](Motion/animated-number/) | An Apple-grade smooth rolling digit counter that independently morphs individual numerical columns with physics-based springs, locale commas, currencies, and compact notation. | framer-motion |
| [Bookshelf](Motion/bookshelf/) | An interactive 3D bookshelf with animated book covers, keyboard navigation, and expandable reading details. | framer-motion |
| [Butterfly](Motion/butterfly/) | A split-medium butterfly with fine SVG line-art wings on one side and live frame-rasterized ASCII character wings on the other, driven by a natural flap, glide, and perch flight cycle. | — |
| [Car Smoke Page Transition](Motion/car-smoke-page-transition/) | A cinematic page transition where a speeding car crosses the screen, leaving a smoke trail before transitioning to the next page. | framer-motion |
| [Circular Orbit](Motion/circular-orbit/) | A circular gallery of image tiles orbiting around a centered title. All motion runs on a single MotionValue driven by useAnimationFrame, so no React renders per frame. | framer-motion |
| [Cursor Follower](Motion/cursor-follower/) | A smooth spring-based cursor follower with customizable physics, velocity scaling, and custom child icons or badges. | framer-motion |
| [Density Lens](Motion/density-lens/) | An interactive floating lens that tracks pointer movement to reveal high-density data, magnified details, or alternative views. | framer-motion |
| [Dependency Trace](Motion/dependency-trace/) | An interactive SVG node graph that maps and dynamically traces relationship connections with directional bezier curves. | framer-motion |
| [Depth Corridor](Motion/depth-corridor/) | A 3D spatial layer stack with receding perspective depth, progressive focal blurs, and pointer parallax motion. | framer-motion, lucide-react |
| [Dot Field](Motion/dot-field/) | High-performance lightweight static Canvas dot matrix background with dynamic gradient coloring and responsive density scaling. | — |
| [Dot Shader](Motion/dot-shader/) | A GPU-accelerated interactive dot matrix background shader with magnetic cursor repulsion, proximity illumination glow, dynamic lens scaling, and ambient wave motion. | — |
| [Evil Eye](Motion/evil-eye/) | A hanging navy amulet disc with concentric sky-blue and white rings that swings with realistic inertia in response to the pointer, painted as a layered SVG and driven by a single spring pipeline. | framer-motion |
| [Expandable Data Row](Motion/expandable-data-row/) | A polished table component with fluid accordion row unfolding, revealing deep metadata, audit activity feeds, and quick actions, with automatic card restructuring on mobile viewports. | framer-motion, lucide-react |
| [Focus Mode](Motion/focus-mode/) | An atmospheric focus-mode interaction that isolates selected cards or sections by smoothly dimming surrounding distractions with zero layout shift, tactile spring scaling, and Escape key dismissal. | framer-motion, lucide-react |
| [Glitch Text](Motion/glitch-text/) | A multi-modal cybernetic glitch typography component featuring 5 distinct animation variants (RGB split chromatic aberration, cyberpunk clip-slicing, analog VHS tracking loss, matrix rune scramble decode, and electrical voltage surge). | framer-motion |
| [Glyph Matrix](Motion/glyph-matrix/) | A high-performance, canvas-driven Matrix digital rain background effect featuring streaming Katakana and numeric glyphs, glowing head highlights, decaying phosphor trails, and interactive cursor disturbances. | — |
| [Gravity Particle Burst](Motion/gravity-particle-burst/) | A pointer-triggered canvas particle burst with velocity, gravity, friction, and short-lived physical follow-through. | lucide-react |
| [Interactive Timeline](Motion/interactive-timeline/) | A developer-focused milestone and deployment timeline featuring dynamic progress lines, pulsating status nodes, expandable telemetry cards, and commit hash copy. | framer-motion, lucide-react |
| [macOS Folder Cards](Motion/mac-os-folder-cards/) | An authentic porcelain-white macOS Finder folder icon that unrolls interactive cards with fluid Apple spring physics. | framer-motion, lucide-react |
| [Meteors](Motion/meteors/) | A lightweight, highly aesthetic animated meteor shower effect that streams diagonal glowing celestial light beams across cards, badges, hero containers, and call-to-action sections. | — |
| [Metric HUD](Motion/metric-hud/) | An interactive developer telemetry card featuring hardware-accelerated SVG sparklines, pointer-scrubbing point inspection, spring-animated time range morphing, and delta indicators. | framer-motion, lucide-react |
| [Money Card](Motion/money-card/) | An interactive financial wallet card featuring animated live balance updates, quick-send contact shortcuts, recent transaction history, and responsive modal sheets for sending, receiving, and viewing activity. | framer-motion, lucide-react |
| [Morphing Blob](Motion/morphing-blob/) | An ambient, accessible SVG blob background that continuously morphs with spring physics and subtly follows the cursor for a fluid, interactive visual effect. | framer-motion |
| [Morphing Icon](Motion/morphing-icon/) | An animated micro-interaction wrapper that smoothly morphs between two icon states with coordinated rotation, scale, and cross-fade transitions. | framer-motion |
| [Nimbu Mirchi](Motion/nimbu-mirchi/) | A hanging lemon-and-green-chilli charm that swings with realistic inertia in response to the pointer, built from layered physical springs rather than a single rigid illustration. | framer-motion |
| [Package Box](Motion/package-box/) | A pure CSS 3D cardboard package box featuring interactive tape-splitting physics, flap-folding choreography, and an animated packing slip that rises out and turns to face the viewer. | framer-motion |
| [Particle Delete](Motion/particle-delete/) | Premium physics-driven particle dissolution delete animation that rasterizes components into thousands of authentic tiny pixels and disperses them smoothly before state removal. | framer-motion |
| [Photo Box](Motion/photo-box/) | Tactile Japanese stationery-inspired photo box featuring frosted glass translucency, sliding paper box mechanics, fanning polaroid prints, and full-bleed image zoom. | framer-motion |
| [Pricing](Motion/pricing/) | A minimal two-tier pricing component for EasyUI. Native to the existing design system, fully theme-aware, with a quiet Free tier and a slightly more attractive Pro tier — without resorting to SaaS marketing tropes. | framer-motion, lucide-react |
| [Profile Card](Motion/profile-card/) | A premium dark social profile card with a painted blue cover-art panel, action row, and a detail panel with avatar, verified name, bio, follower stats, and outbound website link. | framer-motion |
| [Reveal Card](Motion/reveal-card/) | A high-definition product card with smooth cursor-driven 3D perspective rotation, dynamic glare, and revealed content. | framer-motion |
| [Schedule Planner](Motion/schedule-planner/) | A responsive, interactive calendar task scheduler with Day, Week, and Month views, drag-and-drop time blocks, reorderable agenda list, and weekly task overview. | framer-motion, lucide-react |
| [Scroll Velocity Text](Motion/scrollvelocitytext/) | A direction-aware kinetic typography component that smoothly expands letter-spacing and scale on downward scroll, and winds back on upward scroll, with zero per-frame React re-renders. | — |
| [Shooting Stars](Motion/shooting-stars/) | A high-performance deep-space cosmos background featuring multi-depth twinkling celestial stars, glowing atmospheric nebula clouds, and cinematic shooting stars with luminous head flares, tapered fading trails, ember stardust, and click-to-summon interactivity. | framer-motion |
| [Sparkles Core](Motion/sparkles-core/) | A high-performance, zero-dependency particle sparkle canvas with multi-shape geometry (circles, radiant diamond stars, cross starlets), organic twinkling, interactive cursor repulsion/attraction, click particle bursts, and fluid SSR safety. | framer-motion |
| [Speed Warp](Motion/speed-warp/) | A 3D perspective canvas starfield simulation that projects relativistic light streaks toward the viewer, creating an intense hyperspace or warp drive velocity effect. | — |
| [Spotlight Card](Motion/spotlight-card/) | A dark elevated surface that illuminates border and inner surfaces dynamically based on mouse pointer coordinates. | framer-motion |
| [Stacked Cards](Motion/stacked-cards/) | A responsive, scroll-driven stacking cards component built with Tailwind CSS and Framer Motion. Cards start aligned in a column and stack gracefully on scroll without hijacking page scrolling. | framer-motion |
| [Sticky Pages](Motion/sticky-pages/) | A pure static full-page sticky stacking scroll component where pages slide up and stack cleanly one over another without any tilting or distortion, before releasing smoothly into natural page scrolling. | — |
| [Story Cards](Motion/story-card/) | A responsive, accessible story cards carousel for React applications built with Tailwind CSS and Framer Motion. | framer-motion |
| [Text Scramble Decoder](Motion/text-scramble-decoder/) | A controlled text reveal that resolves scrambled glyphs into readable copy without changing the text semantics. | lucide-react |
| [Thinking Orb](Motion/thinking-orb/) | Minimalist monochrome spherical particle vortex with orbital physics, pure black-and-white luminous styling, and 9 cognitive state deformations. | — |
| [Torque Dial](Motion/torque-dial/) | A rotational control dial with realistic physical angular momentum, velocity tracking, and exponential friction deceleration. | framer-motion |
| [Wallet Balance](Motion/wallet-balance/) | An interactive wallet balance component where branded cards tuck neatly into an embossed leather pouch with spring physics. Tap the eye button to reveal or mask balances with smooth blur-crossfade transitions. | framer-motion |
| [Wallet Card](Motion/wallet-card/) | A premium dark wallet card with a blue radial-gradient surface, live balance display, iOS-style toggle, and a primary action button. The card surface responds to the pointer with a soft cyan shine driven entirely by MotionValues. | framer-motion |
| [Wave Transition](Motion/wave-transition/) | A source-aware view transition with a soft rainbow light wave, refracted color, and theme-friendly edge glow. | framer-motion |

### Navigation (18)

| Item | Description | npm deps |
|---|---|---|
| [Animated Tabs](Navigation/animated-tabs/) | A tabbed switcher with physical pill indicator sliding smoothly between active items with content cross-fades. | framer-motion |
| [Branching Submenu](Navigation/branching-submenu/) | A spatial submenu that connects parent options to child actions with staged branch motion. | framer-motion, lucide-react |
| [Breadcrumb](Navigation/breadcrumb/) | A navigation trail with a gliding hover pill, smooth expansion for collapsed trails with automatic focus transfer, and light/dark theme adaptation. | framer-motion, lucide-react |
| [Dynamic Island](Navigation/dynamic-island/) | A physical morphing island component that smoothly transitions between a compact indicator, interactive summary, profile card, and social dock with spring physics. | framer-motion, lucide-react |
| [Expandable Search](Navigation/expandable-search/) | A compact search pill that smoothly widens on focus with shortcut hint pills and clear button. | framer-motion, lucide-react |
| [Floating Action Dock](Navigation/floating-action-dock/) | A floating quick-action toolbar inspired by macOS dock physics with smooth magnification and subtle tooltips. | framer-motion |
| [Glass Navbar](Navigation/glass-navbar/) | A modern, responsive glassmorphic navbar with smooth spring navigation pills, mobile menu drawer, and keyboard accessibility. | framer-motion, lucide-react |
| [Gooey Menu](Navigation/gooey-menu/) | A tactile liquid dropdown menu with organic SVG metaball fusion filter and spring-driven extrusion animation. | framer-motion |
| [Hamburger Menu](Navigation/hamburger-menu/) | An iconic three-line menu toggle that transforms smoothly into a symmetrical close symbol. | framer-motion |
| [iOS-style Search Bar](Navigation/ios-search-bar/) | A minimalist search pill that smoothly expands on focus and reveals quick-clear controls with spring animation. | framer-motion, lucide-react |
| [Morphing Mega Menu](Navigation/morphing-mega-menu/) | A Stripe-inspired mega menu with a single continuous morphing panel that smoothly adapts its size, position, and arrow to any trigger. | framer-motion |
| [Pill Navigation](Navigation/pill-navigation/) | A restrained segmented navigation control with shared pill layout morphing and nested submenu dropdown support. | framer-motion, lucide-react |
| [Scroll Progress Navigation](Navigation/scroll-progress-nav/) | A floating table-of-contents navigation pill that tracks scroll depth, dynamically morphs between resting and floating states, highlights active sections, and enables smooth scrolling. | framer-motion, lucide-react |
| [Sidebar](Navigation/sidebar/) | A collapsible application sidebar with a hover pill that follows the cursor and a shared-layout active pill that glides between items. Includes nested sections, icon-only mode with tooltips, ⌘B toggle, and a draggable mobile drawer. | framer-motion, lucide-react |
| [SlidePagination](Navigation/slide-pagination/) | A pagination control where the active indicator slides between pages rather than instantly switching. The active background uses shared layoutId so the indicator visibly travels from one item to the next. | framer-motion, lucide-react |
| [Small Floating Dock](Navigation/small-floating-dock/) | A minimal, gesture-responsive floating dock for quick access to 3-5 primary actions. | framer-motion |
| [Smart Comparison](Navigation/smart-comparison/) | An interactive feature matrix and SaaS tier comparison component featuring live difference filtering, collapsible specification categories, search indexing, and mobile card toggle. | framer-motion, lucide-react |
| [Stepper](Navigation/stepper/) | A multi-step progress indicator with line fills, gliding active rings, drawing checkmarks, and direction-aware sliding step panels. | framer-motion |

### Overlays (11)

| Item | Description | npm deps |
|---|---|---|
| [Avatar Stack](Overlays/avatar-stack/) | An interactive, stacked facepile of overlapping avatars that smoothly elevates and scales the hovered avatar to the front with spring physics, revealing the full image and name tooltip. | framer-motion |
| [Command Menu](Overlays/command-menu/) | A global keyboard-first command palette with fuzzy filtering, category badges, and keyboard arrow controls. | lucide-react |
| [DirectionalTooltip](Overlays/directional-tooltip/) | A tooltip that appears from the direction it originates — it starts a small distance outside the trigger in its preferred direction and springs inward, so it feels like it materializes from the trigger. | framer-motion |
| [Intro Loader](Overlays/intro-loader/) | An Apple-inspired multilingual welcome splash and intro loader that rapidly cycles localized greetings with fluid blur transitions, progress tracking, and accessible skip controls. | framer-motion, lucide-react |
| [Morphing Dialog](Overlays/morphing-dialog/) | An expandable card trigger that fluidly morphs into a centered dialog without jarring popup animations. | framer-motion, lucide-react |
| [OriginDropdown](Overlays/origin-dropdown/) | A dropdown with origin-aware expansion — the menu materializes from the chosen side with a slight scale and an inward translation, so its perceived origin is the trigger edge closest to the menu. | framer-motion, lucide-react |
| [Peek Card](Overlays/peek-card/) | An origin-anchored contextual preview popover that emerges directly from target triggers on hover or tap with smart collision edge detection and rich metadata summaries. | framer-motion, lucide-react |
| [Selection Basket](Overlays/selection-basket/) | A floating bulk-action toolbar that smoothly rises from the bottom of the screen when multiple dataset items are selected, supporting batch operations, horizontal scrolling, and clear triggers. | framer-motion, lucide-react |
| [SettleModal](Overlays/settle-modal/) | A modal whose content has a tiny scale/settle instead of a generic fade. The panel scales 0.94 -> 1.02 -> 1.0 with a small y travel, then the inner content layers its own gentle settle on top. | framer-motion, lucide-react |
| [Sheet](Overlays/sheet/) | A draggable sheet / drawer that slides in from any side and can be dragged away to dismiss — swipe left/right sheets anywhere on touch, top/bottom sheets via the grab handle. Springs back if you let go early. | framer-motion, lucide-react |
| [Spotlight Search](Overlays/spotlight-search/) | A global command palette and search overlay triggered by ⌘K featuring real-time fuzzy filtering, moving active highlight springs, kbd shortcuts, and full keyboard navigation. | framer-motion, lucide-react |
