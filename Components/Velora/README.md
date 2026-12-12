# Velora UI components & blocks

101 components + 31 blocks from [Velora UI](https://velora.colorlib.com) by Colorlib, pulled as data from its public shadcn registry. Animated React components and complete page sections for Tailwind CSS v4 + shadcn/ui; roughly half use Motion (`motion/react`), the rest are dependency-free or use only `lucide-react`. Every component respects `prefers-reduced-motion`.

## Setup

- React 19 / Next.js (or any React + Tailwind CSS v4 project) with shadcn/ui set up, including the `@/lib/utils` `cn()` helper. Components are primitive-agnostic (work with Base UI and Radix shadcn projects).
- Install any item into your project with the shadcn CLI, e.g. `npx shadcn@latest add https://velora.colorlib.com/r/marquee.json` (or `npx shadcn@latest add @velora/marquee` with the `@velora` namespace configured in `components.json`). Installing a block also installs every Velora component it uses.
- Brand colours come from CSS variables (`--brand`, `--brand-from`, `--brand-via`, `--brand-to`) the CLI adds to `globals.css`; some items add keyframes/`@theme` entries too — each item's README and `metadata.json` record exactly what its registry entry adds.
- Or copy the source file(s) from an item's folder here directly and add its listed dependencies yourself.

## Layout

Components live under their upstream category (`<Category>/<slug>/`); blocks under `Blocks/<Category>/<slug>/` using the block-section headings from upstream `llms.txt`. Each folder holds the exact registry source file(s), a README (description, props/accessibility where upstream publishes them, dependencies, install command, example) and `metadata.json`.

Velora Pro's 114 application blocks are **not** included: their source is paid and not in the public registry (previews only).

## License

MIT — see [LICENSE-Velora.md](LICENSE-Velora.md). Source: https://velora.colorlib.com · Registry: https://velora.colorlib.com/r/<slug>.json · Index: https://velora.colorlib.com/llms.txt · Full docs: https://velora.colorlib.com/llms-full.txt

## Components (101)

### Backgrounds (16)

| Item | Description | npm deps |
|---|---|---|
| [Aurora Background](Backgrounds/aurora-background/) | Velora's signature drifting aurora gradient backdrop. | — |
| [Background Beams](Backgrounds/background-beams/) | Light beams flowing along curved paths behind content. | motion |
| [Background Boxes](Backgrounds/background-boxes/) | An isometric grid whose cells light up in brand tints under the pointer. | — |
| [Dotted Glow Background](Backgrounds/dotted-glow-background/) | Canvas dot grid where drifting glows brighten dots and tint them toward the brand. | — |
| [Flickering Grid](Backgrounds/flickering-grid/) | Grid of squares fading in and out on staggered timers. | — |
| [Grid & Dot Pattern](Backgrounds/grid-pattern/) | SVG grid and dot backdrops with maskable depth. | — |
| [Lamp](Backgrounds/lamp/) | A glowing lamp-line header that expands into view. | motion |
| [Light Rays](Backgrounds/light-rays/) | God rays fanning down from the top of a section. | — |
| [Meteors](Backgrounds/meteors/) | Falling meteor streaks for dark hero and CTA sections. | — |
| [Noise Background](Backgrounds/noise-background/) | Drifting brand-gradient blobs under a static film-grain overlay; wraps its content. | — |
| [Particles](Backgrounds/particles/) | Drifting, twinkling particle field on a lightweight canvas. | — |
| [Retro Grid](Backgrounds/retro-grid/) | Perspective grid scrolling forever toward the horizon. | — |
| [Ripple](Backgrounds/ripple/) | Concentric rings pulsing outward — calm 'listening' backdrop. | — |
| [Shooting Stars](Backgrounds/shooting-stars/) | A twinkling star field with brand-tinted streaks shooting across at random. | — |
| [Vortex](Backgrounds/vortex/) | Brand-tinted particles spiralling into the centre, leaving soft fading trails. | — |
| [Wavy Background](Backgrounds/wavy-background/) | Blurred, translucent ribbons of brand colour flowing sideways on a canvas. | — |

### Text (12)

| Item | Description | npm deps |
|---|---|---|
| [Animated Gradient Text](Text/animated-gradient-text/) | Brand gradient sweeping continuously through text. | — |
| [Flip Words](Text/flip-words/) | Cycles words with a springy blur-flip transition. | motion |
| [Hyper Text](Text/hyper-text/) | Scrambles through letters and resolves into the real text. | — |
| [Morphing Text](Text/morphing-text/) | Blurs one phrase out as the next resolves in. | — |
| [Number Ticker](Text/number-ticker/) | Springs a number up when it enters the viewport. | motion |
| [Sparkles Text](Text/sparkles-text/) | Twinkling stars orbiting your headline. | motion |
| [Text Highlighter](Text/text-highlighter/) | Marker-pen sweep that draws in when the phrase scrolls into view. | motion |
| [Text Hover Effect](Text/text-hover-effect/) | Giant outlined word that draws in, then glows in brand colours under the pointer. | motion |
| [Text Reveal](Text/text-reveal/) | Word-by-word blur reveal on scroll. | motion |
| [Text Shimmer](Text/text-shimmer/) | A soft light sweep — great for AI loading states. | — |
| [Typewriter](Text/typewriter/) | Types, holds and deletes through a list of words. | motion |
| [Word Rotate](Text/word-rotate/) | Swaps a single word on a quiet vertical roll. | motion |

### Buttons (8)

| Item | Description | npm deps |
|---|---|---|
| [Confetti](Buttons/confetti/) | Dependency-free confetti burst, fired from anywhere. | — |
| [Magnetic Button](Buttons/magnetic-button/) | Leans toward the cursor and springs back on leave. | motion |
| [Moving Border](Buttons/moving-border/) | A light laps the button's border via offset-path. | — |
| [Rainbow Button](Buttons/rainbow-button/) | CTA cycling the brand ramp, with a matching glow beneath. | — |
| [Ripple Button](Buttons/ripple-button/) | Expands a ripple from the exact point you pressed. | — |
| [Shimmer Button](Buttons/shimmer-button/) | CTA button with a continuous light sweep. | — |
| [Stateful Button](Buttons/stateful-button/) | Button that morphs through loading, success and error states while a Promise settles. | — |
| [Theme Toggler](Buttons/theme-toggler/) | Wipes the new theme in as a circle using View Transitions. | — |

### Cards & Layout (21)

| Item | Description | npm deps |
|---|---|---|
| [Animated List](Cards%20%26%20Layout/animated-list/) | Looping feed that springs each item in, newest on top. | motion |
| [Animated Tooltip](Cards%20%26%20Layout/animated-tooltip/) | Avatar row with springy name tooltips on hover. | motion |
| [Avatar Circles](Cards%20%26%20Layout/avatar-circles/) | Stacked initials avatars with a +N badge — zero images. | — |
| [Bento Grid](Cards%20%26%20Layout/bento-grid/) | Feature bento with hover-reveal CTAs and rich backgrounds. | lucide-react |
| [Card Hover Effect](Cards%20%26%20Layout/card-hover-effect/) | Link-card grid with a highlight that glides to whichever card you hover or focus. | motion |
| [Card Stack](Cards%20%26%20Layout/card-stack/) | Deck that shuffles the top card to the back on a timer. | motion |
| [Compare Slider](Cards%20%26%20Layout/compare-slider/) | Before/after wipe with a keyboard-accessible divider. | — |
| [Direction Aware Hover](Cards%20%26%20Layout/direction-aware-hover/) | Overlay enters from the edge the cursor actually crossed. | — |
| [Dock](Cards%20%26%20Layout/dock/) | macOS-style dock with cursor magnification. | motion |
| [Draggable Card](Cards%20%26%20Layout/draggable-card/) | Scattered photo cards you can fling around with inertia, tilt and bounds. | motion |
| [Evervault Card](Cards%20%26%20Layout/evervault-card/) | Card that reveals shuffling brand-tinted characters through a mask following the pointer. | — |
| [Expandable Card](Cards%20%26%20Layout/expandable-card/) | Expands into a centred panel with shared-layout transitions. | motion |
| [File Tree](Cards%20%26%20Layout/file-tree/) | Collapsible tree for documenting project structure. | — |
| [Focus Cards](Cards%20%26%20Layout/focus-cards/) | Image grid where the hovered card stays sharp while the others blur and step back. | — |
| [Glare Card](Cards%20%26%20Layout/glare-card/) | Sheet of light tracking the cursor, like a foil trading card. | — |
| [Layout Grid](Cards%20%26%20Layout/layout-grid/) | Bento grid of image tiles that expand in place to reveal rich content. | motion |
| [Marquee](Cards%20%26%20Layout/marquee/) | Seamless scrolling loop — horizontal, vertical, hover-pause. | — |
| [Orbiting Circles](Cards%20%26%20Layout/orbiting-circles/) | Items evenly distributed on rotating orbital rings. | — |
| [Spotlight Card](Cards%20%26%20Layout/spotlight-card/) | A radial glow that follows the cursor across the card. | — |
| [Tilt Card](Cards%20%26%20Layout/tilt-card/) | 3D perspective tilt that tracks the cursor. | motion |
| [Wobble Card](Cards%20%26%20Layout/wobble-card/) | Colored card that drifts toward the pointer, with parallax content and grain. | motion |

### Navigation (6)

| Item | Description | npm deps |
|---|---|---|
| [Animated Sidebar](Navigation/animated-sidebar/) | Icon rail that expands on hover or focus and turns into a drawer on narrow screens. | — |
| [Animated Tabs](Navigation/animated-tabs/) | Tabs with a gliding pill and panels stacked like cards that peek behind. | motion |
| [Floating Navbar](Navigation/floating-navbar/) | Hides on scroll down, returns the moment you scroll up. | — |
| [Navbar Menu](Navigation/navbar-menu/) | Hover-driven menu whose pill and panel morph between items. | motion |
| [Resizable Navbar](Navigation/resizable-navbar/) | Full-width navbar that shrinks into a floating, blurred pill once you scroll. | motion |
| [Sticky Banner](Navigation/sticky-banner/) | Dismissible announcement bar pinned above the header. | — |

### Forms (3)

| Item | Description | npm deps |
|---|---|---|
| [File Drop](Forms/file-drop/) | Upload zone that lifts and glows while a file is over it. | — |
| [Stepper](Forms/stepper/) | Progress indicator for multi-step forms and checkouts. | motion |
| [Vanish Input](Forms/vanish-input/) | Search field whose placeholder cycles while empty. | motion |

### Overlays (1)

| Item | Description | npm deps |
|---|---|---|
| [Animated Modal](Overlays/animated-modal/) | Native dialog whose panel springs in with a tilt over a blurred backdrop. | motion |

### Loaders (2)

| Item | Description | npm deps |
|---|---|---|
| [Loaders](Loaders/loaders/) | Five tiny CSS loading indicators — dots, pulse, orbit, bars and spinner. | — |
| [Multi Step Loader](Loaders/multi-step-loader/) | Full-screen overlay that ticks through a list of steps, keeping the active one centred. | — |

### Social Proof (3)

| Item | Description | npm deps |
|---|---|---|
| [Animated Testimonials](Social%20Proof/animated-testimonials/) | Crossfades portraits behind a rotating quote. | motion |
| [Logo Cloud](Social%20Proof/logo-cloud/) | Customer logos muted until hovered, so they read as texture. | — |
| [Tweet Card](Social%20Proof/tweet-card/) | Static social-proof card — props, not an API call. | — |

### Scroll (9)

| Item | Description | npm deps |
|---|---|---|
| [Container Scroll](Scroll/container-scroll/) | Screenshot panel that rotates flat as it scrolls into view. | motion |
| [Hero Parallax](Scroll/hero-parallax/) | Hero copy over three card rows that slide apart as a tilted block flattens. | motion |
| [Macbook Scroll](Scroll/macbook-scroll/) | A CSS-drawn laptop pins in place and opens its lid as the screenshot scales up. | motion |
| [Parallax Grid](Scroll/parallax-grid/) | Gallery columns drifting at different rates for depth. | motion |
| [Scroll Progress](Scroll/scroll-progress/) | Gradient page-progress bar pinned to the top. | motion |
| [Scroll Velocity](Scroll/scroll-velocity/) | Marquee whose speed and direction follow your scrolling. | motion |
| [Sticky Scroll](Scroll/sticky-scroll/) | Copy scrolls past a pinned panel that swaps per section. | motion |
| [Timeline](Scroll/timeline/) | Vertical timeline with sticky labels and a gradient beam that fills as you scroll. | motion |
| [Tracing Beam](Scroll/tracing-beam/) | Gradient line that draws itself down long-form content. | motion |

### Effects (4)

| Item | Description | npm deps |
|---|---|---|
| [Animated Beam](Effects/animated-beam/) | Draws an animated connection between any two elements. | motion |
| [Blur Fade](Effects/blur-fade/) | The workhorse entrance — blur, fade and drift into view. | motion |
| [Border Beam](Effects/border-beam/) | A beam of light traveling around any border. | motion |
| [Glowing Effect](Effects/glowing-effect/) | Border glow that follows the pointer around a card's edge as it comes near. | — |

### 3D (2)

| Item | Description | npm deps |
|---|---|---|
| [3D Card](3D/3d-card/) | Perspective card that turns toward the pointer while its layers lift to different depths. | motion |
| [3D Pin](3D/3d-pin/) | Card that tilts back as a glowing pin rises with a label chip and rippling rings. | — |

### Carousels (3)

| Item | Description | npm deps |
|---|---|---|
| [3D Marquee](Carousels/3d-marquee/) | A tilted 3D grid of images whose columns scroll up and down in an endless loop. | — |
| [Apple Cards Carousel](Carousels/apple-cards-carousel/) | Snap-scrolling row of tall image cards that morph into a full modal story. | motion |
| [Image Slider](Carousels/image-slider/) | Full-bleed image slider with crossfade-zoom, autoplay, dots, arrows and swipe. | motion |

### Cursor & Pointer (4)

| Item | Description | npm deps |
|---|---|---|
| [Following Pointer](Cursor%20%26%20Pointer/following-pointer/) | Swaps the cursor for an arrow and a name tag that trail the pointer inside a region. | motion |
| [Lens](Cursor%20%26%20Pointer/lens/) | Circular magnifier that follows the pointer or arrow keys to zoom into an image. | — |
| [Pointer Highlight](Cursor%20%26%20Pointer/pointer-highlight/) | Draws an outline around a phrase on scroll, then glides a pointer icon to its corner. | motion |
| [Smooth Cursor](Cursor%20%26%20Pointer/smooth-cursor/) | Dot-and-ring custom cursor; the ring trails on a spring and grows over links and buttons. | motion |

### Data & Maps (3)

| Item | Description | npm deps |
|---|---|---|
| [Data Grid](Data%20%26%20Maps/data-grid/) | Sortable, searchable, filterable table with selection, column toggles and pagination, built on TanStack Table. | @tanstack/react-table@^8.21.3, lucide-react |
| [Globe](Data%20%26%20Maps/globe/) | Dotted canvas globe with markers, great-circle arcs, drag and keyboard rotation. | — |
| [World Map](Data%20%26%20Maps/world-map/) | Dotted SVG world map with markers, pulsing hubs and animated connection arcs. | — |

### Mockups (4)

| Item | Description | npm deps |
|---|---|---|
| [Browser Mockup](Mockups/browser-mockup/) | Browser window frame for product screenshots. | — |
| [Code Block](Mockups/code-block/) | Code panel with tabs, line numbers, highlighted lines and a copy button. | lucide-react |
| [iPhone Mockup](Mockups/iphone-mockup/) | iPhone frame with dynamic island — pure CSS. | — |
| [Terminal](Mockups/terminal/) | A terminal window that types its lines in view. | motion |

## Blocks (31)

### Hero Sections (6)

| Item | Description | npm deps |
|---|---|---|
| [Aurora hero](Blocks/Hero%20Sections/hero-aurora/) | Centered hero with a drifting aurora, dotted backdrop, announcement pill and staggered copy. | lucide-react |
| [Globe split hero](Blocks/Hero%20Sections/hero-globe/) | Split hero with copy, CTAs and live stats beside an interactive dotted globe with arcs. | lucide-react |
| [Product screenshot hero](Blocks/Hero%20Sections/hero-screenshot/) | Centered headline above a dashboard in a browser frame with a border beam and a logo row. | lucide-react |
| [Phone split hero](Blocks/Hero%20Sections/hero-split-phone/) | App launch hero with an email capture on the left and an app screen in an iPhone frame. | lucide-react |
| [Wavy hero](Blocks/Hero%20Sections/hero-waves/) | Bold centered hero over flowing waves, with a rotating headline word and avatar social proof. | lucide-react |
| [Developer tool hero](Blocks/Hero%20Sections/hero-grid-minimal/) | Minimal hero on a retro grid with a typed headline accent, an install terminal and two CTAs. | lucide-react |

### Feature Sections (5)

| Item | Description | npm deps |
|---|---|---|
| [Bento feature grid](Blocks/Feature%20Sections/features-bento/) | Five-card bento grid with live visuals: integration beams, orbiting icons, a chart, a tag marquee and a globe. | lucide-react |
| [Icon feature grid](Blocks/Feature%20Sections/features-icon-grid/) | Heading and six icon feature cards in a three-column grid, each border lit by a cursor-following glow. | lucide-react |
| [Tabbed product tour](Blocks/Feature%20Sections/features-tabs/) | Product tour with animated tabs; each tab pairs short copy and a checklist with a Tailwind-built app mock. | lucide-react |
| [Alternating screenshot rows](Blocks/Feature%20Sections/features-split-screenshot/) | Two alternating rows of copy with a checklist beside a browser-framed dashboard mock, sides swapped. | lucide-react |
| [Numbered steps](Blocks/Feature%20Sections/features-steps/) | How-it-works section with four numbered steps on a gradient connector line, each with a small UI visual. | lucide-react |

### Pricing Sections (3)

| Item | Description | npm deps |
|---|---|---|
| [Three-tier pricing](Blocks/Pricing%20Sections/pricing-three-tiers/) | Three plan cards with a monthly/yearly switch, a savings badge and a highlighted middle plan. | lucide-react |
| [Single plan pricing](Blocks/Pricing%20Sections/pricing-single-plan/) | One all-inclusive plan card beside a benefit list and short reassurance answers. | lucide-react |
| [Pricing comparison table](Blocks/Pricing%20Sections/pricing-comparison/) | Grouped feature comparison table with a sticky plan header, and per-plan tabs on mobile. | lucide-react |

### Testimonial Sections (3)

| Item | Description | npm deps |
|---|---|---|
| [Testimonial marquee](Blocks/Testimonial%20Sections/testimonials-marquee/) | Two rows of review cards scrolling in opposite directions, with faded edges and pause on hover or focus. | lucide-react |
| [Featured testimonial](Blocks/Testimonial%20Sections/testimonials-featured/) | One rotating quote with crossfading portraits, framed by a beam card over a row of counting stats. | lucide-react |
| [Testimonial grid](Blocks/Testimonial%20Sections/testimonials-grid/) | Masonry wall of social posts and quote cards, led by a wide case-study quote with a headline metric. | lucide-react |

### CTA Sections (3)

| Item | Description | npm deps |
|---|---|---|
| [Vortex CTA band](Blocks/CTA%20Sections/cta-vortex/) | Dark rounded call-to-action band over a brand-tinted particle vortex, with two actions and fine print. | lucide-react |
| [Split CTA with product visual](Blocks/CTA%20Sections/cta-split-image/) | Two-column CTA card with a benefit list and a dashboard mock-up, traced by an animated border beam. | lucide-react |
| [Newsletter sign-up](Blocks/CTA%20Sections/cta-newsletter/) | Newsletter card over a glowing dot grid with a labelled email field, subscriber avatars and a privacy note. | lucide-react |

### Logo Clouds (2)

| Item | Description | npm deps |
|---|---|---|
| [Logo marquee](Blocks/Logo%20Clouds/logos-marquee/) | A “Trusted by” line over a scrolling strip of grayscale logos that take their colour on hover. | — |
| [Logo grid](Blocks/Logo%20Clouds/logos-grid/) | Bordered grid of customer logos with a cursor spotlight per cell, beside a heading and stories link. | lucide-react |

### FAQ Sections (2)

| Item | Description | npm deps |
|---|---|---|
| [Centered FAQ accordion](Blocks/FAQ%20Sections/faq-accordion/) | Centered heading over an accordion of eight questions, closed by a contact row. | lucide-react |
| [Two-column FAQ](Blocks/FAQ%20Sections/faq-two-column/) | Sticky intro and contact card on the left, an accordion of questions on the right. | lucide-react |

### Navbars (2)

| Item | Description | npm deps |
|---|---|---|
| [Floating pill navbar](Blocks/Navbars/navbar-floating/) | Full-width navbar that shrinks into a blurred floating pill on scroll, with a CTA and mobile menu. | lucide-react |
| [Mega menu navbar](Blocks/Navbars/navbar-mega/) | Top bar with a keyboard-accessible Product mega menu, search, sign-in and a slide-over mobile menu. | lucide-react |

### Footers (3)

| Item | Description | npm deps |
|---|---|---|
| [Link columns footer](Blocks/Footers/footer-columns/) | Footer with logo, tagline and social links, four link columns and a copyright bar with legal links. | — |
| [Giant wordmark footer](Blocks/Footers/footer-wordmark/) | Minimal footer that ends in an oversized outlined wordmark lighting up in brand colours under the pointer. | lucide-react |
| [Newsletter footer](Blocks/Footers/footer-newsletter/) | Footer with a newsletter sign-up row, link columns and a live “All systems normal” status badge. | lucide-react |

### Login & Sign-up (2)

| Item | Description | npm deps |
|---|---|---|
| [Split login page](Blocks/Login%20%26%20Sign-up/auth-login-split/) | Login form with password reveal, remember-me and social sign-in beside an aurora testimonial panel. | lucide-react |
| [Sign-up card](Blocks/Login%20%26%20Sign-up/auth-signup-card/) | Centered sign-up card over a grid and light beams, with live password rules, terms and social sign-up. | lucide-react |
