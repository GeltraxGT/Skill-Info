"use client";

import { memo } from "react";
import { THEME_BUILDER_CONTENT_ID } from "../constants";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/registry/ui/card";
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
import { Input } from "@/registry/ui/text-field";
import { Progress } from "@/registry/ui/progress";
import { Meter, MeterTrack, MeterIndicator } from "@/registry/ui/meter";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";
import { Separator } from "@/registry/ui/separator";
import { User, Check, AlertTriangle, XCircle } from "lucide-react";

export const PreviewContainer = memo(function PreviewContainer() {
  return (
    <div
      id={THEME_BUILDER_CONTENT_ID}
      className="@container/preview w-full font-sans pb-24 space-y-12 @2xl/preview:space-y-16"
    >
      {/* Zone 1: Primary showcase */}
      <div className="grid gap-5 @md/preview:grid-cols-2 @3xl/preview:grid-cols-3">
        <AuthCard />
        <ControlsCard />
        <FormCard />
      </div>

      {/* Zone 2: Feature spotlight */}
      <div className="grid gap-5 @md/preview:grid-cols-2">
        <ButtonShowcase />
        <DashboardCard />
      </div>

      {/* Zone 3: Semantic colors */}
      <div className="grid gap-4 @sm/preview:grid-cols-3">
        <SuccessCard />
        <WarningCard />
        <DestructiveCard />
      </div>
    </div>
  );
});

// ── Zone 1 Vignettes ─────────────────────────────────────────────────────────

function AuthCard() {
  return (
    <Card variant="elevated" className="p-6">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/5">
          <User className="size-5 text-primary" />
        </div>
        <CardHeader className="items-center">
          <CardTitle className="text-lg font-semibold">
            Create an account
          </CardTitle>
          <CardDescription>Start your free trial today.</CardDescription>
        </CardHeader>
        <div className="flex w-full flex-col gap-2.5">
          <Button className="w-full">Get Started</Button>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs font-medium uppercase text-muted-foreground">
              Or
            </span>
            <Separator className="flex-1" />
          </div>
          <Button variant="outline" className="w-full gap-2">
            <svg className="size-4" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>
        </div>
      </div>
    </Card>
  );
}

