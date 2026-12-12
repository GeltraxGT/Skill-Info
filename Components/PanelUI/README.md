# PanelUI components

**93 web + 143 native components and 4 native blocks** from [PanelUI](https://panelui.dev) (`github.com/panel-ui/PanelUI`, MIT, Khalid Abdi), pulled 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`: `panelui-web@0.21.0` under `Web/` and `panelui-native@1.7.1` under `Native/`, arranged by the upstream index categories. Each component folder holds the exact upstream source, the upstream `reference.md` (props, variants, usage), a README and `metadata.json`. Shared support code is in `Web/_shared/` (the `cn` helper) and `Native/_shared/` (primitives, utils, hooks, icons, theme, providers).

## Setup

Web (React + Tailwind CSS v4), documented as text — not run by the pull script:

```bash
npx shadcn@latest add @panelui/button   # per component
```

Native (Expo / React Native + Uniwind + Tailwind CSS v4):

```bash
npm install panelui-native
# or scaffold a fresh app: npx create-panelui-app
```

Or copy component folders from here and resolve the internal imports against the sibling component folders and `_shared/`.

## Index

### Native/AI components (12)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [AIInput](Native/AI components/ai-input/) | `ai-input` | react-native, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | A prompt composer: a field that grows to five lines, a row of controls, and the sheet they open. |
| [CodeBlock](Native/AI components/code-block/) | `code-block` | react-native, tailwind-variants, uniwind | A fenced snippet, syntax-coloured and scrolled sideways. |
| [ImageGeneration](Native/AI components/image-generation/) | `image-generation` | react-native, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | The place an image will be, while it is being made. |
| [Panelside](Native/AI components/panelside/) | `panelside` | @hugeicons/core-free-icons, @hugeicons/react-native, expo-linear-gradient, react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | Navigation panel that moves the app aside instead of covering it. |
| [Plan](Native/AI components/plan/) | `plan` | react-native, react-native-reanimated, tailwind-variants, uniwind | What an agent intends to do, before it does it. |
| [Reasoning](Native/AI components/reasoning/) | `reasoning` | react-native, react-native-reanimated, tailwind-variants | The model's working, shown while it happens and folded away after. |
| [Response](Native/AI components/response/) | `response` | react-native | A model's answer, rendered as markdown while it is still arriving. |
| [Shimmer](Native/AI components/shimmer/) | `shimmer` | @react-native-masked-view/masked-view, expo-linear-gradient, react-native, react-native-reanimated, uniwind | Animated highlight sweeping across content. |
| [Soundwave](Native/AI components/soundwave/) | `soundwave` | expo-linear-gradient, react-native, react-native-reanimated, react-native-svg, uniwind | What a voice looks like while an app listens. |
| [Sources](Native/AI components/sources/) | `sources` | react-native, react-native-reanimated, tailwind-variants | Where an answer came from, folded under a count. |
| [Task](Native/AI components/task/) | `task` | react-native, react-native-reanimated, tailwind-variants, uniwind | One step an agent took, and what it did while it was there. |
| [ThinkingOrb](Native/AI components/thinking-orb/) | `thinking-orb` | react-native, react-native-reanimated, react-native-svg, uniwind | Dotted orb saying which kind of busy an agent is. |

### Native/Actions (12)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Button](Native/Actions/button/) | `button` | react-native, tailwind-variants, uniwind | Pressable action with variants, sizes, loading state and icon slots. |
| [ButtonGroup](Native/Actions/button-group/) | `button-group` | react-native, tailwind-variants | Several buttons drawn as one control — a segmented run, a split action, a toolbar. |
| [Chip](Native/Actions/chip/) | `chip` | react-native, tailwind-variants, uniwind | Interactive pill — a filter, a tag, or a removable token. |
| [ContextMenu](Native/Actions/context-menu/) | `context-menu` | react-native, react-native-gesture-handler, react-native-reanimated, uniwind | Actions for a piece of content, opened by holding it. |
| [Fab](Native/Actions/fab/) | `fab` | react-native, react-native-reanimated, tailwind-variants, uniwind | The floating action button — one action pinned over the content, with an optional dial of others behind it. |
| [Menu](Native/Actions/menu/) | `menu` | react-native, react-native-reanimated, tailwind-variants, uniwind | The list of things you can do to something. |
| [ProgressButton](Native/Actions/progress-button/) | `progress-button` | react-native, react-native-reanimated, tailwind-variants, uniwind | Press and hold to confirm, with the wait drawn on the button. |
| [SelectionMode](Native/Actions/selection-mode/) | `selection-mode` | react-native, react-native-reanimated, tailwind-variants, uniwind | Pick several things at once, on a screen or in a sheet. |
| [SlideButton](Native/Actions/slide-button/) | `slide-button` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants, uniwind | Drag across to confirm, with the distance drawn on the button. |
| [StackCard](Native/Actions/stack-card/) | `stack-card` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants, uniwind | A pile of cards, taken one at a time by throwing the top one off. |
| [Swipe](Native/Actions/swipe/) | `swipe` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants, uniwind | A row that slides aside to reveal the things you can do to it. |
| [ToggleButton](Native/Actions/toggle-button/) | `toggle-button` | react-native, tailwind-variants, uniwind | A button that stays down, on its own or in a group. |

### Native/Blocks (4)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Activity](Native/Blocks/activity/) | `activity` | @hugeicons/core-free-icons, @hugeicons/react-native, react-native, react-native-safe-area-context, uniwind | PanelUI native block: a composed Activity screen built from panelui-native components. |
| [Boarding Pass](Native/Blocks/boarding-pass/) | `boarding-pass` | @hugeicons/core-free-icons, @hugeicons/react-native, react-native, react-native-safe-area-context, react-native-svg, uniwind | PanelUI native block: a composed Boarding Pass screen built from panelui-native components. |
| [Smart Home](Native/Blocks/smart-home/) | `smart-home` | @hugeicons/core-free-icons, @hugeicons/react-native, react-native, react-native-safe-area-context, uniwind | PanelUI native block: a composed Smart Home screen built from panelui-native components. |
| [Wallet](Native/Blocks/wallet/) | `wallet` | @hugeicons/core-free-icons, @hugeicons/react-native, react-native, react-native-reanimated, react-native-safe-area-context, uniwind | PanelUI native block: a composed Wallet screen built from panelui-native components. |

### Native/Charts (21)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [AreaChart](Native/Charts/area-chart/) | `area-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Filled bands over time, stacked or overlaid. |
| [BarChart](Native/Charts/bar-chart/) | `bar-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Categories compared by length, grouped or stacked. |
| [BubbleChart](Native/Charts/bubble-chart/) | `bubble-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Named circles on two axes, with a third quantity on their area. |
| [BumpChart](Native/Charts/bump-chart/) | `bump-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | How a set of things ranked against each other over time. |
| [CandlestickChart](Native/Charts/candlestick-chart/) | `candlestick-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Open, high, low and close for a period, drawn as one mark. |
| [FunnelChart](Native/Charts/funnel-chart/) | `funnel-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | Where a population drained away, one step at a time. |
| [HeatmapChart](Native/Charts/heatmap-chart/) | `heatmap-chart` | I am reading it, react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Contribution grid with a themed colour ramp and a readout. |
| [HexChart](Native/Charts/hex-chart/) | `hex-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | A whole broken into parts, counted out in cells. |
| [LineChart](Native/Charts/line-chart/) | `line-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Animated time series, drawn on the UI thread. |
| [LiveLineChart](Native/Charts/live-line-chart/) | `live-line-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | A reading that keeps arriving, against a window that keeps moving. |
| [MirrorAreaChart](Native/Charts/mirror-area-chart/) | `mirror-area-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Two readings of one timeline, one above a baseline and one below it. |
| [PieChart](Native/Charts/pie-chart/) | `pie-chart` | nearly none, react-native, react-native-reanimated, react-native-svg, uniwind | One whole, divided between its parts. |
| [Plot](Native/Charts/plot/) | `plot` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | A chart you assemble out of its marks. |
| [PolarAreaChart](Native/Charts/polar-area-chart/) | `polar-area-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | Several readings on one scale, compared as wedges. |
| [PyramidChart](Native/Charts/pyramid-chart/) | `pyramid-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Two series mirrored about a centre, on one shared scale. |
| [RadarChart](Native/Charts/radar-chart/) | `radar-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | Several measures of one thing, drawn as one shape. |
| [RingChart](Native/Charts/ring-chart/) | `ring-chart` | react-native, react-native-reanimated, react-native-svg | Concentric arcs, each measured against its own target. |
| [SankeyChart](Native/Charts/sankey-chart/) | `sankey-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | Where a quantity came from and where it ended up. |
| [ScatterChart](Native/Charts/scatter-chart/) | `scatter-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Two quantities against each other, to show how they relate. |
| [TreemapChart](Native/Charts/treemap-chart/) | `treemap-chart` | react-native, react-native-reanimated, react-native-svg, uniwind | A total, cut into the parts it is made of, sized by area. |
| [WaterfallChart](Native/Charts/waterfall-chart/) | `waterfall-chart` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | How a run of changes carried one total to another. |

### Native/Data (9)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Countdown](Native/Data/countdown/) | `countdown` | react-native, react-native-reanimated, tailwind-variants | The time left until a moment, ticking down to it. |
| [Flow](Native/Data/flow/) | `flow` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | Pan-and-zoom canvas of draggable nodes joined by animated edges. |
| [Kpi](Native/Data/kpi/) | `kpi` | react-native, tailwind-variants, uniwind | One number, what it is doing, and the shape it made getting there. |
| [Leaderboard](Native/Data/leaderboard/) | `leaderboard` | react-native, react-native-reanimated, tailwind-variants, uniwind | Entries ranked by a value, with the top three on a podium. |
| [Map](Native/Data/map/) | `map` | react-native, react-native-safe-area-context, tailwind-variants, uniwind | Vector map whose basemap is drawn from your theme tokens. |
| [Planner](Native/Data/planner/) | `planner` | react-native, tailwind-variants, uniwind | A month of days, each carrying what falls on it. |
| [Table](Native/Data/table/) | `table` | react-native, react-native-reanimated, tailwind-variants, uniwind | Rows and columns that stay lined up, with sortable headers. |
| [Timeline](Native/Data/timeline/) | `timeline` | react-native, react-native-reanimated, tailwind-variants, uniwind | A sequence of events, vertical or swiped sideways. |
| [WeekHoursGrid](Native/Data/week-hours-grid/) | `week-hours-grid` | react-native, tailwind-variants | A week of hours, one row per day, with the taken parts filled in. |

### Native/Feedback and status (10)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Alert](Native/Feedback and status/alert/) | `alert` | react-native, tailwind-variants, uniwind | Status message with a built-in icon. |
| [AnimatedBadge](Native/Feedback and status/animated-badge/) | `animated-badge` | react-native, react-native-reanimated, tailwind-variants, uniwind | Status pill whose icon and label roll over when the status changes. |
| [Badge](Native/Feedback and status/badge/) | `badge` | react-native, tailwind-variants | Compact status label, dot, or notification count. |
| [EmptyState](Native/Feedback and status/empty-state/) | `empty-state` | react-native, tailwind-variants | Placeholder for a list or screen with no content. |
| [Loader](Native/Feedback and status/loader/) | `loader` | react-native, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | Nine loading animations behind one variant prop. |
| [Marker](Native/Feedback and status/marker/) | `marker` | react-native, tailwind-variants, uniwind | Inline note between conversation turns. |
| [Meter](Native/Feedback and status/meter/) | `meter` | react-native, react-native-reanimated, tailwind-variants | A measurement on a fixed scale, coloured by where it falls. |
| [Progress](Native/Feedback and status/progress/) | `progress` | empty and going nowhere, react-native, react-native-reanimated, tailwind-variants | Determinate and indeterminate progress bar. |
| [Skeleton](Native/Feedback and status/skeleton/) | `skeleton` | react-native, react-native-reanimated | Shimmer placeholder for loading content. |
| [Spinner](Native/Feedback and status/spinner/) | `spinner` | react-native-reanimated, tailwind-variants | Indeterminate loading indicator. |

### Native/Forms and input (28)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Calendar](Native/Forms and input/calendar/) | `calendar` |  in value
            ? (value as DateRange).from
            : undefined;
    return startOfCalendarMonth(first ?? new Date(), system, locale);
    , react-native, tailwind-variants, uniwind | A month of days, for picking one, several, or a range. |
| [Checkbox](Native/Forms and input/checkbox/) | `checkbox` | react-native, react-native-reanimated, tailwind-variants, uniwind | Animated checkbox, as a row or a selectable card. |
| [ColorPicker](Native/Forms and input/color-picker/) | `color-picker` | @react-native-masked-view/masked-view, expo-linear-gradient, react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | A colour chosen by dragging — a saturation square or a wheel, a hue scale, and opacity. |
| [Combobox](Native/Forms and input/combobox/) | `combobox` | below, react-native, react-native-reanimated, tailwind-variants, uniwind | A text field that filters a list of options as you type. |
| [DatePicker](Native/Forms and input/date-picker/) | `date-picker` | react-native | A calendar behind a button. |
| [DateTimePicker](Native/Forms and input/date-time-picker/) | `date-time-picker` | react-native | A day and a time of day, picked in one panel. |
| [Field](Native/Forms and input/field/) | `field` | react-native, tailwind-variants | Layout and validation-state kit a form control composes into. |
| [FileUpload](Native/Forms and input/file-upload/) | `file-upload` | ${source}, react-native, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | Pick files and photos, check them, and run their uploads. |
| [Form](Native/Forms and input/form/) | `form` | — | Form state — values, validation and submission — with no form library underneath. |
| [Input](Native/Forms and input/input/) | `input` | react-native, react-native-reanimated, tailwind-variants, uniwind | Text field with label, description and error message. |
| [InputGroup](Native/Forms and input/input-group/) | `input-group` | react-native, tailwind-variants | Input with leading and trailing decorators. |
| [Label](Native/Forms and input/label/) | `label` | react-native, tailwind-variants | Form field label with required, invalid and disabled states. |
| [MarkdownEditor](Native/Forms and input/markdown-editor/) | `markdown-editor` | react-native, tailwind-variants | A field for writing markdown, with a formatting toolbar and a rendered preview. |
| [NumberInput](Native/Forms and input/number-input/) | `number-input` | react-native, tailwind-variants, uniwind | Numeric field stepped by buttons or typed by hand. |
| [OtpInput](Native/Forms and input/otp-input/) | `otp-input` | react-native, react-native-reanimated, tailwind-variants, uniwind | One-time-code field drawn as a row of separate cells. |
| [Questionnaire](Native/Forms and input/questionnaire/) | `questionnaire` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | One question at a time, with progress, validation and a way back. |
| [RadioGroup](Native/Forms and input/radio-group/) | `radio-group` | react-native, react-native-reanimated, tailwind-variants | Single-select list of options. |
| [Rating](Native/Forms and input/rating/) | `rating` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants, uniwind | A row of stars to read or set a score. |
| [SearchBar](Native/Forms and input/search-bar/) | `search-bar` | react-native, react-native-reanimated, tailwind-variants | Search field with a clear button, a Cancel button and a panel of results. |
| [Select](Native/Forms and input/select/) | `select` | react-native, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | Picker shown in a bottom sheet, expanded in place, or floating over the page. |
| [Signature](Native/Forms and input/signature/) | `signature` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | Sign with a finger, and get the result back out as SVG or PNG. |
| [Slider](Native/Forms and input/slider/) | `slider` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Pick a value, or a span, by dragging a thumb along a track. |
| [Switch](Native/Forms and input/switch/) | `switch` | react-native, react-native-reanimated, tailwind-variants | Animated on/off toggle. |
| [TagInput](Native/Forms and input/tag-input/) | `tag-input` | react-native, react-native-reanimated, tailwind-variants, uniwind | A field whose value is a list of tokens rather than a string. |
| [Textarea](Native/Forms and input/textarea/) | `textarea` | react-native, react-native-reanimated, tailwind-variants, uniwind | Text field that runs to several lines, sized in rows. |
| [ThemeSelector](Native/Forms and input/theme-selector/) | `theme-selector` | react-native, react-native-svg, tailwind-variants, uniwind | Light, dark or the device's setting, drawn as three miniature screens. |
| [TimePicker](Native/Forms and input/time-picker/) | `time-picker` | nothing changed
   * because what I reported was refused, react-native, react-native-reanimated, react-native-svg, tailwind-variants, uniwind | A time of day, as a wheel, a clock or a swipeable scale. |
| [WeekStrip](Native/Forms and input/week-strip/) | `week-strip` | react-native, tailwind-variants | One row of days to pick from, with marks for what is on each. |

### Native/Layout and structure (20)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Accordion](Native/Layout and structure/accordion/) | `accordion` | react-native, react-native-reanimated, tailwind-variants | Collapsible sections with single or multiple selection. |
| [Card](Native/Layout and structure/card/) | `card` | react-native, tailwind-variants | Content surface with header, body and footer. |
| [Carousel](Native/Layout and structure/carousel/) | `carousel` | react-native, react-native-gesture-handler, react-native-reanimated | A run of slides, one at a time, dragged with a finger. |
| [Collapsible](Native/Layout and structure/collapsible/) | `collapsible` | react-native, react-native-reanimated, tailwind-variants | One section of content, shown and hidden by its own header. |
| [Direction](Native/Layout and structure/direction/) | `direction` | react-native | Reading direction for everything below it. |
| [Frame](Native/Layout and structure/frame/) | `frame` | react-native, tailwind-variants | Widget shell — a card of rows sitting in a titled tray. |
| [GridItem](Native/Layout and structure/grid-item/) | `grid-item` | react-native, tailwind-variants | Bento tiles, and the grid that places them. |
| [ImageViewer](Native/Layout and structure/image-viewer/) | `image-viewer` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, uniwind | An image that opens out of the page over a blur, to zoom into and swipe through. |
| [Item](Native/Layout and structure/item/) | `item` | react-native, tailwind-variants | Row of media, text and actions for lists and settings. |
| [PageHeader](Native/Layout and structure/page-header/) | `page-header` | expo-linear-gradient, react-native, tailwind-variants, uniwind | Cover, face and actions at the top of a profile. |
| [ScrollBlur](Native/Layout and structure/scroll-blur/) | `scroll-blur` | expo-linear-gradient, react-native, react-native-reanimated, uniwind | Blurs the edges of a scroll container. |
| [ScrollCanvas](Native/Layout and structure/scroll-canvas/) | `scroll-canvas` | react-native, react-native-reanimated | Image frame whose contents move as you scroll. |
| [ScrollFade](Native/Layout and structure/scroll-fade/) | `scroll-fade` | expo-linear-gradient, react-native, react-native-reanimated, uniwind | Fades the edges of a scroll container. |
| [ScrollHeader](Native/Layout and structure/scroll-header/) | `scroll-header` | expo-linear-gradient, react-native, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | A screen title that hands over to a compact bar as the page scrolls. |
| [Separator](Native/Layout and structure/separator/) | `separator` | react-native, tailwind-variants | Horizontal or vertical rule between content, optionally labelled. |
| [Sketch](Native/Layout and structure/sketch/) | `sketch` | @hugeicons/core-free-icons, @hugeicons/react-native, react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, react-native-svg, uniwind | Draw with a pen, shapes and an eraser, in a sheet or a whole screen. |
| [SplitView](Native/Layout and structure/split-view/) | `split-view` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Two resizable stacked panes that settle on one of a few named heights. |
| [Splitter](Native/Layout and structure/splitter/) | `splitter` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Panes that share a container, with a seam between them you can drag. |
| [Surface](Native/Layout and structure/surface/) | `surface` | react-native, tailwind-variants | Elevated container with a variant ladder. |
| [Typography](Native/Layout and structure/typography/) | `typography` | react-native, tailwind-variants | Semantic text presets. |

### Native/Media and motion (15)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Attachment](Native/Media and motion/attachment/) | `attachment` | react-native, tailwind-variants, uniwind | File row with upload states, built on Item. |
| [Avatar](Native/Media and motion/avatar/) | `avatar` | react-native, tailwind-variants | User image with an initials fallback, a badge overlay, and a stack for a group of them. |
| [AvatarCropper](Native/Media and motion/avatar-cropper/) | `avatar-cropper` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-svg, uniwind | Frame a photo under a circle, and get that circle back as an image. |
| [Camera](Native/Media and motion/camera/) | `camera` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, react-native-svg, tailwind-variants, uniwind | A full-screen camera you assemble from parts. |
| [CircularText](Native/Media and motion/circular-text/) | `circular-text` | react-native, react-native-reanimated, tailwind-variants | Text set around a circle, turning. |
| [Compare](Native/Media and motion/compare/) | `compare` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Two versions of one picture, with a seam you drag across it. |
| [FlipCard](Native/Media and motion/flip-card/) | `flip-card` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Two faces of one card, and a turn between them. |
| [Marquee](Native/Media and motion/marquee/) | `marquee` | react-native, react-native-reanimated | Content that travels across its container on a loop. |
| [Message](Native/Media and motion/message/) | `message` | 
        , react-native, tailwind-variants, uniwind | Chat turn with avatar, bubble, header and footer. |
| [MessageScroller](Native/Media and motion/message-scroller/) | `message-scroller` | react-native, react-native-reanimated, uniwind | Scroll behaviour a chat transcript needs. |
| [Post](Native/Media and motion/post/) | `post` | expo-linear-gradient, react-native, react-native-reanimated, tailwind-variants, uniwind | A social card — author, body, media and the counts underneath, with the votes animated. |
| [QRCode](Native/Media and motion/qr-code/) | `qr-code` | react-native, react-native-svg, tailwind-variants, uniwind | A string a camera can read — framed, titled, or folded away behind a button. |
| [ScrollText](Native/Media and motion/scroll-text/) | `scroll-text` | react-native, react-native-reanimated, uniwind | Text that resolves word by word as you scroll. |
| [Support](Native/Media and motion/support/) | `support` | react-native, tailwind-variants | The screen a person arrives on when they need help. |
| [TextAnimation](Native/Media and motion/text-animation/) | `text-animation` | expo-linear-gradient, react-native, react-native-reanimated, tailwind-variants, uniwind | Five ways a piece of text or a number arrives. |

### Native/Navigation (9)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Breadcrumb](Native/Navigation/breadcrumb/) | `breadcrumb` | react-native, tailwind-variants, uniwind | The trail of links back up the hierarchy to the current page. |
| [Pagination](Native/Navigation/pagination/) | `pagination` | react-native, tailwind-variants, uniwind | Paged navigation over a long result set. |
| [SectionProgress](Native/Navigation/section-progress/) | `section-progress` | react-native, react-native-reanimated, react-native-safe-area-context, react-native-svg, uniwind | Floating pill with a scroll ring and the section being read. |
| [SectionRail](Native/Navigation/section-rail/) | `section-rail` | react-native, react-native-reanimated, react-native-safe-area-context, uniwind | Floating section navigator for a long screen. |
| [Sortable](Native/Navigation/sortable/) | `sortable` | react-native, react-native-gesture-handler, react-native-reanimated, uniwind | A list whose rows can be dragged into a different order. |
| [Steps](Native/Navigation/steps/) | `steps` | react-native, tailwind-variants, uniwind | Stepper for multi-step flows. |
| [Tabs](Native/Navigation/tabs/) | `tabs` | react-native, react-native-gesture-handler, react-native-reanimated, tailwind-variants | Segmented navigation with an animated indicator. |
| [Tour](Native/Navigation/tour/) | `tour` | react-native, react-native-reanimated, react-native-safe-area-context, react-native-svg | A walkthrough that introduces a screen one control at a time. |
| [Tree](Native/Navigation/tree/) | `tree` | react-native, react-native-reanimated, tailwind-variants, uniwind | A hierarchy you can open a level at a time. |

### Native/Overlays (7)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [BottomSheet](Native/Overlays/bottom-sheet/) | `bottom-sheet` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | Draggable sheet anchored to the bottom of the screen. |
| [Dialog](Native/Overlays/dialog/) | `dialog` | react-native, react-native-reanimated, react-native-safe-area-context, tailwind-variants | Modal dialog with a backdrop and footer actions. |
| [Drawer](Native/Overlays/drawer/) | `drawer` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | A panel that comes in from an edge of the screen and covers the app until dismissed. |
| [Feedback](Native/Overlays/feedback/) | `feedback` | react-native, react-native-reanimated, tailwind-variants | Dialog whose body is a well to write in, with the actions in the band around it. |
| [Popover](Native/Overlays/popover/) | `popover` | react-native, react-native-reanimated, react-native-safe-area-context | Panel anchored to the element that opened it. |
| [Toast](Native/Overlays/toast/) | `toast` | react-native, react-native-gesture-handler, react-native-reanimated, react-native-safe-area-context, tailwind-variants, uniwind | Transient notification queue with swipe to dismiss. |
| [Tooltip](Native/Overlays/tooltip/) | `tooltip` | react-native, react-native-reanimated, react-native-safe-area-context, tailwind-variants | A small label that names the control under your finger. |

### Web/AI components (7)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Citations](Web/AI components/citations/) | `citations` | ,
  backLabel = , @base-ui/react, tailwind-variants | An answer with the sites it was taken from at its foot, as their own marks that open into a list. |
| [Message](Web/AI components/message/) | `message` | @base-ui/react, tailwind-variants | One turn of a conversation with an assistant: a person's bubble, or an answer set as prose with actions under it. |
| [Model Picker](Web/AI components/model-picker/) | `model-picker` | @base-ui/react, tailwind-variants | A select for the model a message goes to, searched by name, filtered by provider and starred. |
| [Prompt](Web/AI components/prompt/) | `prompt` | @base-ui/react, tailwind-variants | A field for writing to an assistant, with its files, model and tools in one card. |
| [Soundwave](Web/AI components/soundwave/) | `soundwave` | @base-ui/react, tailwind-variants | A voice drawn while an app listens: capsules, bars, a line, a field of dots, spokes round a person, or rings of dots. |
| [Thinking Orbs](Web/AI components/thinking-orbs/) | `thinking-orbs` | @base-ui/react, tailwind-variants | A swarm of dots that takes a different shape for each thing an agent is doing. |
| [Usage](Web/AI components/usage/) | `usage` | @base-ui/react, tailwind-variants | How full a model's context or a plan is, as a small indicator that opens into the figures. |

### Web/Actions (3)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Button](Web/Actions/button/) | `button` | @base-ui/react, tailwind-variants | Something to press, in the weight its action deserves, with a spinner for while it works. |
| [Button Group](Web/Actions/button-group/) | `button-group` | @base-ui/react, tailwind-variants | Related buttons joined into one control, with separators, text cells and fields between them. |
| [Toolbar](Web/Actions/toolbar/) | `toolbar` | @base-ui/react, tailwind-variants | A strip of tools and actions for an editor, with one tool chosen at a time. |

### Web/Charts (21)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Area Chart](Web/Charts/area-chart/) | `area-chart` | @base-ui/react, @tanstack/charts, d3-shape, tailwind-variants | Filled bands over time, stacked or overlaid. |
| [Bar Chart](Web/Charts/bar-chart/) | `bar-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Categories compared by length, grouped or stacked. |
| [Bubble Chart](Web/Charts/bubble-chart/) | `bubble-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | One labelled circle per row, on two measured axes, with a third quantity on each circle's area. |
| [Bump Chart](Web/Charts/bump-chart/) | `bump-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | How a set of things ranked against each other over time. |
| [Candlestick Chart](Web/Charts/candlestick-chart/) | `candlestick-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Open, high, low and close for a period, drawn as one mark. |
| [Funnel Chart](Web/Charts/funnel-chart/) | `funnel-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Where a population drained away, one step at a time. |
| [Heatmap Chart](Web/Charts/heatmap-chart/) | `heatmap-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | A calendar of bins, shaded by how much happened in each. |
| [Hex Chart](Web/Charts/hex-chart/) | `hex-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | A whole broken into parts, counted out in hexagonal cells. |
| [Line Chart](Web/Charts/line-chart/) | `line-chart` | @base-ui/react, @tanstack/charts, d3-shape, tailwind-variants | A series over time, drawn in from the left. |
| [Live Line Chart](Web/Charts/live-line-chart/) | `live-line-chart` | @base-ui/react, @tanstack/charts, d3-shape, tailwind-variants | A reading that keeps arriving, against a window that keeps moving. |
| [Mirror Area Chart](Web/Charts/mirror-area-chart/) | `mirror-area-chart` | @base-ui/react, @tanstack/charts, d3-shape, tailwind-variants | Two readings of one timeline, one above a baseline and one below it. |
| [Pie Chart](Web/Charts/pie-chart/) | `pie-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | One total, divided between its parts. |
| [Plot](Web/Charts/plot/) | `plot` | @base-ui/react, @tanstack/charts, tailwind-variants | A chart you assemble from marks on one shared scale, for the shapes the named charts do not cover. |
| [Polar Area Chart](Web/Charts/polar-area-chart/) | `polar-area-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Several readings compared on one measure, as a dial. |
| [Pyramid Chart](Web/Charts/pyramid-chart/) | `pyramid-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Two series mirrored about a centre line, one row per category, on one shared scale. |
| [Radar Chart](Web/Charts/radar-chart/) | `radar-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Several measures of one thing, drawn as one shape. |
| [Ring Chart](Web/Charts/ring-chart/) | `ring-chart` | @base-ui/react, tailwind-variants | Progress towards several targets, as concentric arcs. |
| [Sankey Chart](Web/Charts/sankey-chart/) | `sankey-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Where a quantity came from and where it ended up, as ribbons between stages. |
| [Scatter Chart](Web/Charts/scatter-chart/) | `scatter-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | Two measured quantities against each other, to show how they relate. |
| [Treemap Chart](Web/Charts/treemap-chart/) | `treemap-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | A total, cut into the parts it is made of, sized by area. |
| [Waterfall Chart](Web/Charts/waterfall-chart/) | `waterfall-chart` | @base-ui/react, @tanstack/charts, tailwind-variants | How a run of changes carried one total to another, with each step floating on the running balance. |

### Web/Data (12)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Avatar](Web/Data/avatar/) | `avatar` | @base-ui/react, tailwind-variants | A person or a team as a picture, or their initials in a colour of their own, with a badge and a group that opens up. |
| [Badge](Web/Data/badge/) | `badge` | @base-ui/react, tailwind-variants | A short label for a state or a kind, tinted in its theme colour, with a dot for a state that is still changing. |
| [Bar Picker](Web/Data/bar-picker/) | `bar-picker` | @base-ui/react, tailwind-variants | A short run of values as columns of lights, one column picked. |
| [Day Grid](Web/Data/day-grid/) | `day-grid` | @base-ui/react, tailwind-variants | A run of days as a field of dots, each sized by how much happened on it. |
| [Flow](Web/Data/flow/) | `flow` | @base-ui/react, tailwind-variants | A canvas of nodes joined by edges, that you pan, zoom and rearrange. |
| [KPI](Web/Data/kpi/) | `kpi` | @base-ui/react, tailwind-variants | One number and what it is doing: its change, its shape over time, its progress to a target. |
| [Micro](Web/Data/micro/) | `micro` | tailwind-variants | A pill holding one small reading or control: a count with its trend, a ring, a timecode, a stepper. |
| [Planet](Web/Data/planet/) | `planet` | @base-ui/react, tailwind-variants | The world as dots on a globe you can turn, with markers pinned to it. |
| [Range Meter](Web/Data/range-meter/) | `range-meter` | @base-ui/react, tailwind-variants | A reading on a ruler of ticks that rises where the value is, with the number above it. |
| [Rolling Number](Web/Data/rolling-number/) | `rolling-number` | @base-ui/react, tailwind-variants | A number whose digits roll to their new values. |
| [Stat](Web/Data/stat/) | `stat` | @base-ui/react, tailwind-variants | One figure written large, with a label over it, a unit after it and a badge beside it. |
| [Table](Web/Data/table/) | `table` | @base-ui/react, tailwind-variants | Rows of records with the same columns, with numbers aligned and a header that stays pinned. |

### Web/Feedback and status (5)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Alert](Web/Feedback and status/alert/) | `alert` | @base-ui/react, tailwind-variants | A message set into the page that stays until it is dealt with, as a card in a tray of its tone. |
| [Feedback](Web/Feedback and status/feedback/) | `feedback` | @base-ui/react, tailwind-variants | A dialog with a well to write in and two actions in the band around it. |
| [Not Found](Web/Feedback and status/not-found/) | `not-found` | @base-ui/react, tailwind-variants | An error code drawn in pixels that come apart near the pointer, with a title and a way out. |
| [Spinner](Web/Feedback and status/spinner/) | `spinner` | tailwind-variants | Something working that has not finished: an arc, spokes, dots, an orbit, a pulse or a dither cell. |
| [Toast](Web/Feedback and status/toast/) | `toast` | @base-ui/react, tailwind-variants | A short message that leaves on its own, with a title that changes through dither. |

### Web/Forms and input (19)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Checkbox](Web/Forms and input/checkbox/) | `checkbox` | @base-ui/react, tailwind-variants | One choice that is on or off, with a tick that draws itself and a parent box for a group. |
| [Chip](Web/Forms and input/chip/) | `chip` | @base-ui/react, tailwind-variants | A pill that can be pressed: a filter turned on and off, or an added value with a × to take it out. |
| [Choice Cards](Web/Forms and input/choice-cards/) | `choice-cards` | @base-ui/react, tailwind-variants | One option chosen from a few, each shown as a picture of what it does. |
| [Color Picker](Web/Forms and input/color-picker/) | `color-picker` | @base-ui/react, tailwind-variants | A colour disc as a ball, with the value, the swatches, the shades and the colour's name on circles round it. |
| [Combobox](Web/Forms and input/combobox/) | `combobox` | @base-ui/react, tailwind-variants | A text field that filters a list of options as you type. |
| [CurrencyInput](Web/Forms and input/currency-input/) | `currency-input` | tailwind-variants | An amount in the currency it is counted in, in one card: the figure, the currency's pill and a list to choose from. |
| [Date Picker](Web/Forms and input/date-picker/) | `date-picker` | @base-ui/react, tailwind-variants | A month on a drum that turns on a ball, with the search, the months and the years on circles round it. |
| [Emoji Picker](Web/Forms and input/emoji-picker/) | `emoji-picker` | @base-ui/react, tailwind-variants | Every emoji on a sphere that turns under the hand, with its search bent round it. |
| [Exchange](Web/Forms and input/exchange/) | `exchange` |  ? ,  label=,  | , ,
    });
    setTurns((count) => count + 1);
    requestAnimationFrame(animateSwap);
  }, [commit, animateSwap]);

  const choose = useCallback(
    (side: ExchangeSide, code: string) => {
      const current = latest.current.value;
      const other: ExchangeSide = side === , ,
  }));
  const controlled = valueProp !== undefined;
  const value: Required<ExchangeValue> = controlled ? { side: , , ...valueProp } : inner;

  const latest = useRef({ value, controlled, onValueChange });
  latest.current = { value, controlled, onValueChange };
  const commit = useCallback((next: Required<ExchangeValue>) => {
    if (!latest.current.controlled) setInner(next);
    latest.current.onValueChange?.(next);
  }, []);

  const byCode = useMemo(() => new Map(currencies.map((currency) => [currency.code, currency])), [currencies]);

  const convertWith = useCallback(
    (amount: number, from: string, to: string) => {
      if (from === to) return amount;
      if (convert) return convert(amount, from, to);
      const a = rates?.[from];
      const b = rates?.[to];
      return a && b ? (amount , ;
      , ;
    const result: Record<ExchangeSide, number | null> = {
      from: null,
      to: null,
    };
    result[value.side] = value.amount;
    if (value.amount !== null) {
      const worked = convertWith(value.amount, value[value.side], value[other]);
      result[other] = Number.isFinite(worked) ? roundTo(worked, decimalsOf(byCode.get(value[other]))) : null;
    }
    return result;
  }, [value, convertWith, byCode]);

  const rate = useMemo(() => {
    const forward = convertWith(1, value.from, value.to);
    const back = convertWith(1, value.to, value.from);
    return {
      from: Number.isFinite(forward) ? forward : null,
      to: Number.isFinite(back) ? back : null,
    };
  }, [value.from, value.to, convertWith]);

  const [picking, setPickingState] = useState<ExchangeSide | null>(null);
  const [turns, setTurns] = useState(0);
  const cards = useRef<Record<ExchangeSide, HTMLElement | null>>({
    from: null,
    to: null,
  });
  const pills = useRef<Record<ExchangeSide, HTMLButtonElement | null>>({
    from: null,
    to: null,
  });

  const setPicking = useCallback((side: ExchangeSide | null) => {
    setPickingState((current) => {
      , ]);
  const decimals = decimalsOf(currency);
  const labelId = useId();

  , tailwind-variants, }< | An amount in one currency and what it comes to in another, in two cards that swap places with one press. |
| [Field](Web/Forms and input/field/) | `field` | @base-ui/react, tailwind-variants | A form control with its label, a line of help and its error, wired to each other. |
| [Input](Web/Forms and input/input/) | `input` | @base-ui/react, tailwind-variants | A single line to type into, with icons, units and buttons set inside its box. |
| [Label](Web/Forms and input/label/) | `label` | @base-ui/react, tailwind-variants | The name of a field, with its required mark, a hint and an action on one line. |
| [Radio Group](Web/Forms and input/radio-group/) | `radio-group` | @base-ui/react, tailwind-variants | One choice from a short list, with every option visible and the arrow keys moving between them. |
| [Select](Web/Forms and input/select/) | `select` | @base-ui/react, tailwind-variants | A button that opens a list of options and shows the one chosen. |
| [Slider](Web/Forms and input/slider/) | `slider` | @base-ui/react, tailwind-variants | A number set by dragging along a track, with its name and value written inside it. |
| [Switch](Web/Forms and input/switch/) | `switch` | @base-ui/react, tailwind-variants | On or off, for a setting that takes effect the moment it changes. |
| [Textarea](Web/Forms and input/textarea/) | `textarea` | @base-ui/react, tailwind-variants | A field for more than one line that grows as it is written in, up to a limit. |
| [Time Picker](Web/Forms and input/time-picker/) | `time-picker` | @base-ui/react, tailwind-variants | Hours and minutes on two drums that turn on a ball, with the parts of the day round it. |
| [XY Pad](Web/Forms and input/xy-pad/) | `xy-pad` | @base-ui/react, tailwind-variants | Two numbers set with one drag: a point moved across a field. |

### Web/Layout and structure (8)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Canvas](Web/Layout and structure/canvas/) | `canvas` | @base-ui/react, tailwind-variants | A surface of dots, lines or crosses for other components to sit on, with a light that can follow the pointer. |
| [Card](Web/Layout and structure/card/) | `card` | @base-ui/react, tailwind-variants | A surface that holds one thing, with a heading, an action beside it and a footer. |
| [Frame](Web/Layout and structure/frame/) | `frame` | @base-ui/react, tailwind-variants | A panel of rows set into a tray, with the tray's top strip carrying the title. |
| [Inspector](Web/Layout and structure/inspector/) | `inspector` | @base-ui/react, tailwind-variants | The settings panel beside an editor's canvas: a rail of icons, each opening a page of titled sections. |
| [Lane Board](Web/Layout and structure/lane-board/) | `lane-board` | @base-ui/react, tailwind-variants | Lanes of cards that can be dragged within a lane and from one lane to another. |
| [Scroll Area](Web/Layout and structure/scroll-area/) | `scroll-area` | @base-ui/react, tailwind-variants | A box that scrolls, with a thin scrollbar laid over its content in place of the browser's own. |
| [Tilt Card](Web/Layout and structure/tilt-card/) | `tilt-card` | @base-ui/react, tailwind-variants | A card that leans towards the pointer, with layers inside it that move by their depth. |
| [Workbench](Web/Layout and structure/workbench/) | `workbench` | @base-ui/react, tailwind-variants | The frame of an editor: a canvas with the work on it, a toolbar over it, an inspector beside it and a timeline under it. |

### Web/Media and motion (1)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Timeline](Web/Media and motion/timeline/) | `timeline` | @base-ui/react, tailwind-variants | Time laid out left to right: tracks of clips under a ruler, with a playhead. |

### Web/Navigation (8)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Breadcrumb](Web/Navigation/breadcrumb/) | `breadcrumb` | @base-ui/react, tailwind-variants | The trail of links back up a hierarchy to the page you are on, with the middle folded away when the path runs long. |
| [Nav Rail](Web/Navigation/nav-rail/) | `nav-rail` | @base-ui/react, tailwind-variants | A collapsible sidebar of destinations that keeps one active pill sliding between rows, and folds to a column of icons with tooltips. |
| [Navigation Menu](Web/Navigation/navigation-menu/) | `navigation-menu` | @base-ui/react, tailwind-variants | A site's top-level destinations in a bar, with panels that grow out of it for the destinations that hold more. |
| [Pagination](Web/Navigation/pagination/) | `pagination` | tailwind-variants | Page controls for a long result set: the pages near you, the gaps between them, and a way across. |
| [Scroll Header](Web/Navigation/scroll-header/) | `scroll-header` | @base-ui/react, tailwind-variants | A page title with room around it that hands over to a compact sticky bar as the reader scrolls. |
| [Steps](Web/Navigation/steps/) | `steps` | @base-ui/react, tailwind-variants | A flow that moves one stop at a time, its numbered stops joined by a line that fills as far as you have got. |
| [Table of Contents](Web/Navigation/table-of-contents/) | `table-of-contents` | @base-ui/react, tailwind-variants | The sections of a long page as a quiet rail, with one mark that moves to what you are reading. |
| [Tabs](Web/Navigation/tabs/) | `tabs` | @base-ui/react, tailwind-variants | A few views of one thing, one at a time, chosen from a row of tabs whose marker slides to the one chosen. |

### Web/Overlays (9)

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Alert Dialog](Web/Overlays/alert-dialog/) | `alert-dialog` | @base-ui/react, tailwind-variants | A question that must be answered before the page can be used again, with the answers side by side under it. |
| [Command](Web/Overlays/command/) | `command` | @base-ui/react, tailwind-variants | A launcher: type to find a page, an app or an action, and run it with Enter. |
| [Command Dock](Web/Overlays/command-dock/) | `command-dock` | @base-ui/react, tailwind-variants | A small button that opens into a field, with the answer arriving under it a row at a time. |
| [Dialog](Web/Overlays/dialog/) | `dialog` | @base-ui/react, tailwind-variants | A task done in a panel over the page, with its buttons in the band beneath it. |
| [Menu](Web/Overlays/menu/) | `menu` | @base-ui/react, tailwind-variants | A list of actions that opens from a button, with shortcuts, checks and submenus. |
| [Share](Web/Overlays/share/) | `share` | @base-ui/react, tailwind-variants | Invite people by email, choose what they can do, and copy the link. |
| [Sheet](Web/Overlays/sheet/) | `sheet` | @base-ui/react, tailwind-variants | A panel that rises from an edge of the screen, floating clear of it, and leaves with a swipe. |
| [Tap Menu](Web/Overlays/tap-menu/) | `tap-menu` | @base-ui/react, tailwind-variants | A button that opens a few actions as cards over a blurred screen. |
| [Tooltip](Web/Overlays/tooltip/) | `tooltip` | @base-ui/react, tailwind-variants | A short hint about a control while it is hovered or focused: a pill, a card, its keys or a status. |
