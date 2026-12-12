"use client";

import Link from "next/link";
import { Button } from "@/registry/ui/button";
import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";
import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@/registry/ui/slider";
import { Progress } from "@/registry/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { Toggle } from "@/registry/ui/toggle";
import { Input } from "@/registry/ui/input";

const showcaseItems: {
  name: string;
  href: string;
  render: () => React.ReactNode;
}[] = [
  {
    name: "Button",
    href: "/docs/components/button",
    render: () => (
      <div className="flex flex-wrap items-center gap-2">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
      </div>
    ),
  },
  {
    name: "Checkbox",
    href: "/docs/components/checkbox",
    render: () => (
      <div className="flex flex-col gap-3">
        <Checkbox defaultChecked>
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Accept terms
        </Checkbox>
        <Checkbox>
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Subscribe to newsletter
        </Checkbox>
      </div>
    ),
  },
  {
    name: "Switch",
    href: "/docs/components/switch",
    render: () => (
      <div className="flex flex-col gap-3">
        <Switch defaultChecked>
          <SwitchTrack>
            <SwitchThumb />
          </SwitchTrack>
          Dark mode
        </Switch>
        <Switch>
          <SwitchTrack>
            <SwitchThumb />
          </SwitchTrack>
          Notifications
        </Switch>
      </div>
    ),
  },
  {
    name: "Slider",
    href: "/docs/components/slider",
    render: () => (
      <Slider defaultValue={[60]} className="w-full">
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    ),
  },
  {
    name: "Tabs",
    href: "/docs/components/tabs",
    render: () => (
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <p className="text-muted-foreground text-sm pt-2">
            Manage your account preferences.
          </p>
        </TabsContent>
        <TabsContent value="settings">
          <p className="text-muted-foreground text-sm pt-2">
            Configure your application settings.
          </p>
        </TabsContent>
      </Tabs>
    ),
  },
  {
    name: "Progress",
    href: "/docs/components/progress",
    render: () => (
      <div className="flex flex-col gap-3 w-full">
        <Progress value={72} />
        <Progress value={40} color="success" />
      </div>
    ),
  },
  {
    name: "Toggle",
    href: "/docs/components/toggle",
    render: () => (
      <div className="flex items-center gap-2">
        <Toggle variant="outline" aria-label="Bold">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
          </svg>
        </Toggle>
        <Toggle variant="outline" aria-label="Italic">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" x2="10" y1="4" y2="4" />
            <line x1="14" x2="5" y1="20" y2="20" />
            <line x1="15" x2="9" y1="4" y2="20" />
          </svg>
        </Toggle>
        <Toggle variant="outline" aria-label="Underline">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 4v6a6 6 0 0 0 12 0V4" />
            <line x1="4" x2="20" y1="20" y2="20" />
          </svg>
        </Toggle>
      </div>
    ),
  },
  {
    name: "Input",
    href: "/docs/components/text-field",
    render: () => <Input placeholder="Type something..." />,
  },
];

export default function ComponentShowcase() {
  return (
    <div className="grid gap-2 overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {showcaseItems.map((item) => (
        <div key={item.name} className="flex flex-col bg-surface no-highlight">
          <div className="flex min-h-30 flex-1 items-center justify-center p-6">
            {item.render()}
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm font-medium">{item.name}</span>
            <Link
              href={item.href}
              className="text-xs font-medium text-primary transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:underline focus-visible:focus-ring rounded-sm no-highlight"
            >
              View docs
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
