# Toolcraft templates & components

**110 items** from [`@pixel-point/toolcraft@0.0.26`](https://www.npmjs.com/package/@pixel-point/toolcraft) (MIT, Pixel Point), pulled 2026-12-12 from the npm tarball. Toolcraft is a starter kit and UI/runtime library for building personal creative design tools: the tarball is mostly a CLI (`create-toolcraft-app`) plus the template trees it copies into generated apps. Those trees are vendored here, categorized:

- `UI/` — `templates/ui` components (primitives, composites, controls, panel, control layout) plus `_shared/` hooks/lib/styles.
- `Runtime/` — `templates/runtime` modules (canvas, scene, state, schema, export, model import, …), each the exact upstream tree.
- `Starter/starter-app/` — the `templates/starter` app tree minus its e2e/check verification harness.

Not vendored (see `docs/components-toolcraft.json` `excluded`): the CLI generator code itself, the bundled agent skills, the starter's e2e specs and check scripts, and two encoded/prebuilt artefacts in the Draco model importer (its Apache-2.0 LICENSE stays in-tree).

## Setup

Documented as text — not run by the pull script:

```bash
npx @pixel-point/toolcraft create my-tool
cd my-tool
npm run dev
```

## Index

### Runtime (13)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Composition](Runtime/composition/) | `composition` | vitest | Toolcraft runtime module: Composition (12 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Contracts](Runtime/contracts/) | `contracts` | ,
        , @repo/ui, node:fs, node:path, node:process, node:url | Toolcraft runtime module: Contracts (34 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Export](Runtime/export/) | `export` | mediabunny, vitest | Toolcraft runtime module: Export (52 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Model Import](Runtime/model-import/) | `model-import` | ));
    const detachedSource = new Uint8Array([9, 8, 7]).buffer;
    const attemptedRequest = importRequest(, );

    completeDecode(worker, worker.posts[0]!.message);
    await expect(active).resolves.toMatchObject({ kind: , ,
      kind: , ,
      new Uint8Array([1, 2, 3, 4]).buffer,
    );
    attemptedRequest.limits = {
      ...TOOLCRAFT_DEFAULT_MODEL_IMPORT_LIMITS,
      maxSourceBytes: 3,
    };

    const attempted = client.importModel(attemptedRequest);

    await expect(attempted).resolves.toMatchObject({
      feedback: { code: , , () => {
    const base = {
      assetKind: , , detachedSource);
    detach(detachedSource);
    let attempted!: ReturnType<typeof client.importModel>;

    expect(() => {
      attempted = client.importModel(attemptedRequest);
    }).not.toThrow();

    await expect(attempted).resolves.toMatchObject({
      feedback: { code:  | Toolcraft runtime module: Model Import (210 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Modules](Runtime/modules/) | `modules` | @repo/toolcraft-runtime, @runtime/${target}, @runtime/model-import, @testing-library/react, node:fs, node:path | Toolcraft runtime module: Modules (129 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Performance](Runtime/performance/) | `performance` | vitest | Toolcraft runtime module: Performance (5 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [React](Runtime/react/) | `react` |  | , );
  if (!releaseOperation) return;
  const input = document.createElement(, ,
          label: , , () => {
  it(, , title: , @phosphor-icons/react | Toolcraft runtime module: React (325 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Rendering](Runtime/rendering/) | `rendering` | 
  | , , , vitest | Toolcraft runtime module: Rendering (23 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Scene](Runtime/scene/) | `scene` | vitest | Toolcraft runtime module: Scene (7 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Schema](Runtime/schema/) | `schema` | vitest | Toolcraft runtime module: Schema (90 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Source Assets](Runtime/source-assets/) | `source-assets` | );

    await lease.put(, );
    await lease.put(, );
    expect(controller.flush()).toEqual({ status: , , , fake-indexeddb, vitest | Toolcraft runtime module: Source Assets (76 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [State](Runtime/state/) | `state` | );
  });
  it(, ,
    } as const;
    , ,
    },
    {
      commandOffset: { x: 24, y: -12 },
      label: , @repo/ui, vitest | Toolcraft runtime module: State (125 source files from templates/runtime, the canvas/control/export engine generated apps build on). |
| [Testing](Runtime/testing/) | `testing` | 
  | , ),
      timelinePlayback: getToolcraftPerformanceProfileForInteraction(
        , ,
  , ,
        , ,
        invalidates: [, ,
      );

      if (!hasMediaImportInvalidation) {
        errors.push(
          `rendererPipeline pass  | Toolcraft runtime module: Testing (78 source files from templates/runtime, the canvas/control/export engine generated apps build on). |

### Starter (1)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Starter App](Starter/starter-app/) | `starter-app` | @base-ui/react, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, @emotion/is-prop-valid, @fontsource-variable/inter | The Toolcraft starter app template: Vite + React creative-tool shell with canvas, control panel, export flow and agent workflow docs (312 files; e2e specs and check scripts excluded — see manifest). |

### UI/Composites (29)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Accordion](UI/Composites/accordion/) | `accordion` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Accordion, from the starter kit's component templates. |
| [Alert](UI/Composites/alert/) | `alert` | class-variance-authority | Toolcraft UI composite: Alert, from the starter kit's component templates. |
| [Alert Dialog](UI/Composites/alert-dialog/) | `alert-dialog` | @base-ui/react | Toolcraft UI composite: Alert Dialog, from the starter kit's component templates. |
| [Aspect Ratio](UI/Composites/aspect-ratio/) | `aspect-ratio` | — | Toolcraft UI composite: Aspect Ratio, from the starter kit's component templates. |
| [Avatar](UI/Composites/avatar/) | `avatar` | @base-ui/react | Toolcraft UI composite: Avatar, from the starter kit's component templates. |
| [Badge](UI/Composites/badge/) | `badge` | @base-ui/react, class-variance-authority | Toolcraft UI composite: Badge, from the starter kit's component templates. |
| [Breadcrumb](UI/Composites/breadcrumb/) | `breadcrumb` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Breadcrumb, from the starter kit's component templates. |
| [Card](UI/Composites/card/) | `card` | — | Toolcraft UI composite: Card, from the starter kit's component templates. |
| [Combobox](UI/Composites/combobox/) | `combobox` | @base-ui/react, @phosphor-icons/react, @testing-library/react, class-variance-authority, vitest | Toolcraft UI composite: Combobox, from the starter kit's component templates. |
| [Combobox List](UI/Composites/combobox-list/) | `combobox-list` | @base-ui/react | Toolcraft UI composite: Combobox List, from the starter kit's component templates. |
| [Command](UI/Composites/command/) | `command` | @base-ui/react, @phosphor-icons/react, @testing-library/react, vitest | Toolcraft UI composite: Command, from the starter kit's component templates. |
| [Context Menu](UI/Composites/context-menu/) | `context-menu` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Context Menu, from the starter kit's component templates. |
| [Dialog](UI/Composites/dialog/) | `dialog` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Dialog, from the starter kit's component templates. |
| [Dropdown Menu](UI/Composites/dropdown-menu/) | `dropdown-menu` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Dropdown Menu, from the starter kit's component templates. |
| [Empty](UI/Composites/empty/) | `empty` | class-variance-authority | Toolcraft UI composite: Empty, from the starter kit's component templates. |
| [Hover Card](UI/Composites/hover-card/) | `hover-card` | @base-ui/react | Toolcraft UI composite: Hover Card, from the starter kit's component templates. |
| [Menubar](UI/Composites/menubar/) | `menubar` | @base-ui/react | Toolcraft UI composite: Menubar, from the starter kit's component templates. |
| [Navigation Menu](UI/Composites/navigation-menu/) | `navigation-menu` | @base-ui/react, class-variance-authority | Toolcraft UI composite: Navigation Menu, from the starter kit's component templates. |
| [Pagination](UI/Composites/pagination/) | `pagination` | @phosphor-icons/react | Toolcraft UI composite: Pagination, from the starter kit's component templates. |
| [Progress](UI/Composites/progress/) | `progress` | @base-ui/react | Toolcraft UI composite: Progress, from the starter kit's component templates. |
| [Radio Group](UI/Composites/radio-group/) | `radio-group` | @base-ui/react, class-variance-authority | Toolcraft UI composite: Radio Group, from the starter kit's component templates. |
| [Resizable](UI/Composites/resizable/) | `resizable` | react-resizable-panels | Toolcraft UI composite: Resizable, from the starter kit's component templates. |
| [Sheet](UI/Composites/sheet/) | `sheet` | @base-ui/react, @phosphor-icons/react | Toolcraft UI composite: Sheet, from the starter kit's component templates. |
| [Sidebar](UI/Composites/sidebar/) | `sidebar` | @base-ui/react, @phosphor-icons/react, class-variance-authority | Toolcraft UI composite: Sidebar, from the starter kit's component templates. |
| [Sidebar Structural](UI/Composites/sidebar-structural/) | `sidebar-structural` | @base-ui/react | Toolcraft UI composite: Sidebar Structural, from the starter kit's component templates. |
| [Sonner](UI/Composites/sonner/) | `sonner` | @phosphor-icons/react, @testing-library/react, sonner, vitest | Toolcraft UI composite: Sonner, from the starter kit's component templates. |
| [Spinner](UI/Composites/spinner/) | `spinner` | — | Toolcraft UI composite: Spinner, from the starter kit's component templates. |
| [Table](UI/Composites/table/) | `table` | — | Toolcraft UI composite: Table, from the starter kit's component templates. |
| [Tabs](UI/Composites/tabs/) | `tabs` | @base-ui/react, class-variance-authority | Toolcraft UI composite: Tabs, from the starter kit's component templates. |

### UI/Control Layout (4)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Control Field Help](UI/Control Layout/control-field-help/) | `control-field-help` | @testing-library/react, vitest | Toolcraft UI control layout: Control Field Help, from the starter kit's component templates. |
| [Control Item](UI/Control Layout/control-item/) | `control-item` | @testing-library/react, vitest | Toolcraft UI control layout: Control Item, from the starter kit's component templates. |
| [Control Section Header](UI/Control Layout/control-section-header/) | `control-section-header` | @testing-library/react, vitest | Toolcraft UI control layout: Control Section Header, from the starter kit's component templates. |
| [Control Section Title](UI/Control Layout/control-section-title/) | `control-section-title` | @phosphor-icons/react | Toolcraft UI control layout: Control Section Title, from the starter kit's component templates. |

### UI/Controls (23)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Actions](UI/Controls/actions/) | `actions` | — | Toolcraft UI control: Actions, from the starter kit's component templates. |
| [Anchor Grid](UI/Controls/anchor-grid/) | `anchor-grid` | — | Toolcraft UI control: Anchor Grid, from the starter kit's component templates. |
| [Boolean](UI/Controls/boolean/) | `boolean` | @testing-library/react, vitest | Toolcraft UI control: Boolean, from the starter kit's component templates. |
| [Channel Mixer](UI/Controls/channel-mixer/) | `channel-mixer` | — | Toolcraft UI control: Channel Mixer, from the starter kit's component templates. |
| [Channel Tabs](UI/Controls/channel-tabs/) | `channel-tabs` | — | Toolcraft UI control: Channel Tabs, from the starter kit's component templates. |
| [Code Textarea](UI/Controls/code-textarea/) | `code-textarea` | — | Toolcraft UI control: Code Textarea, from the starter kit's component templates. |
| [Collection Actions](UI/Controls/collection-actions/) | `collection-actions` | @phosphor-icons/react, @testing-library/react, vitest | Toolcraft UI control: Collection Actions, from the starter kit's component templates. |
| [Color](UI/Controls/color/) | `color` | — | Toolcraft UI control: Color, from the starter kit's component templates. |
| [Control Types](UI/Controls/control-types/) | `control-types` | — | Toolcraft UI control: Control Types, from the starter kit's component templates. |
| [Curves](UI/Controls/curves/) | `curves` | vitest | Toolcraft UI control: Curves, from the starter kit's component templates. |
| [File Drop](UI/Controls/file-drop/) | `file-drop` | @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, @phosphor-icons/react, @testing-library/react, vitest | Toolcraft UI control: File Drop, from the starter kit's component templates. |
| [Font Picker](UI/Controls/font-picker/) | `font-picker` | , () => {
  it(, @phosphor-icons/react, node:child_process, node:url, vitest | Toolcraft UI control: Font Picker, from the starter kit's component templates. |
| [Gradient](UI/Controls/gradient/) | `gradient` | @phosphor-icons/react | Toolcraft UI control: Gradient, from the starter kit's component templates. |
| [Image Picker](UI/Controls/image-picker/) | `image-picker` | — | Toolcraft UI control: Image Picker, from the starter kit's component templates. |
| [Range Input](UI/Controls/range-input/) | `range-input` | — | Toolcraft UI control: Range Input, from the starter kit's component templates. |
| [Range Slider](UI/Controls/range-slider/) | `range-slider` | vitest | Toolcraft UI control: Range Slider, from the starter kit's component templates. |
| [Segmented](UI/Controls/segmented/) | `segmented` | — | Toolcraft UI control: Segmented, from the starter kit's component templates. |
| [Select](UI/Controls/select/) | `select` | @testing-library/react, vitest | Toolcraft UI control: Select, from the starter kit's component templates. |
| [Slider](UI/Controls/slider/) | `slider` | vitest | Toolcraft UI control: Slider, from the starter kit's component templates. |
| [Tabs](UI/Controls/tabs/) | `tabs` | — | Toolcraft UI control: Tabs, from the starter kit's component templates. |
| [Text Input](UI/Controls/text-input/) | `text-input` | @testing-library/react, vitest | Toolcraft UI control: Text Input, from the starter kit's component templates. |
| [Use Measured Element Width](UI/Controls/use-measured-element-width/) | `use-measured-element-width` | — | Toolcraft UI control: Use Measured Element Width, from the starter kit's component templates. |
| [Vector](UI/Controls/vector/) | `vector` | @phosphor-icons/react, @testing-library/react, vitest | Toolcraft UI control: Vector, from the starter kit's component templates. |

### UI/Panel (7)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Internal Panel Hover](UI/Panel/internal-panel-hover/) | `internal-panel-hover` | — | Toolcraft UI panel: Internal Panel Hover, from the starter kit's component templates. |
| [Panel](UI/Panel/panel/) | `panel` | — | Toolcraft UI panel: Panel, from the starter kit's component templates. |
| [Panel Actions](UI/Panel/panel-actions/) | `panel-actions` | — | Toolcraft UI panel: Panel Actions, from the starter kit's component templates. |
| [Panel Header](UI/Panel/panel-header/) | `panel-header` | @phosphor-icons/react | Toolcraft UI panel: Panel Header, from the starter kit's component templates. |
| [Panel Icon Button](UI/Panel/panel-icon-button/) | `panel-icon-button` | — | Toolcraft UI panel: Panel Icon Button, from the starter kit's component templates. |
| [Panel Section](UI/Panel/panel-section/) | `panel-section` | — | Toolcraft UI panel: Panel Section, from the starter kit's component templates. |
| [Panel Surface](UI/Panel/panel-surface/) | `panel-surface` | — | Toolcraft UI panel: Panel Surface, from the starter kit's component templates. |

### UI/Primitives (33)

| Item | Slug | Dependencies | What it does |
|---|---|---|---|
| [Anchor](UI/Primitives/anchor/) | `anchor` | — | Toolcraft UI primitive: Anchor, from the starter kit's component templates. |
| [Animated Loader](UI/Primitives/animated-loader/) | `animated-loader` | — | Toolcraft UI primitive: Animated Loader, from the starter kit's component templates. |
| [Browser Transport](UI/Primitives/browser-transport/) | `browser-transport` | vitest | Toolcraft UI primitive: Browser Transport, from the starter kit's component templates. |
| [Button](UI/Primitives/button/) | `button` | @base-ui/react, class-variance-authority | Toolcraft UI primitive: Button, from the starter kit's component templates. |
| [Button Group](UI/Primitives/button-group/) | `button-group` | @base-ui/react, class-variance-authority | Toolcraft UI primitive: Button Group, from the starter kit's component templates. |
| [Canvas Dot Pattern](UI/Primitives/canvas-dot-pattern/) | `canvas-dot-pattern` | @testing-library/react, vitest | Toolcraft UI primitive: Canvas Dot Pattern, from the starter kit's component templates. |
| [Checkbox](UI/Primitives/checkbox/) | `checkbox` | @base-ui/react, @phosphor-icons/react, class-variance-authority | Toolcraft UI primitive: Checkbox, from the starter kit's component templates. |
| [Composed Host Blocked Props](UI/Primitives/composed-host-blocked-props/) | `composed-host-blocked-props` | — | Toolcraft UI primitive: Composed Host Blocked Props, from the starter kit's component templates. |
| [Editable Slider Value Label](UI/Primitives/editable-slider-value-label/) | `editable-slider-value-label` | @testing-library/react, vitest | Toolcraft UI primitive: Editable Slider Value Label, from the starter kit's component templates. |
| [Field](UI/Primitives/field/) | `field` | class-variance-authority | Toolcraft UI primitive: Field, from the starter kit's component templates. |
| [Input](UI/Primitives/input/) | `input` | @base-ui/react, class-variance-authority | Toolcraft UI primitive: Input, from the starter kit's component templates. |
| [Input Group](UI/Primitives/input-group/) | `input-group` | class-variance-authority | Toolcraft UI primitive: Input Group, from the starter kit's component templates. |
| [Internal](UI/Primitives/internal/) | `internal` | @base-ui/react | Toolcraft UI primitive: Internal, from the starter kit's component templates. |
| [Label](UI/Primitives/label/) | `label` | — | Toolcraft UI primitive: Label, from the starter kit's component templates. |
| [Popover](UI/Primitives/popover/) | `popover` | @base-ui/react | Toolcraft UI primitive: Popover, from the starter kit's component templates. |
| [Portal Layer Context](UI/Primitives/portal-layer-context/) | `portal-layer-context` | — | Toolcraft UI primitive: Portal Layer Context, from the starter kit's component templates. |
| [Primitive Arrow Icon](UI/Primitives/primitive-arrow-icon/) | `primitive-arrow-icon` | @phosphor-icons/react | Toolcraft UI primitive: Primitive Arrow Icon, from the starter kit's component templates. |
| [Sanitize Composed Host Props](UI/Primitives/sanitize-composed-host-props/) | `sanitize-composed-host-props` | vitest | Toolcraft UI primitive: Sanitize Composed Host Props, from the starter kit's component templates. |
| [Sanitize Interaction Host Props](UI/Primitives/sanitize-interaction-host-props/) | `sanitize-interaction-host-props` | vitest | Toolcraft UI primitive: Sanitize Interaction Host Props, from the starter kit's component templates. |
| [Scroll Fade](UI/Primitives/scroll-fade/) | `scroll-fade` | @testing-library/react, vitest | Toolcraft UI primitive: Scroll Fade, from the starter kit's component templates. |
| [Scroll Fade Logic](UI/Primitives/scroll-fade-logic/) | `scroll-fade-logic` | — | Toolcraft UI primitive: Scroll Fade Logic, from the starter kit's component templates. |
| [Scroll Fade Render](UI/Primitives/scroll-fade-render/) | `scroll-fade-render` | — | Toolcraft UI primitive: Scroll Fade Render, from the starter kit's component templates. |
| [Scroll Fade Types](UI/Primitives/scroll-fade-types/) | `scroll-fade-types` | — | Toolcraft UI primitive: Scroll Fade Types, from the starter kit's component templates. |
| [Select](UI/Primitives/select/) | `select` | @base-ui/react, @phosphor-icons/react, class-variance-authority | Toolcraft UI primitive: Select, from the starter kit's component templates. |
| [Selection State](UI/Primitives/selection-state/) | `selection-state` | — | Toolcraft UI primitive: Selection State, from the starter kit's component templates. |
| [Separator](UI/Primitives/separator/) | `separator` | @base-ui/react | Toolcraft UI primitive: Separator, from the starter kit's component templates. |
| [Slider](UI/Primitives/slider/) | `slider` | @base-ui/react | Toolcraft UI primitive: Slider, from the starter kit's component templates. |
| [Switch](UI/Primitives/switch/) | `switch` | @base-ui/react | Toolcraft UI primitive: Switch, from the starter kit's component templates. |
| [Textarea](UI/Primitives/textarea/) | `textarea` | class-variance-authority | Toolcraft UI primitive: Textarea, from the starter kit's component templates. |
| [Toggle](UI/Primitives/toggle/) | `toggle` | @base-ui/react, class-variance-authority | Toolcraft UI primitive: Toggle, from the starter kit's component templates. |
| [Toggle Group](UI/Primitives/toggle-group/) | `toggle-group` | @base-ui/react, class-variance-authority | Toolcraft UI primitive: Toggle Group, from the starter kit's component templates. |
| [Tooltip](UI/Primitives/tooltip/) | `tooltip` | @base-ui/react | Toolcraft UI primitive: Tooltip, from the starter kit's component templates. |
| [Use Overflow Title](UI/Primitives/use-overflow-title/) | `use-overflow-title` | @testing-library/react, vitest | Toolcraft UI primitive: Use Overflow Title, from the starter kit's component templates. |
