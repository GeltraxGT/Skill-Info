# OpenSourceUI components

**208 copy-paste React/Next.js components** from [OpenSourceUI](https://opensourceui.in) (`github.com/bidyut10/opensourceui`, MIT, Bidyut Kundu), pulled 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481` and arranged by the upstream category folders. Each component folder holds the exact upstream `.tsx`, a README (description, source, dependencies, usage from the upstream showcase registry) and `metadata.json`.

## Setup

There is no npm package: copy a component file into your project and bring what it imports. Shared pieces live in `_shared/`: `lib/cn.ts` (needs `clsx` + `tailwind-merge`), brand/annotation `icons/`, the docks' `Icons.tsx`, and `lib/site.ts` / `lib/home/testimonials.ts` for the two components that read them. Components assume Tailwind CSS v4; many import `lucide-react`, and image-based ones use `next/image`. Keep `"use client"` where present.

Note: the upstream `calender` folder spelling is kept as-is (category "Calender"). `copy-email` is in the repo but not in the upstream showcase catalog; it is included and flagged in its README. Site infrastructure under `components/system/` is not vendored.

## Index

### Audio (3)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Music Player](Audio/music-player/) | `music-player` | lucide-react, next | Full dark player card with cover art, album info, progress scrubber with times, and transport controls. Not a bar — the whole now-playing screen. |
| [Music Playlist](Audio/music-playlist/) | `music-playlist` | lucide-react, next | Playlist card with cover, header stats, and a track list where each row toggles play independently. One component, full playlist UI. |
| [Now Playing Bar](Audio/now-playing-bar/) | `now-playing-bar` | lucide-react, next | Compact dark player bar with artwork, track info, transport controls, and a scrubber. The footer bar every music app eventually needs. |

### Background Gradient (26)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Arc Bands](Background Gradient/arc-bands-background/) | `arc-bands-background` | — | Retro poster arcs with sky, teal, amber, and rose blending in soft radial gradients from the base — festivals, launches, and playful brand moments. |
| [Aurora Background](Background Gradient/aurora-background/) | `aurora-background` | — | Soft aurora wash with lime, mint, cyan, and blue blobs over a warm paper base — wrap any page section or hero and pass children on top. |
| [Cherry Petal](Background Gradient/cherry-petal-background/) | `cherry-petal-background` | — | Soft spring canvas with drifting cherry petals and a blush radial glow — weddings, florists, and seasonal campaigns. |
| [Coral Glow](Background Gradient/coral-glow-background/) | `coral-glow-background` | — | Warm aurora wash in rose, peach, coral, and gold over a blush paper base — beauty, lifestyle, and invitation hero sections. |
| [Dark Arc Bands](Background Gradient/dark-arc-bands-background/) | `dark-arc-bands-background` | — | Blended sky, teal, amber, and rose arcs on a midnight base — cinematic dark posters and event keynotes. |
| [Dark Aurora](Background Gradient/dark-aurora-background/) | `dark-aurora-background` | — | Charcoal stage with soft teal, cyan, and emerald aurora blooms — premium dark hero sections and product launches. |
| [Dark Carbon Spotlight](Background Gradient/dark-carbon-spotlight-background/) | `dark-carbon-spotlight-background` | — | Carbon black stage with a soft overhead spotlight and vignette — product reveals, keynotes, and gallery dark modes. |
| [Dark Ember](Background Gradient/dark-ember-background/) | `dark-ember-background` | — | Warm noir base with amber, ember orange, and rose glow pools — luxury dining, nightlife, and editorial dark modes. |
| [Dark Ink Field](Background Gradient/dark-ink-field-background/) | `dark-ink-field-background` | — | Near-black canvas with soft graphite ink washes — galleries, studios, and minimal dark editorial layouts. |
| [Dark Midnight Mesh](Background Gradient/dark-midnight-mesh-background/) | `dark-midnight-mesh-background` | — | Midnight frost mesh with whisper-soft grid, teal and sky blooms, and a gentle vignette — dashboards, terminals, and refined dark UI. |
| [Dark Rose Noir](Background Gradient/dark-rose-noir-background/) | `dark-rose-noir-background` | — | Elegant noir with restrained rose and crimson bloom accents — fashion, beauty, and premium dark branding. |
| [Dark Teal Depth](Background Gradient/dark-teal-depth-background/) | `dark-teal-depth-background` | — | Deep oceanic black with layered teal and cyan depth blooms — fintech, dev tools, and refined SaaS dark themes. |
| [Frost Mesh](Background Gradient/frost-mesh-background/) | `frost-mesh-background` | — | Cool frost-white mesh with teal and emerald corner washes — SaaS dashboards, health apps, and minimal product launches. |
| [Halftone Pop](Background Gradient/halftone-pop-background/) | `halftone-pop-background` | — | Risograph-style halftone dots in rose, teal, and amber on cream — posters, zines, and bold creative brands. |
| [Honey Ember](Background Gradient/honey-ember-background/) | `honey-ember-background` | — | Cozy aurora glow in honey, amber, ember orange, and soft rose over warm ivory — food, bakery, and autumn campaigns. |
| [Ink Wash](Background Gradient/ink-wash-background/) | `ink-wash-background` | — | Minimal sumi-e ink clouds in soft stone gray on warm paper — galleries, studios, and calm editorial layouts. |
| [Linen Weave](Background Gradient/linen-weave-background/) | `linen-weave-background` | — | Warm editorial linen with crosshatch weave, soft paper grain, and a gentle vignette — portfolios, magazines, and craft-brand pages. |
| [Mint Lagoon](Background Gradient/mint-lagoon-background/) | `mint-lagoon-background` | — | Cool aurora wash in emerald, teal, cyan, and mint over a fresh white base — wellness, spa, and clean product launches. |
| [Paper Fold](Background Gradient/paper-fold-background/) | `paper-fold-background` | — | Tactile cardstock with a diagonal crease, soft highlight, and shadow — invitations, stationery, and craft portfolios. |
| [Rain Prism](Background Gradient/rain-prism-background/) | `rain-prism-background` | — | Moody rainfall with angled streaks and a soft prism band across the scene — music, film, and reflective editorial layouts. |
| [Sand Drift](Background Gradient/sand-drift-background/) | `sand-drift-background` | — | Layered desert dunes in stone and amber tones with fine grain — travel, hospitality, and calm wellness layouts. |
| [Soft Spotlight](Background Gradient/soft-spotlight-background/) | `soft-spotlight-background` | — | Gallery stage light from above with a gentle vignette — product reveals, keynote heroes, and museum-style layouts. |
| [Sunrise Horizon](Background Gradient/sunrise-horizon-background/) | `sunrise-horizon-background` | — | Warm dawn sky with peach horizon bands, a soft sun glow, and cool teal lift at the base — editorial hero sections and landing pages. |
| [Sunset Bloom](Background Gradient/sunset-bloom-background/) | `sunset-bloom-background` | — | Golden-hour aurora with orange, rose, amber, and sun yellow blooms — events, photography, and warm brand storytelling. |
| [Terrazzo Fragment](Background Gradient/terrazzo-fragment-background/) | `terrazzo-fragment-background` | — | Stone terrazzo base with scattered rose, teal, amber, and clay fragments — interior brands, cafés, and design studios. |
| [Tropical Tide](Background Gradient/tropical-tide-background/) | `tropical-tide-background` | — | Vibrant aurora wash in turquoise, lime, sky blue, and sea green — travel, resorts, and summer product drops. |

### Background Pattern (6)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Diagonal Box](Background Pattern/diagonal-box-pattern/) | `diagonal-box-pattern` | — | Classic 45° hairline hatch on white — the same quiet stage used across marketing mockups and component previews. |
| [Dot Grid](Background Pattern/dot-grid-pattern/) | `dot-grid-pattern` | — | Soft dotted grid on neutral paper — watch mockup stages, device demos, and minimal product sections. |
| [Fine Grain](Background Pattern/fine-grain-pattern/) | `fine-grain-pattern` | — | Micro dot grain for a film-paper feel — hero backgrounds that need texture without competing with content. |
| [Graph Paper](Background Pattern/graph-paper-pattern/) | `graph-paper-pattern` | — | Clean square grid for sketches, wireframes, and planning boards — subtle ink lines on white. |
| [Line Grid](Background Pattern/line-grid-pattern/) | `line-grid-pattern` | — | Horizontal ruled lines with a soft paper gradient — editorial layouts, docs, and notebook-style sections. |
| [Reverse Diagonal Box](Background Pattern/reverse-diagonal-box-pattern/) | `reverse-diagonal-box-pattern` | — | Mirrored 45° hairline hatch — same quiet stage as Diagonal Box, rotated right to left for visual variety. |

### Buttons (22)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Tactile 3D](Buttons/3d-button/) | `3d-button` | — | Universal 3D button with tactile keycap shadows — pass any children (label, icon + label). Variants: solid, soft, muted. Sizes: sm, md, lg, icon. Press sinks the key in. |
| [Tactile 3D Icon](Buttons/3d-icon-button/) | `3d-icon-button` | — | Square 3D icon button — pass any icon as children and a required label for accessibility. Same solid / soft / muted materials as ThreeDButton. |
| [Add to Cart](Buttons/add-to-cart-button/) | `add-to-cart-button` | lucide-react | Raised 3D add-to-cart key that sinks in while adding, with gentle label crossfades, then pops back up in a solid emerald added state before resetting. |
| [Bookmark Save](Buttons/bookmark-save-button/) | `bookmark-save-button` | lucide-react | Save for later — bookmark icon fills amber and label swaps to Saved. Square-ish control for articles and products. |
| [Cinder Latch](Buttons/cinder-latch-button/) | `cinder-latch-button` | — | Charcoal latch button with a warm ember under-glow, center groove, and face sheen — built for secure-action CTAs. |
| [Copy to Clipboard](Buttons/copy-button/) | `copy-button` | lucide-react | Copies text to the clipboard and cross-fades the copy icon into a check with a Copied label. Monospace value, resets on its own. |
| [Depth Outline](Buttons/depth-outline-button/) | `depth-outline-button` | — | Premium outline button with layered float depth, a soft top lip, and a press-in sink — secondary CTA that still feels tactile. Pass any children. |
| [Dimple Switch](Buttons/dimple-switch/) | `dimple-switch` | — | Tactile switch with a dimpled knob, metallic track, and amber on-state fill. Hidden checkbox drives the slide — controlled or uncontrolled. |
| [Download with States](Buttons/download-button/) | `download-button` | lucide-react | Raised 3D download key that sinks while downloading — arrow morphs to spinner to check — then pops back up as a solid emerald done state. |
| [Follow Toggle](Buttons/follow-button/) | `follow-button` | lucide-react | Social follow toggle — dark Follow pill becomes a quiet Following state with a user-check icon. Tap again to unfollow. |
| [Hold to Delete](Buttons/hold-to-delete-button/) | `hold-to-delete-button` | lucide-react | Press and hold as a fill sweeps across; release early to cancel, hold to the end to delete. Prevents accidental destructive taps. |
| [Recessed Inset](Buttons/inset-button/) | `inset-button` | — | Recessed inset button — looks pressed into the surface. Light or dark variant. Pass any children. |
| [Like Toggle](Buttons/like-button/) | `like-button` | lucide-react | Heart toggle that pops and scatters particles on the way up, with a live count. Pill fills rose when active — no glow, no gradient. |
| [Linen Tab](Buttons/linen-tab-button/) | `linen-tab-button` | — | Woven linen tab with dashed stitch borders and a soft fold sheen — warm, editorial, and understated. |
| [Prism Depth](Buttons/prism-depth-button/) | `prism-depth-button` | — | Dark depth button with a cyan edge flare, rim glow, and layered core veil — pass any label as children. |
| [Quantity Stepper](Buttons/quantity-stepper-button/) | `quantity-stepper-button` | lucide-react | Inline minus / count / plus control for carts and forms. Clamps between min and max, disables at the edges. |
| [Segmented Control](Buttons/segmented-toggle-button/) | `segmented-toggle-button` | — | iOS segmented control — sliding white pill between Day, Week, and Month. Pass your own options array for view modes or filters. |
| [Sheen Pill](Buttons/sheen-pill-button/) | `sheen-pill-button` | — | Frosted pill with layered shade veil, light band, and rim wire — hover brightens the sheen and clears the fill. Pass width, height, and highlight to tune the frame. |
| [Slate Chip Switch](Buttons/slate-chip-switch/) | `slate-chip-switch` | — | Smooth pill chip switch with a white thumb and sky on-state fill — a cleaner alternative to textured toggles. |
| [Slide to Confirm](Buttons/slide-to-confirm-button/) | `slide-to-confirm-button` | lucide-react | Drag the knob across the track to commit an action — snaps back if you release early, locks green when confirmed. Great for irreversible or high-intent actions. |
| [Floating Pill](Buttons/soft-pill-button/) | `soft-pill-button` | — | Floating rounded pill with a soft drop shadow — light or dark. Pass any children. Nudges down slightly on press. |
| [Neumorphic Soft UI](Buttons/soft-ui-button/) | `soft-ui-button` | — | Universal soft-UI / neumorphic button — even light and dark shadows. Pass any children. Press flips to an inset look. |

### Calender (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Booking Slot Calendar](Calender/booking-slot-calendar/) | `booking-slot-calendar` | lucide-react | Appointment booking flow — week strip on top, time slots below. Unavailable slots are crossed out, tap to book. |
| [Date Range Picker](Calender/date-range-picker/) | `date-range-picker` | lucide-react | Travel-style date range picker — first tap sets check-in, second sets check-out, days between fill in. |
| [Event Countdown Card](Calender/event-countdown-card/) | `event-countdown-card` | — | Live countdown to an event — days, hours, and minutes update every minute. Editorial typography, no ticker gimmicks. |
| [Month Picker Calendar](Calender/month-picker-calendar/) | `month-picker-calendar` | lucide-react | Full month picker with prev/next navigation — tap any day to select it, today gets a quiet ring. |
| [Week Strip Calendar](Calender/week-strip-calendar/) | `week-strip-calendar` | lucide-react | Horizontal week strip for booking and scheduling apps — arrow through weeks, tap a day to select. |

### Contact (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Copy Email](Contact/copy-email/) | `copy-email` | — | Copies the maintainer email on click — no mailto / mailbox popup. Hover shows “Click to copy”; after click shows “Copied”. (Present in the repo but not registered in the showcase catalog.) |

### Docks (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [App Dock](Docks/app-dock/) | `app-dock` | lucide-react | Bottom app launcher dock matching MacDock shell, spacing, and hover lift — with active state and optional labels. |
| [Editor Tool Dock](Docks/editor-tool-dock/) | `editor-tool-dock` | lucide-react | Vertical editor tool dock using MacDock tile size, padding, and ease-smooth hover scale. |
| [Home](Docks/mac-dock/) | `mac-dock` | next | Frosted macOS-style app dock with smooth hover lift, tooltips, and brand icons — Tailwind-only, no motion library. |
| [Presence Dock](Docks/presence-dock/) | `presence-dock` | — | Collaborator presence dock with MacDock-sized avatar tiles and expandable member list. |
| [Spotlight Bar](Docks/spotlight-bar/) | `spotlight-bar` | lucide-react | Spotlight-style command search in the frosted dock shell — keyboard nav and suggestions. |

### Dropdowns (7)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [File Menu](Dropdowns/file-menu/) | `file-menu` | lucide-react | Folder icon you can right-click or tap to open a centered action menu — edit, duplicate, pin, move, delete. Keyboard-friendly item hints included. |
| [Filter Sort](Dropdowns/filter-sort/) | `filter-sort` | lucide-react | Native select-style box — dropdown is flush below the trigger with matching width and a left-border active state. |
| [Kebab Actions](Dropdowns/kebab-actions/) | `kebab-actions` | lucide-react | List row that expands inline — actions open inside the same card so widths always align. |
| [Notification](Dropdowns/notification/) | `notification` | lucide-react | Square bell trigger with a gray inset tray — each notification is a small bordered card inside the panel. |
| [Share Menu](Dropdowns/share-menu/) | `share-menu` | lucide-react | Square icon trigger opens a horizontal brand rail — four social tiles in a row plus a full-width copy button. |
| [User Menu](Dropdowns/user-menu/) | `user-menu` | lucide-react, next | Account pill with avatar, name, and email that opens into profile, settings, messages, and sign out. The header dropdown every SaaS app needs, with keyboard shortcut labels. |
| [Workspace Switcher](Dropdowns/workspace-switcher/) | `workspace-switcher` | lucide-react | Rectangular org bar that expands inline — workspace list opens inside the same bordered box, not a floating panel. |

### Event (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Event Ticket](Event/event-ticket/) | `event-ticket` | lucide-react, next | Perforated event ticket with a cover-image date block and VIP pass details on the right. Concert, conference, or launch night — same component. |

### Files (2)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Ink Stamp Document](Files/ink-stamp-document/) | `ink-stamp-document` | lucide-react | Paper filing card with reference metadata and a rotated approval stamp — contracts, invoices, and admin dashboards. |
| [Stacked Folder Card](Files/stacked-folder-card/) | `stacked-folder-card` | next | Three stacked folder cards with thick white borders and smooth hover rotation — back and middle peeks bring any card to the front. |

### Folder (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Opensource Folder Tab Card](Folder/opensource-folder-tab-card/) | `opensource-folder-tab-card` | next | Folder tab card with black frame, top-half image, and dark panel showing library stats. Opensource App branding by default. |

### Forms (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Contact Form](Forms/contact-form/) | `contact-form` | lucide-react | Contact form with honeypot spam guard, character count, field validation, loading state, and success confirmation screen. |
| [Forgot Password Form](Forms/forgot-password-form/) | `forgot-password-form` | lucide-react, next | Password reset request form with email validation, loading state, success screen, and back-to-login navigation. |
| [Login Form](Forms/login-form/) | `login-form` | lucide-react, next | Production login form with email/password validation, remember me, show password, loading state, and forgot-password link. |
| [Newsletter Form](Forms/newsletter-form/) | `newsletter-form` | lucide-react | Email subscribe form with inline button, validation, privacy note, and inline success message — built for footers and landing pages. |
| [Signup Form](Forms/signup-form/) | `signup-form` | lucide-react, next | Registration form with name, email, password strength rules, confirm password match, and required terms acceptance. |

### Frames (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Circle Cut Frame](Frames/circle-cut-frame/) | `circle-cut-frame` | — | Ticket-style frame with circle-cut edges on all sides — defaults to white; pass width, height, frameColor, and any image, video, or content as children. |
| [Hard Shadow Polaroid Frame](Frames/hard-shadow-polaroid-frame/) | `hard-shadow-polaroid-frame` | — | Polaroid frame with a crisp inner border, thick caption chin, and hard offset shadow — pass caption and any image or video as children. |
| [Sticky Note Polaroid Frame](Frames/sticky-note-polaroid-frame/) | `sticky-note-polaroid-frame` | — | Polaroid-style frame with a paper-clipped sticky note overlay — pass noteHeader, noteBody, noteFooter, and any image or video as children. |
| [Transform Box Frame](Frames/transform-box-frame/) | `transform-box-frame` | — | Design-tool bounding box with separate line and handle colors — defaults to all black; pass lineColor and handleColor for dual-tone frames. |
| [Transform Plus Frame](Frames/transform-plus-frame/) | `transform-plus-frame` | — | Bounding box with plus corner handles — thicker handle strokes than border lines. Defaults to all black; pass lineColor and handleColor for dual-tone frames. |

### Gallery (10)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Film Strip](Gallery/film-strip/) | `film-strip` | next | Horizontal 35mm strip with sprocket holes and multiple frames. Roll label up top — great for photo galleries and vintage layouts. |
| [Gallery Grid](Gallery/gallery-grid/) | `gallery-grid` | lucide-react, next | Album preview with title, subtitle, and a three-cell photo grid — last cell shows a +N overflow count. Portfolio and gallery index pages. |
| [Gallery Wall](Gallery/gallery-wall/) | `gallery-wall` | next | Gallery wall mat with cream matting, artwork preview, and caption block — clean exhibition styling. |
| [Glass Overlay Image](Gallery/glass-overlay-image/) | `glass-overlay-image` | lucide-react, next | Full-bleed photo with frosted bottom panel — location, title, saved avatars, and Explore CTA. Like and share buttons float top-right. |
| [Museum Placard](Gallery/museum-placard/) | `museum-placard` | — | Gallery exhibition label that flips to reveal curator notes and acquisition details. Art portfolios and culture sites love this interaction. |
| [Photo Album](Gallery/photo-album/) | `photo-album` | next | Swipeable square photo carousel with place and date caption plus dot indicators. Swap in your own photos and tell a travel story. |
| [Photo Contact Sheet](Gallery/photo-contact-sheet/) | `photo-contact-sheet` | next | Film contact sheet with a 2×2 numbered frame grid and roll label header. Photographer portfolio vibes, straight from the darkroom. |
| [Polaroid Image](Gallery/polaroid-image/) | `polaroid-image` | next | Classic white polaroid with photo, caption, and date — slight tilt that straightens on hover. Nostalgic without feeling like a filter preset. |
| [Slow Living Polaroid](Gallery/slow-living-polaroid/) | `slow-living-polaroid` | next | Dark editorial layout with a taped, tilted polaroid and lowercase lifestyle copy. Slow living, coffee brands, quiet product launches. |
| [Stamp Postcard](Gallery/stamp-postcard/) | `stamp-postcard` | next | Vintage postcard with landscape photo, postage stamp overlay, handwritten message, and posted-from address. Travel and lifestyle brands love this one. |

### Inputs (14)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Checkbox Field Input](Inputs/checkbox-field-input/) | `checkbox-field-input` | lucide-react | Accessible checkbox with custom mark, inline label, hint, and error. Controlled or uncontrolled checked state. |
| [Combobox Field Input](Inputs/combobox-field-input/) | `combobox-field-input` | lucide-react | Searchable combobox with filtered listbox, keyboard navigation, click-outside close, and hidden field for form posts. |
| [Date Field Input](Inputs/date-field-input/) | `date-field-input` | lucide-react | Custom calendar popover with month navigation, today shortcut, min/max limits, and styled day grid — no native browser picker. |
| [File Upload Field Input](Inputs/file-upload-field-input/) | `file-upload-field-input` | lucide-react | Card-style file upload with drag-and-drop zone, browse button, format/size hints, typed file rows, and remove actions. |
| [Floating Label Field Input](Inputs/floating-label-field-input/) | `floating-label-field-input` | — | Outlined floating label that rests on the border notch when focused or filled — matches Material-style fields with autofill detection. |
| [Input Group Field](Inputs/input-group-field/) | `input-group-field` | — | Grouped input with prefix and suffix slots — URLs, currency, units. Wrapper border highlights on focus; inputs use border-only focus with ring-0. |
| [Password Field Input](Inputs/password-field-input/) | `password-field-input` | lucide-react | Password input with show/hide toggle, hint text, and error state. Keeps autocomplete defaults and accessible visibility control. |
| [Phone Field Input](Inputs/phone-field-input/) | `phone-field-input` | — | Phone field with dial-code prefix and live US-style formatting. Returns raw digits via onChange for validation and API calls. |
| [Radio Group Field Input](Inputs/radio-group-field-input/) | `radio-group-field-input` | — | Card-style radio group for checkout and settings flows. Vertical or horizontal layout, descriptions, and arrow-key navigation. |
| [Search Input](Inputs/search-input/) | `search-input` | lucide-react | Search field with leading icon and clear button. Controlled or uncontrolled value, hidden native cancel, and keyboard-friendly reset. |
| [Select Field Input](Inputs/select-field-input/) | `select-field-input` | lucide-react | Custom listbox select with styled dropdown, keyboard navigation, click-outside close, and hidden input for native form posts. |
| [Switch Field Input](Inputs/switch-field-input/) | `switch-field-input` | — | Toggle switch with role=switch, keyboard support, hidden input for forms, and label/hint/error layout. |
| [Text Field Input](Inputs/text-field-input/) | `text-field-input` | — | Standard labeled text field with hint and error states. Supports all native input types, required marker, disabled, and full a11y wiring. |
| [Textarea Field Input](Inputs/textarea-field-input/) | `textarea-field-input` | — | Multiline field with live character count, max length guard, resize support, and the same label/hint/error pattern as text fields. |

### Loaders (3)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Apple Hello Loader](Loaders/apple-hello-loader/) | `apple-hello-loader` | — | Apple-style greeting loader that cycles through hello, bonjour, hola, and more with a soft fade. Pass greetings, intervalMs, and fadeMs to tune the loop. |
| [Spin Loader](Loaders/spin-loader/) | `spin-loader` | lucide-react | Minimal spinning loader built on a lucide icon — defaults to Loader, but pass any icon prop. Sizes: sm, md, lg. |
| [Text Loader](Loaders/text-loader/) | `text-loader` | — | Animated text loader with a spinning color orb and staggered letter pulses. Pass text, variant, and textColor to match your UI. |

### Mockups (6)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Apple Watch](Mockups/apple-watch/) | `apple-watch` | — | Apple Watch frame with sport band and a rounded display slot for your UI. Pass variant for black, silver, titanium, starlight, blue, gold, or rose finishes. |
| [Apple Browser](Mockups/browser/) | `browser` | — | Desktop browser chrome with traffic lights and a URL bar framing your website screenshot. Pass theme for light, dark, or transparent chrome. |
| [Apple iPad](Mockups/ipad/) | `ipad` | — | iPad Air frame with metallic bezel, top-edge buttons, and a full-screen preview slot. Pass variant for space gray, space black, silver, starlight, blue, purple, pink, or yellow finishes. Use visibleRatio to crop from the top, and showCamera to toggle the front camera dot. |
| [Apple iPod](Mockups/ipod/) | `ipod` | lucide-react | Classic iPod frame with a screen slot and click wheel — silver, black, white, pink, blue, green, or red finishes. Drop any UI into the screen area. |
| [Apple Macbook](Mockups/laptop/) | `laptop` | — |  |
| [Apple iPhone](Mockups/phone/) | `phone` | — | iPhone 15 Pro frame with Dynamic Island and a full-screen preview slot. Pass variant for purple, orange, white, titanium, or cherry finishes. Use visibleRatio to crop from the top, and showDynamicIsland to toggle the island and camera. |

### Notifications (10)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Apple Notification](Notifications/apple-notification/) | `apple-notification` | lucide-react, next | Frosted iOS notification with app name, sender, message, and avatar — dismisses with animation and can be triggered again via button. |
| [Calendar Reminder Notification](Notifications/calendar-reminder-notification/) | `calendar-reminder-notification` | lucide-react | Calendar reminder on the iOS grid — red app tile, event name, and time until it starts. |
| [Chat Bubble Notification](Notifications/chat-bubble-notification/) | `chat-bubble-notification` | lucide-react, next | Messenger-style bubble — small avatar, sender name, rounded message bubble with a flat tail corner. |
| [Delivery Notification](Notifications/delivery-notification/) | `delivery-notification` | lucide-react | Shipping update — package icon, delivery status, ETA, and order number in a compact row. |
| [Deploy Notification](Notifications/deploy-notification/) | `deploy-notification` | lucide-react | Deploy alert on the iOS grid — Vercel triangle tile, short status line with project, branch, and duration. |
| [Email Notification](Notifications/email-notification/) | `email-notification` | lucide-react, next | Mail alert on the iOS grid — sender avatar, app name header, natural from: subject — preview body line. |
| [Incoming Call Notification](Notifications/incoming-call-notification/) | `incoming-call-notification` | lucide-react, next | Incoming call card — large avatar, caller name, FaceTime label, Accept and Decline buttons. |
| [Payment Notification](Notifications/payment-notification/) | `payment-notification` | lucide-react | Payment received on the iOS grid — emerald tile, amount, and sender name. |
| [System Alert](Notifications/system-alert/) | `system-alert` | lucide-react | Settings-style iOS alert — amber app tile, title: description in one natural line. For storage, limits, and warnings. |
| [Toast Notification](Notifications/toast-notification/) | `toast-notification` | lucide-react | Light snackbar with check icon — message, undo action, slides up on dismiss. For save confirmations and quick feedback. |

### OTP (2)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Otp Boxed Input](OTP/otp-boxed-input/) | `otp-boxed-input` | lucide-react | Full email verification card with icon header, destination text, animated square cells, progress dots, shake-on-error, and resend countdown. |
| [Otp Underline Input](OTP/otp-underline-input/) | `otp-underline-input` | — | Editorial underline OTP with serif heading and animated focus rules. Same edge-case handling as boxed — typing, delete, paste, and one-time-code autocomplete. |

### Others (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Progress Ring](Others/progress-ring/) | `progress-ring` | — | Animated SVG ring with percentage label and clickable stage rows below. Defaults to Design/Development/Testing — pass your own milestones. |
| [Stacked Cards Effect](Others/stacked-cards-effect/) | `stacked-cards-effect` | next | Three skewed cards fanned behind a front hero card — hover brings subtle motion. Collection and portfolio layouts with depth, no Three.js required. |
| [Terminal Log](Others/terminal-log/) | `terminal-log` | lucide-react | macOS terminal window with traffic-light dots, colored log lines, blinking cursor, and status footer. Dev tool aesthetic for changelogs or demos. |
| [Thermal Receipt](Others/thermal-receipt/) | `thermal-receipt` | lucide-react | Monospace receipt with line items, tax, total, perforated edges, and a QR footer. Reads like paper from a real register. |
| [Weather Snapshot](Others/weather-snapshot/) | `weather-snapshot` | lucide-react | Compact weather card with temperature, highs/lows, humidity, and wind — clear or rain variants. |

### Pricing (2)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Retail Price Tag](Pricing/retail-price-tag/) | `retail-price-tag` | — | Hanging store tag with discount badge, sale price, SKU, and barcode stripes. E-commerce editorial and product drops. |
| [Toggle Pricing Cards](Pricing/toggle-pricing-cards/) | `toggle-pricing-cards` | lucide-react | Monthly and yearly billing toggle that updates three plan cards side by side — price and feature checklist included. SaaS pricing page, one paste away. |

### Profile (4)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Contact Profile](Profile/contact-profile/) | `contact-profile` | next | Museum placard contact directory — mono labels, serif name, and typographic rows without icon clutter. |
| [Editorial Staff Profile](Profile/editorial-staff-profile/) | `editorial-staff-profile` | — | Numbered editorial roster row with serif name, uppercase role, and a square photo. Built for about pages and team indexes. |
| [Team Member Profile Grid](Profile/team-member-profile-grid/) | `team-member-profile-grid` | next | Responsive team grid with vertical portrait cards — section header plus name, role, bio, and profile link per member. |
| [User Profile](Profile/user-profile/) | `user-profile` | lucide-react, next | Author byline on warm editorial paper — square portrait, serif name, and text links. Built for personal sites and portfolio sidebars. |

### Resources (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Resource Links Panel](Resources/resource-links-panel/) | `resource-links-panel` | next | Resource link list with logo, name, description, and domain per row — same layout as the homepage Resources section. Copy and pass title + items. |

### Socials (10)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Discord Chat](Socials/discord-chat/) | `discord-chat` | lucide-react, next | Dark Discord channel with server header, threaded messages, avatars, timestamps, and a send input. Community product mockups in one card. |
| [Facebook Post](Socials/facebook-post/) | `facebook-post` | lucide-react, next | Facebook feed post with reactions, comments, share counts, optional image, and the full action bar. Familiar layout, your content. |
| [Github Contribution](Socials/github-contribution/) | `github-contribution` | lucide-react | GitHub-style contribution heatmap with year selector, total count, and Less/More legend. Pulls real data when you pass a username. |
| [Github Repo](Socials/github-repo/) | `github-repo` | lucide-react | GitHub repo card with owner, description, language dot, star/fork counts, and a toggleable Star button. Open source landing pages, simplified. |
| [Instagram Post](Socials/instagram-post/) | `instagram-post` | lucide-react, next | Full Instagram post layout — header, square image, action icons, like count, caption, and timestamp. Looks native, props for your content. |
| [Linked In Post](Socials/linked-in-post/) | `linked-in-post` | lucide-react, next | LinkedIn feed post with headline, body text, link preview card, reaction counts, and like/comment/repost/send actions. |
| [Linked In Profile](Socials/linked-in-profile/) | `linked-in-profile` | next | LinkedIn profile card with cover photo, avatar, headline, stats, bio, and Connect/Message buttons. Professional social, component-sized. |
| [Threads Post](Socials/threads-post/) | `threads-post` | lucide-react, next | Threads-style post with avatar thread line, text, optional image, and engagement counts. Like toggles on tap. |
| [Twitter Post](Socials/twitter-post/) | `twitter-post` | lucide-react, next | Tweet card with avatar, handle, timestamp, hashtags, and full engagement row. For social embeds, mockups, or feed previews. |
| [Twitter Profile](Socials/twitter-profile/) | `twitter-profile` | lucide-react, next | Twitter/X profile with cover, avatar, bio, location, website link, and follower counts. Follow button included. |

### Table (6)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Customers Table](Table/customers-table/) | `customers-table` | next | SaaS customer list with plan, last active, and MRR. Common billing dashboard table. |
| [Orders Table](Table/orders-table/) | `orders-table` | lucide-react | E-commerce orders table — sort by date, total, or status. The standard admin dashboard orders view. |
| [Recent Transactions Table](Table/recent-transactions-table/) | `recent-transactions-table` | lucide-react | Stripe-style transaction list with positive and negative amounts and simple pagination. |
| [Tasks Table](Table/tasks-table/) | `tasks-table` | lucide-react, next | Project tasks with checkboxes, assignee avatars, and due dates. Tap to mark complete. |
| [Team Members Table](Table/team-members-table/) | `team-members-table` | lucide-react, next | Team members with profile photos, email, role, and status. Uses /profile-picture.png and /woman.png avatars. |
| [Users Select Table](Table/users-select-table/) | `users-select-table` | lucide-react, next | Bulk-select users table with header checkbox and live selection count. Clean white admin pattern for permissions or exports. |

### Text (10)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Cafe Menu Board](Text/cafe-menu-board/) | `cafe-menu-board` | lucide-react | Dark chalkboard-style menu with cafe header, item notes, and amber price accents — hospitality and local brand sites. |
| [Cinema Ticket](Text/cinema-ticket/) | `cinema-ticket` | lucide-react | Split cinema ticket with film title, venue, screen, seats, show time, and a perforated stub. Dark ticket stock that feels printed, not flat. |
| [Daily Motivation](Text/daily-motivation/) | `daily-motivation` | lucide-react, next | Editorial poster with multi-line headline, flower icon, tilted polaroid, and a GOOD DAY sticker. Morning routine apps and wellness newsletters. |
| [Denim Product Editorial](Text/denim-product-editorial/) | `denim-product-editorial` | next | Fashion editorial with two square photos, rotated callout labels, and uppercase product description. Lookbook energy for apparel and accessories. |
| [Drop Cap Editorial](Text/drop-cap-editorial/) | `drop-cap-editorial` | lucide-react | Editorial quote block with a large drop-cap letter, body text, and author attribution. Magazine typography without opening InDesign. |
| [Editorial Quote](Text/editorial-quote/) | `editorial-quote` | lucide-react | Pull quote with issue metadata and a highlighted word inside the line — author and role at the bottom. Built for case studies and long reads. |
| [Journal Writing](Text/journal-writing/) | `journal-writing` | lucide-react | Journal card with title, date header, editable textarea, live word count, and saving status. The writing flow, not just a static textarea mockup. |
| [Keyboard Shortcuts](Text/keyboard-shortcuts/) | `keyboard-shortcuts` | lucide-react | Shortcut reference card with rendered key caps and a ⌘K header hint. Docs pages and onboarding modals use this constantly. |
| [Magazine Cover](Text/magazine-cover/) | `magazine-cover` | lucide-react, next | Tall magazine cover with issue badge, category, title, author, and read time. Hover zoom on the cover image — editorial hero material. |
| [Notepad](Text/notepad/) | `notepad` | lucide-react | Sticky notepad with an italic quote, author line, and checkbox task list. Bookmark ribbon on top — good for editorial or productivity layouts. |

### Travel (2)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Flight Boarding](Travel/flight-boarding/) | `flight-boarding` | lucide-react | Airline boarding pass with tear line, route codes, seat, gate, boarding time, and passenger name. Travel mockups that feel airport-real. |
| [Travel Postcard](Travel/travel-postcard/) | `travel-postcard` | lucide-react, next | Vintage sepia postcard with map badge, greeting title, location, and author signature. Wanderlust landing pages and newsletter headers. |

### Underlines (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Annotated Text](Underlines/annotated-text/) | `annotated-text` | — | Hand-drawn text annotations — wavy underlines, highlights, arrows, brackets, and more. Pass variant and optional color to style any inline label or callout. |

### Users (3)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Credit Card Glass](Users/credit-card-glass/) | `credit-card-glass` | — | Glassmorphism payment card with chip, masked number, holder name, and expiry. Glow on hover — fintech landing pages eat this up. |
| [Team Member](Users/team-member/) | `team-member` | lucide-react, next | Full-bleed portrait card — hover reveals GitHub and mail buttons, role, name, and bio. About pages without the generic card grid. |
| [Testimonial](Users/testimonial/) | `testimonial` | lucide-react, next | Auto-advancing testimonial carousel with stars, quote, avatar, and dot navigation. Social proof that moves on its own. |

### Wallet (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Wallet Pass](Wallet/wallet-pass/) | `wallet-pass` | next | Flippable membership pass — gradient front with tier and expiry, QR grid on the back. Tap or hover to flip between sides. |

### Widgets (29)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Analog Clock — Minimal](Widgets/analog-clock-minimal/) | `analog-clock-minimal` | — | Ticks and hands on a quiet face, nothing else. When you want the time to sit in the background without shouting over your UI. |
| [Analog Clock — Numeric](Widgets/analog-clock-numeric/) | `analog-clock-numeric` | — | Arabic numerals and a live second hand on a clean analog dial. Readable from across the room, still far from a default system clock. |
| [Analog Clock — Roman](Widgets/analog-clock-roman/) | `analog-clock-roman` | — | A live analog clock dressed in roman numerals — classic dial, real moving hands. Swap the variant prop to match the mood of your layout. |
| [Audio Recorder](Widgets/audio-recorder/) | `audio-recorder` | lucide-react | Dark recording card with title, date, animated red waveform, and elapsed time. Play and pause feel like a native voice memo app. |
| [Battery Face](Widgets/battery-face/) | `battery-face` | lucide-react | Battery level as a character — arc ring, percentage, hours left, and a face that actually looks sad when you're running low. |
| [Blob Profile](Widgets/blob-profile/) | `blob-profile` | lucide-react, next | Profile card with an organic blob-shaped photo frame, name, verified check, and handle. Stands out from every circular-avatar layout on the web. |
| [Bluetooth Face](Widgets/bluetooth-face/) | `bluetooth-face` | lucide-react | A teal mascot face that reacts when Bluetooth connects or drops. Toggle on/off with an expression change — playful, but still reads as a real status widget. |
| [Compass](Widgets/compass/) | `compass` | — | A compass dial with labeled directions and a needle that follows device tilt. Pass a heading prop or let the browser handle orientation. |
| [Daily Activity Calendar](Widgets/daily-activity-calendar/) | `daily-activity-calendar` | lucide-react | Month grid for the current month — today is highlighted in orange, with a short emerald streak on prior days. Pass activeDays or highlightDay to override. |
| [Dnd Face](Widgets/dnd-face/) | `dnd-face` | lucide-react | Focus mode as a purple moon mascot — tap to toggle DND and watch the expression shift. Makes a utilitarian setting feel a little human. |
| [Electric Scooter](Widgets/electric-scooter/) | `electric-scooter` | lucide-react, next | Ride summary with scooter photo, distance, average speed, and duration. Leaf icon included — built for micro-mobility or fitness stats. |
| [Flight Arrival](Widgets/flight-arrival/) | `flight-arrival` | lucide-react | Countdown to landing with departure and arrival airports and a plane moving along a progress bar. Built for travel dashboards and trip widgets. |
| [Focus Breath](Widgets/focus-breath/) | `focus-breath` | — | A breathing guide that pulses between inhale and exhale every four seconds. One tap to start — useful in wellness or focus flows. |
| [Heart Rate](Widgets/heart-rate/) | `heart-rate` | lucide-react | Heart rate in the DND face layout — mascot at the bottom, BPM above the dial, soft pulse on the ring. |
| [Hydration](Widgets/hydration/) | `hydration` | — | Tall bottle card — count at the top, water level rises inside a simple bottle outline. Tap to log a glass. |
| [Ios Calender](Widgets/ios-calender/) | `ios-calender` | — | Today's date in the classic iOS calendar tile — red weekday, big day number, month underneath. Updates live, no refresh needed. |
| [Ios Digital Clock](Widgets/ios-digital-clock/) | `ios-digital-clock` | — | Live HH:MM in an iOS squircle with subtle tick marks around the edge. The kind of clock tile you'd find on a lock screen. |
| [Ios Earbuds](Widgets/ios-earbuds/) | `ios-earbuds` | — | AirPods-style widget showing device name and connection status. Small, familiar, and perfect beside other iOS-style controls. |
| [Ios Map Location](Widgets/ios-map-location/) | `ios-map-location` | — | Map pin widget with your city name — simple location card in the iOS family. Good for travel apps, weather screens, or profile headers. |
| [Minimal Agenda](Widgets/minimal-agenda/) | `minimal-agenda` | lucide-react | Today's tasks with times — tap a row to mark it done with a strikethrough and checkmark. Clean enough for a daily planner sidebar. |
| [Pomodoro](Widgets/pomodoro/) | `pomodoro` | lucide-react | Dark pomodoro timer — thin ring, split monospace time, tap to start or pause. Polished to match the DND card size and proportions. |
| [Recorder Face](Widgets/recorder-face/) | `recorder-face` | lucide-react | A quirky record button with a mascot face, circular dial, and live timer. Tap to start and pause — feels like a tiny dedicated recorder app. |
| [Ride Pickup](Widgets/ride-pickup/) | `ride-pickup` | lucide-react, next | Uber-style pickup card with brand, ETA, car illustration, and vehicle ID. The waiting-screen moment, ready to paste into a mobility app. |
| [Sleep Score](Widgets/sleep-score/) | `sleep-score` | lucide-react | Sleep score in the DND face layout — sleeping mascot at the bottom, score and quality above, duration tucked below. |
| [Step Count](Widgets/step-count/) | `step-count` | — | Editorial step stat — light wide card, large number, goal in a quiet footer row. No progress bars or icons. |
| [Stopwatch](Widgets/stopwatch/) | `stopwatch` | lucide-react | Millisecond-precision stopwatch with reset, play-pause, and stop in a compact white widget. Running state shown with a small indicator dot. |
| [Torch Face](Widgets/torch-face/) | `torch-face` | lucide-react | Yellow flashlight toggle with a face that lights up when the torch is on. Small detail, but the kind people notice on a control sheet. |
| [Voice Assistant](Widgets/voice-assistant/) | `voice-assistant` | lucide-react | Animated equalizer bars and a mic button that flip between idle and listening. Builds the voice-AI moment without building the whole assistant. |
| [Wifi Toggle](Widgets/wifi-toggle/) | `wifi-toggle` | lucide-react | The toggle you'd expect on an iPhone — network name, on/off switch, that familiar iOS weight. Drop it into any control panel or settings screen. |
