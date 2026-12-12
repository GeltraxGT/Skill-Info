# DeviceTraffic (`device-traffic`)

A white traffic card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the total visitors on rolling digits and a column per device. Each column has a tall gauge in its own color that fills to the device's share of visitors. When the card scrolls into view the gauges fill one after another while the numbers roll up from zero. While live, new visits arrive every few seconds: the total rolls on, a small green "+n" floats up beside the Live chip, the shares drift and the gauges settle to their new levels on a spring. Pointing at a column dims the others, plays its device icon in the gauge's color and swaps its change for the visitor count. Live updates pause when the card is off screen or the tab is hidden. Set `header={false}` to drop the gray header band and show just the chart.

- **Category:** Charts
- **Trigger:** in view, then hover, plus a live timeline. Columns are focusable and describe themselves to screen readers. Reduced motion keeps the numbers current without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/device-traffic
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `device-traffic.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { DeviceTraffic } from "@/components/device-traffic";

export default function Audience() {
  return (
    <DeviceTraffic
      total={237456}
      change={-1.4}
      devices={[
        { name: "Desktop", kind: "desktop", share: 27, change: -3.2 },
        { name: "Tablet", kind: "tablet", share: 12, change: -6.4 },
        { name: "Mobile", kind: "mobile", share: 61, change: 0.8 },
      ]}
      onReport={() => router.push("/audience")}
    />
  );
}
```

## Props

| Prop          | Type                                      | Default                 |                                                        |
| ------------- | ----------------------------------------- | ----------------------- | ------------------------------------------------------ |
| `title`       | `ReactNode`                               | `"Traffic by device"`   | Title in the shell                                     |
| `description` | `ReactNode`                               | a line of copy          | Under the title                                        |
| `label`       | `string`                                  | `"Total visitors"`      | Over the total                                         |
| `total`       | `number`                                  | `237456`                | Visitors at the start                                  |
| `change`      | `number`                                  | `-1.4`                  | Change of the total, in percent                        |
| `devices`     | `{ name; kind; share; change; color? }[]` | desktop, tablet, mobile | kind is desktop, tablet or mobile; shares scale to 100 |
| `live`        | `boolean`                                 | `true`                  | New visits arrive every few seconds                    |
| `interval`    | `number`                                  | `2.6`                   | Seconds between live updates                           |
| `colors`      | `string[]`                                | indigo, sky, mint       | One gauge color per device, unless a device sets its own |
| `onReport`    | `() => void`                              |                         | Shows the Report button                                |
| `locale`      | `string`                                  | `"en-US"`               | Number formatting                                      |
| `header`      | `boolean`                                 | `true`                  | The gray header band with icon, title and copy; `false` leaves just the chart |
| `className`   | `string`                                  |                         | Placement                                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