function ControlsCard() {
  return (
    <Card className="p-5">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Preferences</CardTitle>
        <CardDescription>Customize your experience.</CardDescription>
      </CardHeader>
      <CardContent className="gap-5 pt-1">
        {/* Checkbox + Switch row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Checkbox defaultChecked>
              <CheckboxControl>
                <CheckboxIndicator />
              </CheckboxControl>
            </Checkbox>
            <span className="text-sm">Email digest</span>
          </div>
          <Switch defaultChecked>
            <SwitchTrack>
              <SwitchThumb />
            </SwitchTrack>
          </Switch>
        </div>

        {/* Radio group */}
        <div className="space-y-2">
          <span className="text-sm font-medium">Frequency</span>
          <RadioGroup defaultValue="weekly">
            <div className="flex gap-4">
              <label className="flex items-center gap-1.5 text-sm">
                <RadioGroupItem value="daily" />
                Daily
              </label>
              <label className="flex items-center gap-1.5 text-sm">
                <RadioGroupItem value="weekly" />
                Weekly
              </label>
              <label className="flex items-center gap-1.5 text-sm">
                <RadioGroupItem value="monthly" />
                Monthly
              </label>
            </div>
          </RadioGroup>
        </div>

        {/* Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Volume</span>
            <span className="text-sm tabular-nums text-muted-foreground">
              72%
            </span>
          </div>
          <Slider defaultValue={[72]} min={0} max={100}>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb />
              </SliderTrack>
            </SliderControl>
          </Slider>
        </div>
      </CardContent>
    </Card>
  );
}

function FormCard() {
  return (
    <Card className="p-5">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Contact</CardTitle>
        <CardDescription>Send us a message.</CardDescription>
      </CardHeader>
      <CardContent className="gap-3 pt-1">
        <div className="space-y-1">
          <label className="text-sm font-medium">
            Email <span className="text-destructive">*</span>
          </label>
          <Input placeholder="you@example.com" />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">
            Department <span className="text-destructive">*</span>
          </label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select one" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="support">Support</SelectItem>
              <SelectItem value="billing">Billing</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Message</label>
          <Input placeholder="How can we help?" />
        </div>
      </CardContent>
      <CardFooter className="pt-1">
        <Button size="sm" className="ml-auto">
          Send
        </Button>
      </CardFooter>
    </Card>
  );
}

// ── Zone 2 Vignettes ─────────────────────────────────────────────────────────

function ButtonShowcase() {
  return (
    <Card className="p-5">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Buttons</CardTitle>
        <CardDescription>All variant styles.</CardDescription>
      </CardHeader>
      <CardContent className="gap-4 pt-1">
        <div className="grid grid-cols-3 gap-x-2.5 gap-y-2">
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="destructive">
            Destructive
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
          <Button size="sm" variant="link">
            Link
          </Button>
        </div>
        <Separator />
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Deployment</span>
            <span className="text-xs tabular-nums text-muted-foreground">
              78%
            </span>
          </div>
          <Progress value={78} />
        </div>
      </CardContent>
    </Card>
  );
}

function DashboardCard() {
  return (
    <Card className="p-5">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <CardTitle className="text-lg font-semibold">Overview</CardTitle>
          <CardDescription>Activity this week.</CardDescription>
        </div>
        <div className="flex -space-x-2">
          {["bg-primary", "bg-info", "bg-success", "bg-warning"].map(
            (bg, i) => (
              <div
                key={i}
                className={`flex size-7 items-center justify-center rounded-full ${bg} ring-2 ring-background`}
              >
                <span className="text-[10px] font-medium text-white select-none">
                  {["A", "B", "C", "D"][i]}
                </span>
              </div>
            ),
          )}
          <div className="flex size-7 items-center justify-center rounded-full bg-surface-secondary ring-2 ring-background">
            <span className="text-[10px] font-medium text-muted-foreground select-none">
              +3
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="gap-4 pt-1">
        <Tabs defaultValue="7d">
          <TabsList>
            <TabsTrigger value="1d">1D</TabsTrigger>
            <TabsTrigger value="7d">7D</TabsTrigger>
            <TabsTrigger value="1m">1M</TabsTrigger>
            <TabsTrigger value="1y">1Y</TabsTrigger>
          </TabsList>
        </Tabs>
        {/* Skeleton chart wireframe */}
        <div className="space-y-2.5">
          <div className="flex items-end gap-2 h-20">
            <div className="flex-1 rounded-sm bg-primary/15 h-[45%]" />
            <div className="flex-1 rounded-sm bg-primary/15 h-[65%]" />
            <div className="flex-1 rounded-sm bg-primary/15 h-[40%]" />
            <div className="flex-1 rounded-sm bg-primary/25 h-[85%]" />
            <div className="flex-1 rounded-sm bg-primary/15 h-[55%]" />
            <div className="flex-1 rounded-sm bg-primary/15 h-[70%]" />
            <div className="flex-1 rounded-sm bg-primary/10 h-[30%]" />
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
        {/* Skeleton list rows */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-24 rounded-full bg-muted/50" />
            <div className="h-2.5 flex-1 rounded-full bg-muted/30" />
            <div className="h-2.5 w-10 rounded-full bg-muted/40" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-16 rounded-full bg-muted/50" />
            <div className="h-2.5 flex-1 rounded-full bg-muted/30" />
            <div className="h-2.5 w-14 rounded-full bg-muted/40" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Zone 3 Vignettes ─────────────────────────────────────────────────────────

function SuccessCard() {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success/15">
          <Check className="size-3.5 text-success" />
        </div>
        <span className="text-sm font-medium truncate">Complete</span>
      </div>
      <div className="pt-2">
        <Progress value={100} color="success" />
      </div>
      <span className="inline-flex w-fit items-center rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-medium text-success mt-1">
        All systems go
      </span>
    </Card>
  );
}

function WarningCard() {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-warning/15">
          <AlertTriangle className="size-3.5 text-warning" />
        </div>
        <span className="text-sm font-medium truncate">Attention</span>
      </div>
      <div className="pt-2">
        <Meter value={85} min={0} max={100}>
          <MeterTrack color="warning">
            <MeterIndicator color="warning" />
          </MeterTrack>
        </Meter>
      </div>
      <span className="inline-flex w-fit items-center rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-medium text-warning mt-1">
        85% capacity
      </span>
    </Card>
  );
}

function DestructiveCard() {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-destructive/15">
          <XCircle className="size-3.5 text-destructive" />
        </div>
        <span className="text-sm font-medium truncate">Error</span>
      </div>
      <div className="flex gap-2 pt-3">
        <Button variant="destructive" size="xs" className="flex-1">
          Delete
        </Button>
        <Button variant="outline" size="xs" className="flex-1">
          Cancel
        </Button>
      </div>
      <span className="inline-flex w-fit items-center rounded-full bg-destructive/15 px-2 py-0.5 text-[11px] font-medium text-destructive mt-1">
        Action required
      </span>
    </Card>
  );
}
