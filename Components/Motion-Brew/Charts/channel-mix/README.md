# ChannelMix (`channel-mix`)

A white marketing card: a light gray header with an icon tile, a title and a line of copy, then a white panel that overlaps it with the week's sessions on rolling digits and a row of slim ticks that splits them by channel. When it scrolls into view the ticks rise in a wave from left to right while every number rolls up from zero. Pointing at the bar or a legend chip lights up that channel's ticks, dims the rest, and rolls the headline to the channel's own sessions and change. Under a hairline sits a small table of metrics: a soft pill glides between rows under the pointer, each row's animated icon plays, and its change arrow nudges the way it points, green when the change is good news and red when it is not. The info button explains the numbers in a tooltip, and Details slides its arrow out and back in. Set `header={false}` to drop the gray header band and show just the chart.

- **Category:** Charts
- **Trigger:** in view, then hover and press. Legend chips are buttons that drive the bar from the keyboard, rows are focusable, the info tooltip opens on focus, and the headline announces politely. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/channel-mix
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `channel-mix.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { ChannelMix } from "@/components/channel-mix";

export default function Marketing() {
  return (
    <ChannelMix
      channels={[
        { name: "Organic search", sessions: 21480, change: 3.4 },
        { name: "Social", sessions: 15920, change: 1.2 },
        { name: "Direct", sessions: 10810, change: -0.8 },
      ]}
      metrics={[
        { label: "Cost per signup", value: "$38.25", change: -4.1, higherIsBetter: false, icon: "people" },
        { label: "Return on spend", value: "324%", change: 4.5, icon: "money" },
      ]}
      onDetails={() => router.push("/marketing")}
    />
  );
}
```

## Props

| Prop          | Type                                                        | Default                   |                                                         |
| ------------- | ----------------------------------------------------------- | ------------------------- | ------------------------------------------------------- |
| `title`       | `ReactNode`                                                 | `"Channel insights"`      | Title in the shell                                      |
| `description` | `ReactNode`                                                 | a line of copy            | Under the title                                         |
| `label`       | `string`                                                    | `"Sessions this week"`    | Over the headline number                                |
| `info`        | `string`                                                    | a short explanation       | Shown by the info button                                |
| `channels`    | `{ name; sessions; change; color? }[]`                      | three channels            | Split the tick bar; colors follow a palette by default  |
| `change`      | `number`                                                    | `2.1`                     | Change of all sessions, in percent                      |
| `metrics`     | `{ label; value; change; higherIsBetter?; icon }[]`         | three metrics             | Table rows; icon is people, time or money; set `higherIsBetter: false` for costs and waits |
| `onDetails`   | `() => void`                                                |                           | Shows the Details button                                |
| `locale`      | `string`                                                    | `"en-US"`                 | Number formatting                                       |
| `header`      | `boolean`                                                   | `true`                    | The gray header band with icon, title and copy; `false` leaves just the chart |
| `className`   | `string`                                                    |                           | Placement                                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
