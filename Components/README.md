# Motion Brew components

**101 animated React components** from [Motion Brew](https://motion-brew.com), pulled 2026-12-12 through its public MCP server (`https://motion-brew.com/mcp`) and arranged by category. Each component is one self-contained `.tsx` file with its animated icons and `cn()` helper inside, plus a README (props, usage, packages) and `metadata.json` beside it.

## Setup

- **React 18 or 19** in any setup (Vite, Next.js, Remix, Astro islands). Files start with `"use client"`, so they work in the Next.js App Router as-is.
- **Tailwind CSS v4** (`tailwindcss` with `@tailwindcss/vite` or `@tailwindcss/postcss`, plus `@import "tailwindcss";` in the main CSS). If component files live outside the folders Tailwind scans, add an `@source` line for them.
- **Per-component npm packages** are listed in each README, commonly `motion`, `clsx` and `tailwind-merge`, with some components adding `gsap` or `three`.
- A few components put a `dark` class on themselves; add `@custom-variant dark (&:where(.dark, .dark *));` to the CSS for those. Every component honours `prefers-reduced-motion`; keep those checks when editing.

## Use a component

Copy `Components/<Category>/<slug>/<slug>.tsx` into your project's components folder, install the packages its README names, and wire it up from the usage example in that README. Sample Unsplash images in the files are demo placeholders; pass your own images through props.

## MCP connection

Muse reaches the live catalogue through the `custom.motion-brew` connector (`~/workspace/custom-connectors/custom.motion-brew/`), a public read-only MCP endpoint with five tools: `search_components`, `list_components`, `get_component`, `get_install_plan`, `get_setup`. Refresh this folder anytime with `python3 scripts/pull-motion-brew.py`, then `python3 scripts/build-library.py` to refresh `know.md`.

## Index

### Cards (33)

Pricing, profile, feature, wallet and testimonial cards that tilt, morph and answer the pointer.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [AddCard](Cards/add-card/) | `add-card` | Motion | clsx, motion, tailwind-merge | An empty state for payments: a white card that asks for a first payment card. |
| [AuraCard](Cards/aura-card/) | `aura-card` | Motion | clsx, motion, tailwind-merge | A feature card on a live two colour gradient: a main pool flows in the lower left and a second colour drifts in from the lower right, blending into it under a moving film grain (on the colour only) while the top stays clear for the title and copy. |
| [AvatarTestimonial](Cards/avatar-testimonial/) | `avatar-testimonial` | Motion | clsx, lucide-react, motion, tailwind-merge | A testimonial card driven by a row of avatars. |
| [BillList](Cards/bill-list/) | `bill-list` | Motion | clsx, motion, tailwind-merge | A white card of upcoming bills and subscriptions. |
| [BookingCard](Cards/booking-card/) | `booking-card` | Motion + GSAP | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A white booking card for a trial class, a demo call or any slot someone reserves. |
| [BrandBridge](Cards/brand-bridge/) | `brand-bridge` | Motion | clsx, motion, tailwind-merge | A feature card for any site or app. |
| [ColumnCard](Cards/column-card/) | `column-card` | Motion | clsx, motion, tailwind-merge | A tall white card with a small live pill, a headline, a short line of body text and a few big rounded columns standing in a soft gray stage over faint guide lines, each carrying its value inside at the top, with a dot legend and the total in a footer. |
| [ContactCard](Cards/contact-card/) | `contact-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A Contact link that lives inside a sentence ("Not just a simple Contact button."), set in the sentence's own size, weight and colour with just an arrow after it. |
| [ContourFeatureCard](Cards/contour-feature-card/) | `contour-feature-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A product feature card: a browser window with a small dashboard rises in front of a live topographic map. |
| [DecayCard](Cards/decay-card/) | `decay-card` | Motion | clsx, motion, tailwind-merge | A full-bleed image card with its text laid over the picture. |
| [EventCard](Cards/event-card/) | `event-card` | Motion + GSAP | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A minimal white card with the details of one event: a small kind line over the title, then the date and a time whose clock hands sweep round to the start when the card comes into view. |
| [FluxCard](Cards/flux-card/) | `flux-card` | Motion | clsx, motion, tailwind-merge | A feature card on a pixelated gradient. |
| [GlobeCard](Cards/globe-card/) | `globe-card` | Motion + Three.js | clsx, lucide-react, motion, tailwind-merge, three | A feature card, for a team or about page or anywhere else, with a dotted 3D globe rising from its bottom edge over a soft colored glow. |
| [GradientCard](Cards/gradient-card/) | `gradient-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A metric card on a live mesh gradient. |
| [IntegrationHub](Cards/integration-hub/) | `integration-hub` | Motion | clsx, lucide-react, motion, tailwind-merge | A ring of app tiles wired into one hub in the middle. |
| [LiquidCard](Cards/liquid-card/) | `liquid-card` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A tall card with a huge icon bleeding off its right edge, used as a glass container. |
| [LiquidMetalCard](Cards/liquid-metal-card/) | `liquid-metal-card` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A white image card that melts into a second picture under a flood of black liquid metal. |
| [MetalCardStack](Cards/metal-card-stack/) | `metal-card-stack` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A stack of metal payment cards that feel like the real thing: brushed metal with a fine grain, bevelled edges that catch the light, a visible card edge underneath, an embossed number and a light sheen that slides across the surface as the front card tilts toward the pointer. |
| [OrbitCard](Cards/orbit-card/) | `orbit-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A feature card for a community, a network or a user count. |
| [ParticleCard](Cards/particle-card/) | `particle-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A product feature card whose hero visual is made of particles. |
| [PixelFeatureCard](Cards/pixel-feature-card/) | `pixel-feature-card` | Motion | clsx, lucide-react, motion, tailwind-merge | A product feature card: a phone with a small app screen stands in front of a field of dithered pixel clouds. |
| [PricingCard](Cards/pricing-card/) | `pricing-card` | Motion | clsx, lucide-react, motion, tailwind-merge | One plan as a white card resting in a soft grey shell, like a print in a mount, with a label strip along the top of the shell. |
| [ProfileCard](Cards/profile-card/) | `profile-card` | Motion | clsx, motion, tailwind-merge | A white profile card for a creator. |
| [ReactionCard](Cards/reaction-card/) | `reaction-card` | Motion | clsx, motion, tailwind-merge | A white post card with three reaction buttons, each with its own pop-up of choices in the spirit of a social feed. |
| [RecapCard](Cards/recap-card/) | `recap-card` | Motion | clsx, motion, tailwind-merge | A white summary card that reads like a sentence. |
| [RoadmapCard](Cards/roadmap-card/) | `roadmap-card` | Motion | clsx, motion, tailwind-merge | A white card that walks through the phases of a product roadmap like stories. |
| [RollingCardStack](Cards/rolling-card-stack/) | `rolling-card-stack` | Motion | clsx, lucide-react, motion, tailwind-merge | A deck of metric cards that rolls forward like a rolodex. |
| [ScoreCard](Cards/score-card/) | `score-card` | Motion | clsx, motion, tailwind-merge | A white chart card with a big score and a few pill bars. |
| [TeamMemberCard](Cards/team-member-card/) | `team-member-card` | Motion | clsx, motion, tailwind-merge | A white card for a person on the team. |
| [TeamMorph](Cards/team-morph/) | `team-morph` | Motion | clsx, motion, tailwind-merge | A presence pill that morphs into a team card. |
| [TestimonialStack](Cards/testimonial-stack/) | `testimonial-stack` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A stack of white testimonial cards that you swipe through like a deck. |
| [TiltCard](Cards/tilt-card/) | `tilt-card` | Motion | clsx, motion, tailwind-merge | A card that tilts in 3D toward the cursor on a spring, lifts slightly, and catches a glare highlight that slides opposite the tilt. |
| [WalletCard](Cards/wallet-card/) | `wallet-card` | Motion | clsx, motion, tailwind-merge | A balance card with a currency switch and quick actions. |

### Forms (12)

Inputs, sliders, OTP codes, file drops, sign in and prompt boxes with feedback on every press, keystroke and drop.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [AmountSlider](Forms/amount-slider/) | `amount-slider` | Motion | clsx, lucide-react, motion, tailwind-merge | A white card for picking an amount. |
| [AuthCard](Forms/auth-card/) | `auth-card` | Motion | clsx, motion, tailwind-merge | One white card for signing in and signing up. |
| [FileDrop](Forms/file-drop/) | `file-drop` | Motion + GSAP | clsx, gsap, motion, tailwind-merge | A white upload card with a drag and drop zone. |
| [MessageComposer](Forms/message-composer/) | `message-composer` | Motion | clsx, lucide-react, motion, tailwind-merge | A white rich text composer for a chat or a comment thread. |
| [MorphSearch](Forms/morph-search/) | `morph-search` | Motion | clsx, lucide-react, motion, tailwind-merge | A search pill that turns into a white card on focus. |
| [OtpCode](Forms/otp-code/) | `otp-code` | Motion | clsx, motion, tailwind-merge | A white card that asks for a one time code sent to an email address or a phone. |
| [PaymentForm](Forms/payment-form/) | `payment-form` | Motion + GSAP | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A white card for adding a payment card. |
| [PromptInput](Forms/prompt-input/) | `prompt-input` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A white composer for an AI assistant. |
| [RollingStepper](Forms/rolling-stepper/) | `rolling-stepper` | Motion | clsx, lucide-react, motion, tailwind-merge | A number stepper whose digits roll like an odometer. |
| [SearchModal](Forms/search-modal/) | `search-modal` | Motion | clsx, motion, tailwind-merge | A search field with a card that drops down once it is used. |
| [VerifyFlow](Forms/verify-flow/) | `verify-flow` | Motion + GSAP | @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge | A verification card in three stages: connect, check, verified. |
| [VoicePrompt](Forms/voice-prompt/) | `voice-prompt` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A composer for an AI assistant that you can talk to. |

### Navigation (9)

Tab bars, menus, sidebars and accordions that glide between states and guide the eye.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [AccountMenu](Navigation/account-menu/) | `account-menu` | Motion | clsx, motion, tailwind-merge | A profile pill that morphs into a full account card. |
| [ActionMenu](Navigation/action-menu/) | `action-menu` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A dropdown of actions and links with a crafted feel. |
| [BlurAccordion](Navigation/blur-accordion/) | `blur-accordion` | Motion | clsx, motion, tailwind-merge | An accordion whose panels open on a spring and smear with a vertical motion blur while they move. |
| [ContextMenu](Navigation/context-menu/) | `context-menu` | Motion | clsx, motion, tailwind-merge | Wraps any content and opens a white menu at the pointer when it is right clicked, springing out of that corner while its rows rise in. |
| [LiquidTabs](Navigation/liquid-tabs/) | `liquid-tabs` | Motion | clsx, motion, tailwind-merge | Icon tabs over a white panel, where the chosen tab is a white bump that grows out of the panel's top edge, joined to it by soft inward curves so the tab and the panel read as one piece. |
| [PillTabs](Navigation/pill-tabs/) | `pill-tabs` | Motion | clsx, motion, tailwind-merge | Tabs on a tinted track with a white pill that slides to the active tab. |
| [ProfileMenu](Navigation/profile-menu/) | `profile-menu` | Motion | clsx, motion, tailwind-merge | A white profile menu card for a workspace app. |
| [SidebarNav](Navigation/sidebar-nav/) | `sidebar-nav` | Motion | clsx, motion, tailwind-merge | A white app sidebar that folds between a full rail of icons and labels and a slim rail of icons only. |
| [TabBar](Navigation/tab-bar/) | `tab-bar` | Motion | clsx, motion, tailwind-merge | A white, fully rounded mobile bottom navigation in three styles. |

### Buttons (7)

Magnetic, hold to confirm, slide to commit and download buttons with springy presses and states that change in place.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [BellToggle](Buttons/bell-toggle/) | `bell-toggle` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | A pill toggle for notifications. |
| [DownloadButton](Buttons/download-button/) | `download-button` | Motion + GSAP | @gsap/react, clsx, gsap, motion, tailwind-merge | An ink pill that shows a download from start to finish. |
| [FuseButton](Buttons/fuse-button/) | `fuse-button` | Motion | clsx, lucide-react, motion, tailwind-merge | An action button whose done state carries an undo on a burning fuse. |
| [HoldToConfirm](Buttons/hold-to-confirm/) | `hold-to-confirm` | Motion | clsx, lucide-react, motion, tailwind-merge | A button you hold to confirm. |
| [MagneticButton](Buttons/magnetic-button/) | `magnetic-button` | Motion | clsx, motion, tailwind-merge | A button that leans toward the cursor on a spring. |
| [ReceiptButton](Buttons/receipt-button/) | `receipt-button` | GSAP | @gsap/react, clsx, gsap, tailwind-merge | A pay button that turns into a receipt printer. |
| [SlideCommit](Buttons/slide-commit/) | `slide-commit` | Motion | clsx, motion, tailwind-merge | A slide-to-confirm pill for actions worth a deliberate gesture: paying, sending, deleting. |

### Charts (14)

Gauges, rings, streams, calendars and metric cards that draw themselves in and answer the pointer.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [ActivityGrid](Charts/activity-grid/) | `activity-grid` | Motion | clsx, motion, tailwind-merge | A white card with a year of daily activity as a heatmap: one column per week, one square per day, in tints and shades of one colour, dark ink by default: light on quiet days, deep on the busiest. |
| [CalendarAgenda](Charts/calendar-agenda/) | `calendar-agenda` | Motion | clsx, lucide-react, motion, tailwind-merge | A day planner card: a week strip on top and the chosen day's events below, each with its time, length and a colored bar. |
| [ChannelMix](Charts/channel-mix/) | `channel-mix` | Motion | clsx, lucide-react, motion, tailwind-merge | A white marketing card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the week's sessions on rolling digits and a row of slim ticks that splits them by channel. |
| [DeployStreak](Charts/deploy-streak/) | `deploy-streak` | Motion | clsx, motion, tailwind-merge | A white card for a team's shipping streak: a title with an animated flame, a big count of days in a row with a deploy and a grid of dots, one per day. |
| [DeviceTraffic](Charts/device-traffic/) | `device-traffic` | Motion | clsx, lucide-react, motion, tailwind-merge | A white traffic card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the total visitors on rolling digits and a column per device. |
| [GoalGauge](Charts/goal-gauge/) | `goal-gauge` | Motion | clsx, motion, tailwind-merge | A half-ring goal meter split by source. |
| [GrowthStream](Charts/growth-stream/) | `growth-stream` | Motion | clsx, motion, tailwind-merge | A total built up over time, drawn as nested bands that step wider before each checkpoint. |
| [MetricSplit](Charts/metric-split/) | `metric-split` | Motion | clsx, motion, tailwind-merge | A card that splits a total across three metrics: one rounded bar of proportional segments (solid, light, striped), with each metric's dot, label and odometer number under its segment. |
| [MixChart](Charts/mix-chart/) | `mix-chart` | Motion | clsx, motion, tailwind-merge | A white chart card of stacked bars, each bar split into a few vivid segments with small gaps between them. |
| [MonthCalendar](Charts/month-calendar/) | `month-calendar` | Motion | clsx, motion, tailwind-merge | A white month calendar. |
| [QuotaGauge](Charts/quota-gauge/) | `quota-gauge` | Motion | clsx, motion, tailwind-merge | A white card for a plan's credit quota: a three quarter gauge made of radial ticks, like a speedometer, around a bolt. |
| [RangeChart](Charts/range-chart/) | `range-chart` | Motion | clsx, lucide-react, motion, tailwind-merge | A white card that charts a range for each day, like heart rate: a pill from each day's low to high on a soft column track, separate bubbles for outlying readings, and a dashed average line. |
| [SpendingMeter](Charts/spending-meter/) | `spending-meter` | Motion | clsx, motion, tailwind-merge | A spending card with a segmented bar. |
| [UsageRing](Charts/usage-ring/) | `usage-ring` | Motion | clsx, motion, tailwind-merge | A white card for plan usage: a ring made of short segments around a big percent. |

### Text (10)

Headlines and labels that blur in, flip, shimmer, rotate, type out and wave, word by word or letter by letter.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [AnnotationText](Text/annotation-text/) | `annotation-text` | Motion | clsx, motion, tailwind-merge | Hand-drawn pen marks draw themselves around words when they scroll into view: an underline, a circle, a box or a strike-through, each with a slightly wobbly stroke so it reads as drawn, not ruled. |
| [BackspaceText](Text/backspace-text/) | `backspace-text` | Motion | clsx, motion, tailwind-merge | Types a word, holds, backspaces it letter by letter and types the next, on a loop, with a blinking caret. |
| [BinaryText](Text/binary-text/) | `binary-text` | Motion | clsx, motion, tailwind-merge | The text scrambles into 0s and 1s, then decodes left to right back into the real characters. |
| [BlurText](Text/blur-text/) | `blur-text` | Motion | clsx, motion, tailwind-merge | Words (or letters) rise out of a blur one after another as the text scrolls into view, settling sharp and in place. |
| [FlipWords](Text/flip-words/) | `flip-words` | Motion | clsx, motion, tailwind-merge | One word in a sentence flips to the next on a loop. |
| [GradientText](Text/gradient-text/) | `gradient-text` | Motion | clsx, motion, tailwind-merge | A slow gradient flows through the letters on a seamless loop, clipped to the glyphs. |
| [HighlightText](Text/highlight-text/) | `highlight-text` | Motion | clsx, motion, tailwind-merge | A marker sweeps behind chosen phrases one after another as the paragraph scrolls into view, with a slight hand-held skew. |
| [RotatingText](Text/rotating-text/) | `rotating-text` | Motion | clsx, motion, tailwind-merge | Text set on a circle spins slowly around a center badge. |
| [ShimmerText](Text/shimmer-text/) | `shimmer-text` | Motion | clsx, motion, tailwind-merge | A bright band sweeps across muted text on a loop, the thinking sheen used for AI and loading states. |
| [WaveText](Text/wave-text/) | `wave-text` | Motion | clsx, motion, tailwind-merge | A heading whose words warp like liquid when you touch them. |

### Galleries (7)

Carousels and image galleries that slide, tilt, spin and fan out with real physics.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [DepthCarousel](Galleries/depth-carousel/) | `depth-carousel` | Motion | clsx, motion, tailwind-merge | A stack of cards receding into depth along a diagonal, each turned a little toward the viewer. |
| [DuoFlip](Galleries/duo-flip/) | `duo-flip` | Motion | clsx, lucide-react, motion, tailwind-merge | A gallery that turns its pictures over with a liquid fold. |
| [InfiniteGallery](Galleries/infinite-gallery/) | `infinite-gallery` | Motion | clsx, motion, tailwind-merge | An endless wall of work you can move in any direction and never reach the edge of. |
| [PrismCarousel](Galleries/prism-carousel/) | `prism-carousel` | Motion | clsx, motion, tailwind-merge | An endless loop of cards, images or metrics, circling slowly through a soft stage that fills its container, with a liquid glass lens at each edge. |
| [ProjectIndex](Galleries/project-index/) | `project-index` | Motion + GSAP | clsx, gsap, motion, tailwind-merge | An editorial project index: a numbered list of projects beside a large image panel. |
| [RibbonGallery](Galleries/ribbon-gallery/) | `ribbon-gallery` | Motion | clsx, lucide-react, motion, tailwind-merge | An endless ribbon of cards wrapped on the inside of a curved screen and tilted across the frame, 20 degrees by default. |
| [TiltCarousel](Galleries/tilt-carousel/) | `tilt-carousel` | Motion | clsx, motion, tailwind-merge | A row of photo cards that moves on by itself: the one in the middle faces you square on and every card beside it turns away in 3D, shrinking, dimming and softening a little more the further out it sits. |

### Backgrounds (7)

WebGL light, pixel fields, contour lines and magnetic flows that move behind your content.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [ContourLines](Backgrounds/contour-lines/) | `contour-lines` | Motion | clsx, motion, tailwind-merge | A background of live topographic contour lines. |
| [GravityTagPile](Backgrounds/gravity-tag-pile/) | `gravity-tag-pile` | Motion | clsx, motion, tailwind-merge | Tags drop into the card, bounce, spin and pile up under real physics. |
| [MagneticFlow](Backgrounds/magnetic-flow/) | `magnetic-flow` | GSAP | @gsap/react, clsx, gsap, tailwind-merge | A stack of cards that follows the leader like a snake, then bursts open like the sun. |
| [PixelBlast](Backgrounds/pixel-blast/) | `pixel-blast` | Motion | clsx, motion, tailwind-merge | A background of dithered pixel clouds. |
| [PixelScroll](Backgrounds/pixel-scroll/) | `pixel-scroll` | Motion | clsx, motion, tailwind-merge | A scroll-driven pixel transition. |
| [PrismFlow](Backgrounds/prism-flow/) | `prism-flow` | Motion | clsx, motion, tailwind-merge | A dark background crossed by a soft band of light that bends and drifts like a ribbon caught in slow air. |
| [SpatialGallery](Backgrounds/spatial-gallery/) | `spatial-gallery` | Motion + GSAP | clsx, gsap, motion, tailwind-merge | A WebGL media tunnel that turns a list of images and videos into an endless space you travel through. |

### Feedback (2)

Toast stacks and banners that arrive, stack and leave without getting in the way.

| Component | Slug | Engine | Packages | What it does |
|---|---|---|---|---|
| [PrivacyBanner](Feedback/privacy-banner/) | `privacy-banner` | Motion | clsx, lucide-react, motion, tailwind-merge | A white cookie consent card. |
| [ToastStack](Feedback/toast-stack/) | `toast-stack` | Motion | clsx, motion, tailwind-merge | Notifications gathered in a neat stack in the middle of their container instead of a screen corner. |

## License

MIT License, Copyright (c) 2026 Md Eftakher. See [LICENSE-Motion-Brew.md](LICENSE-Motion-Brew.md). Animated icons are adapted from lucide-animated (MIT) with Lucide icon shapes (ISC); each file carries its notices at the top.
