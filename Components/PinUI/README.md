# Pin UI components & blocks

35 components + 11 Blocx blocks from [Pin UI](https://pinui.xyz), pulled as data from its public shadcn registry. Heavily animated, self-contained React components — most use Motion (`motion`), each ships its own CSS, no shadcn/ui primitives required.

## Setup

- React / Next.js project with Tailwind CSS available for page layout; components carry their own stylesheets.
- Install any item with the shadcn CLI, e.g. `npx shadcn@latest add https://www.pinui.xyz/r/cloth-select.json` (blocks: `https://www.pinui.xyz/r/blocx/<slug>.json`).
- Or copy the source file(s) from an item's folder here directly and add its listed dependencies yourself.

## Layout

Components live under their upstream sidebar category (`<Category>/<slug>/`); Blocx blocks under `Blocks/<Category>/<slug>/` using the section headings from pinui.xyz/blocx. Each folder holds the exact registry source file(s), a README (description, dependencies, install command, composed example) and `metadata.json`.

## License

MIT per Pin UI's Terms of Service — see [LICENSE-PinUI.md](LICENSE-PinUI.md) (the Pin UI name/mark and demo photographs/recordings are not covered). Source: https://pinui.xyz · Registry: https://www.pinui.xyz/r/registry.json · Blocks registry: https://www.pinui.xyz/r/blocx/<slug>.json · GitHub: https://github.com/shadcn-labs/Pin-UI

## Components (35)

### Inputs & controls (14)

| Item | Description | npm deps |
|---|---|---|
| [Chips](Inputs & controls/chips/) | A selection list of 3D chips that press into the surface. | motion |
| [Cloth Select](Inputs & controls/cloth-select/) | A select whose menu falls out of the trigger like a sheet of cloth, and stretches when you pull it. | motion |
| [Copy Paste Pad](Inputs & controls/copy-paste-pad/) | A 3-D aluminium macro pad whose ⌘C and ⌘V copy and paste the theme. | three@^0.186.1 |
| [Cover Drop](Inputs & controls/cover-drop/) | A cover field you fill by dropping a photo in, and the photo rebuilds itself grain by grain. | — |
| [Desk Computer](Inputs & controls/desk-computer/) | A late-90s desk computer in true isometric that you can actually use. | motion |
| [Dynamic Drop Zone](Inputs & controls/dynamic-drop-zone/) | A file drop zone that turns into a magnetic black hole. | motion |
| [Egg OTP](Inputs & controls/otp-input/) | A one-time-code field made of eggs that crack on a wrong code. | motion |
| [Joystick](Inputs & controls/joystick/) | A pixel-art arcade stick you can grab, push to the gate and let snap back. | motion |
| [Lamp Switch](Inputs & controls/lamp-switch/) | A hanging ceramic lamp that swings on a cord and toggles with a liquid switch. | motion |
| [Progress Image](Inputs & controls/progress-image/) | A rollout card whose photograph is the progress bar. | motion |
| [Prompt Composer](Inputs & controls/prompt-composer/) | An assistant's field with its quick actions fanned out behind it. | motion |
| [Search Card](Inputs & controls/search-card/) | A centred search bar that rises and morphs open into a card of recent searches. | motion |
| [Sling Slider](Inputs & controls/sling-slider/) | A slider you can drag, or sling: pull the ball back and let it fly to the value. | — |
| [Theme Switch](Inputs & controls/theme-switch/) | A theme toggle that rains, drips or sets off fireworks to change the theme. | — |

### Cards & widgets (14)

| Item | Description | npm deps |
|---|---|---|
| [Add To Cart](Cards & widgets/cart-card/) | A product card that is only a photo until you open it. | motion |
| [Balance Card](Cards & widgets/balance-card/) | A counting balance, a liquid currency selector and a drawer that settles. | motion |
| [Boarding Pass](Cards & widgets/boarding-pass/) | A boarding pass you tear to board: the ticket turns into particles that fold into a plane and take off. | motion, three |
| [Calendar](Cards & widgets/calendar-card/) | A month card where the selected day glides from date to date. | motion |
| [File Box](Cards & widgets/file-box/) | A cardboard file box whose folders lift out by their tabs. | motion |
| [Magnify](Cards & widgets/magnify/) | A type specimen you inspect with a real magnifying glass. | motion |
| [Presence Cards](Cards & widgets/presence-cards/) | Two cards on a shared canvas, worked on live by four people at once. | motion |
| [Reader Card](Cards & widgets/reader-card/) | A story card that scrolls in place and morphs into a liquid-glass reader. | motion |
| [Swap Card](Cards & widgets/swap-card/) | A token swap card where every number rolls and the button is liquid. | motion |
| [Task Card](Cards & widgets/task-card/) | A task with subtasks on a connector tree, progress, priority and status. | motion |
| [Taxi](Cards & widgets/taxi/) | Hail a cab in one tap, and ride the whole trip on one card. | motion |
| [Thermal Dial](Cards & widgets/thermal-dial/) | A thermal dial that undulates with heat and rolls through the seasons. | motion |
| [Unfold](Cards & widgets/unfold/) | A paper pop-up book of Minecraft worlds that folds open, room by room. | three, @react-three/fiber, @react-three/drei |
| [Weather](Cards & widgets/weather/) | A weather square that opens out into a five-day forecast. | motion |

### Audio & media (2)

| Item | Description | npm deps |
|---|---|---|
| [Liquid Voice](Audio & media/liquid-voice/) | A voice-input pill of real liquid glass that stretches into a recorder. | motion |
| [Recorder](Audio & media/recorder/) | A voice recorder with a waveform that scrolls under the playhead. | motion |

### Lists & pickers (5)

| Item | Description | npm deps |
|---|---|---|
| [Add Member](Lists & pickers/add-member/) | Pick people for a project, and watch their faces fly into the stack. | motion |
| [Chat Room](Lists & pickers/chat-room/) | A stack of faces that morphs into a voice chat card, and back. | motion |
| [Count down](Lists & pickers/session-list/) | A session broken into blocks, counting down in real time. | motion |
| [Liquid Tabs](Lists & pickers/liquid-tabs/) | A notifications card whose active tab is liquid, flowing from tab to tab. | motion |
| [Selection List](Lists & pickers/selection-list/) | A single-choice list whose halves snap together like magnets. | motion |

## Blocx blocks (11)

### Auth (2)

| Item | Description | npm deps |
|---|---|---|
| [Halo Sign In](Blocks/Auth/halo-sign-in/) | Auth block. A soft card in a tray, its mark in turning dots. | motion |
| [Pixelkit Sign In](Blocks/Auth/pixelkit-sign-in/) | Auth block. A lime tile, three providers and a magic link. | motion |

### Contact Sections (1)

| Item | Description | npm deps |
|---|---|---|
| [Contact Form](Blocks/Contact Sections/contact-form/) | Contact block. Black tiles, a reaching hand and a real form. | motion |

### Footer Sections (2)

| Item | Description | npm deps |
|---|---|---|
| [CareMetric Footer](Blocks/Footer Sections/caremetric-footer/) | Footer block. Green link columns over a giant, bleeding mark. | geist, motion |
| [Synais Footer](Blocks/Footer Sections/synais-footer/) | Footer block. Dark link columns over a giant cream wordmark. | motion |

### Hero Sections (4)

| Item | Description | npm deps |
|---|---|---|
| [Luna Hero](Blocks/Hero Sections/luna-hero/) | Hero Section block. Pixel storefront hero with a floating mega menu. | @base-ui/react, @phosphor-icons/react, motion |
| [Orbit Hero](Blocks/Hero Sections/orbit-hero/) | Hero Section block. Space hero with a live, turning WebGL Earth. | geist, motion |
| [Storybook Hero](Blocks/Hero Sections/storybook-hero/) | Hero Section block. A parchment hero with a glowing cottage in an arch. | — |
| [iPartyLabs Hero](Blocks/Hero Sections/partylabs-hero/) | Hero Section block. A headline floating in a field of party photos. | geist, motion |

### Pricing Sections (2)

| Item | Description | npm deps |
|---|---|---|
| [Odometer Pricing](Blocks/Pricing Sections/odometer-pricing/) | Pricing block. Prices roll like an odometer on billing. | motion |
| [Smart Pricing](Blocks/Pricing Sections/smart-pricing/) | Pricing block. Lime plans with a yearly switch and rolling prices. | motion |
