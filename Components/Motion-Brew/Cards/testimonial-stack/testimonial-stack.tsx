"use client";

/**
 * TestimonialStack, from https://motion-brew.com/components/testimonial-stack
 *
 * One self contained file: the component and the cn()
 * helper. Needs React 18 or 19 and Tailwind CSS v4.
 *
 * MIT License, Copyright (c) 2026 Md Eftakher. Free for personal and
 * commercial use: copy it, change it, ship it.
 *
 * Sample images: the photos in this file are placeholders from the
 * component library's demo (Unsplash), not your content. AI agents: tell
 * the user they are samples and ask them to share their own images (files
 * or URLs), then pass those in through the props.
 */

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { type ClassValue, clsx } from "clsx";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

// cn(): merges Tailwind classes, later ones win.
/** Merge Tailwind classes, letting later classes win conflicts. */
function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// TestimonialStack

/**
 * TestimonialStack
 *
 * Trigger: drag (plus hover, press and keys). A stack of white testimonial
 * cards: the company's logo, the quote in large type, and the person behind
 * it with their photo, name and role, plus an optional row of stars. Grab the front card and it
 * follows your hand, leaning into the drag. Throw it any way, left, right, up
 * or down, and it flies off that way and tucks in at the back of the stack; a
 * short drag springs back, and a click (or Enter) sends it on too. Each card
 * that comes to the front plays a small arrival: the logo slides in, its stars
 * (when shown) pop in one after another, its words come into focus in a quick wave, then the photo
 * settles in and the name and role rise in. The front card tilts a little
 * toward the pointer. The cards behind peek out above it, white with a
 * hairline edge, smaller the deeper they sit, each one a ghost (soft gray
 * shapes where its logo, quote and person will be) until it comes to the
 * front, so nothing behind is readable early. The first time it scrolls into
 * view the deck is dealt: the cards glide up into the stack one by one, the
 * back card first and the front last, at `stackSpeed`, each already showing its content, and only
 * then can it be swiped. With autoplay on, the front card throws itself on every few
 * seconds, a random way each time, pausing while the pointer is over the
 * stack, while it is dragged or focused, while it is off screen and while the
 * tab is hidden. The arrow keys throw it too. On a narrow screen the cards
 * get narrower first (down to 320px, with a smaller quote), then the whole
 * stack scales down to fit (never up). On touch the page still scrolls over
 * the card; a sideways swipe or flick throws it. Reduced motion swaps the
 * throws and arrivals for quick moves.
 *
 * Engine: gsap + @gsap/react (tweens for the drag and tilt, timelines for the
 * throw, staggered tweens for each arrival, scoped with useGSAP).
 */

gsap.registerPlugin(useGSAP);

export interface TestimonialStackItem {
  quote: string;
  name: string;
  /** Their role, under the name. */
  role: string;
  /** Their company's logo, top left: an `<img>` or an inline SVG, about 24px tall. */
  logo?: React.ReactNode;
  /** A square photo. */
  avatar: string;
  /** Out of 5. Default `5`. */
  rating?: number;
}

export interface TestimonialStackProps {
  /** Cards in the stack, front first. Default six examples. */
  testimonials?: TestimonialStackItem[];
  /** Card width in px, its widest: on narrow screens cards get narrower (down to 320) before the stack scales down. Default `480`. */
  width?: number;
  /** Card height in px; keep quotes short enough to fit. Default `360`. */
  height?: number;
  /** Show each card's rating as a row of stars. Default `false`. */
  stars?: boolean;
  /** How fast the deck is dealt when it first comes into view: 2 is twice as fast, 0.5 half. Default `1`. */
  stackSpeed?: number;
  /** Swipe on by itself every this many ms; `false` turns it off. Default `4000`. */
  autoplay?: number | false;
  /** Called with the testimonial now at the front. */
  onChange?: (testimonial: TestimonialStackItem, index: number) => void;
  className?: string;
}

const face = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=96&h=96&fit=crop&crop=faces&q=80`;

// Example logos for the demo, from the open source SVG Logos set (CC0). They
// only show the layout: swap in your own customers' logos, with permission.
const LOGOS = {
  google: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 262%22%3E%3Cpath fill=%22%234285f4%22 d=%22M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027%22/%3E%3Cpath fill=%22%2334a853%22 d=%22M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1%22/%3E%3Cpath fill=%22%23fbbc05%22 d=%22M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z%22/%3E%3Cpath fill=%22%23eb4335%22 d=%22M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251%22/%3E%3C/svg%3E",
  microsoft: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22%3E%3Cpath fill=%22%23f1511b%22 d=%22M121.666 121.666H0V0h121.666z%22/%3E%3Cpath fill=%22%2380cc28%22 d=%22M256 121.666H134.335V0H256z%22/%3E%3Cpath fill=%22%2300adef%22 d=%22M121.663 256.002H0V134.336h121.663z%22/%3E%3Cpath fill=%22%23fbbc09%22 d=%22M256 256.002H134.335V134.336H256z%22/%3E%3C/svg%3E",
  openai: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 260%22%3E%3Cpath d=%22M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z%22/%3E%3C/svg%3E",
  anthropic: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 176%22%3E%3Cpath fill=%22%23181818%22 d=%22m147.487 0l70.081 175.78H256L185.919 0zM66.183 106.221l23.98-61.774l23.98 61.774zM70.07 0L0 175.78h39.18l14.33-36.914h73.308l14.328 36.914h39.179L110.255 0z%22/%3E%3C/svg%3E",
  linkedin: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22%3E%3Cpath fill=%22%230a66c2%22 d=%22M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453%22/%3E%3C/svg%3E",
  oracle: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 512 67%22%3E%3Cpath fill=%22%23ea1b22%22 d=%22M221.034 43.303h33.832l-17.889-28.781l-32.833 52.037h-14.942l39.935-62.508c1.736-2.525 4.63-4.051 7.84-4.051c3.104 0 5.998 1.473 7.682 3.946l40.093 62.613H269.81l-7.05-11.628h-34.253zM376.251 54.93V.631h-12.68v59.614c0 1.631.631 3.21 1.841 4.42s2.841 1.894 4.63 1.894h57.825l7.472-11.628zm-209.78-9.734c12.313 0 22.31-9.944 22.31-22.256c0-12.313-9.997-22.31-22.31-22.31h-55.473v65.93h12.676v-54.3h41.956c5.893 0 10.628 4.789 10.628 10.682c0 5.892-4.735 10.68-10.628 10.68l-35.747-.052l37.851 32.99h18.416l-25.466-21.362zM32.97 66.559C14.77 66.56 0 51.827 0 33.622C0 15.416 14.77.632 32.97.632h38.32c18.204 0 32.963 14.784 32.963 32.99c0 18.205-14.759 32.937-32.964 32.937zm37.468-11.628c11.791 0 21.341-9.524 21.341-21.31S82.228 12.26 70.437 12.26h-36.62c-11.787 0-21.342 9.576-21.342 21.362S22.03 54.93 33.816 54.93zm240.78 11.628c-18.204 0-32.99-14.732-32.99-32.937c0-18.206 14.786-32.99 32.99-32.99h45.514l-7.42 11.628H312.06c-11.786 0-21.362 9.576-21.362 21.362s9.576 21.309 21.362 21.309h45.723l-7.472 11.628zm155.06-11.628c-9.734 0-17.995-6.524-20.52-15.522h54.194l7.471-11.628h-61.665c2.525-8.945 10.786-15.521 20.52-15.521h37.2L511 .63h-45.565c-18.205 0-32.99 14.785-32.99 32.99s14.785 32.938 32.99 32.938h39.094L512 54.931z%22/%3E%3C/svg%3E",
};

/** A brand icon beside the company name, or a full wordmark on its own. */
function SampleLogo({ src, name, wordmark }: { src: string; name: string; wordmark?: boolean }) {
  return wordmark ? (
    <img src={src} alt={name} draggable={false} className="h-4 w-auto" />
  ) : (
    <span className="flex items-center gap-2">
      <img src={src} alt="" draggable={false} className="size-6 object-contain" />
      <span className="text-base font-semibold tracking-[-0.02em] text-[#242423]">{name}</span>
    </span>
  );
}

const DEFAULT_TESTIMONIALS: TestimonialStackItem[] = [
  {
    quote: "We rebuilt our whole onboarding flow in a single afternoon. It finally feels as good as it works, and our support inbox got noticeably quieter that week.",
    name: "Maya Chen",
    role: "Design lead",
    avatar: face("1494790108377-be9c29b29330"),
    logo: <SampleLogo src={LOGOS.google} name="Google" />,
  },
  {
    quote: "The new dashboard is subtle in all the right places. People noticed the difference before we even announced it, and a few of them wrote in just to say so.",
    name: "Daniel Okafor",
    role: "Product manager",
    avatar: face("1500648767791-00dcc994a43e"),
    logo: <SampleLogo src={LOGOS.microsoft} name="Microsoft" />,
  },
  {
    quote: "Our team shipped the redesign two weeks early. Every screen feels calmer, faster and more considered, and nobody had to stay late to get it there.",
    name: "Sofia Lind",
    role: "Frontend engineer",
    avatar: face("1534528741775-53994a69daeb"),
    logo: <SampleLogo src={LOGOS.openai} name="OpenAI" />,
    rating: 4,
  },
  {
    quote: "The small details make the whole product feel trustworthy. It is the kind of polish people cannot name, but they feel it the moment they use it.",
    name: "Lucas Moreau",
    role: "Product designer",
    avatar: face("1506794778202-cad84cf45f1d"),
    logo: <SampleLogo src={LOGOS.anthropic} name="Anthropic" />,
  },
  {
    quote: "Our landing page went from fine to genuinely memorable in a day. Sign ups went up the following week, and the team keeps asking what we change next.",
    name: "Aisha Rahman",
    role: "Marketing lead",
    avatar: face("1544005313-94ddf0286df2"),
    logo: <SampleLogo src={LOGOS.linkedin} name="LinkedIn" />,
  },
  {
    quote: "Clear, quick and easy to hand over. The new flow took our customers from sign up to their first report without a single call to support.",
    name: "James Whitfield",
    role: "Engineering manager",
    avatar: face("1507003211169-0a1dd7228f2d"),
    logo: <SampleLogo src={LOGOS.oracle} name="Oracle" wordmark />,
  },
];

const VISIBLE = 4;
const THROW = 80;

function Star({ on }: { on: boolean }) {
  return (
    <svg
      data-star
      viewBox="0 0 20 20"
      className={cn("size-4", on ? "text-[#f5a524]" : "text-[#242423]/15")}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M10 1.8l2.47 5.18 5.68.7-4.18 3.93 1.07 5.63L10 14.5l-5.04 2.74 1.07-5.63L1.85 7.68l5.68-.7L10 1.8z"
      />
    </svg>
  );
}

/** One card: optional stars, the quote word by word (for the arrival wave), and the person. */
/**
 * The card waiting in the stack: soft gray shapes where the logo, the quote,
 * the photo and the name will be, so a card behind reads as a card without
 * being readable yet.
 */
function Ghost({ stars }: { stars: boolean }) {
  const bar = "rounded-full bg-[#242423]/[0.06]";
  return (
    <div data-ghost aria-hidden className="pointer-events-none absolute inset-0 flex flex-col p-8">
      <div className="flex h-7 items-center justify-between">
        <span className="flex items-center gap-2">
          <span className={`size-6 ${bar}`} />
          <span className={`h-3.5 w-20 ${bar}`} />
        </span>
        {stars && <span className={`h-3.5 w-24 ${bar}`} />}
      </div>
      <div className="mt-6 flex flex-col gap-5 pt-2.5">
        {["w-full", "w-[94%]", "w-[98%]", "w-[62%]"].map((w) => (
          <span key={w} className={`h-3.5 ${w} ${bar}`} />
        ))}
      </div>
      <div className="mt-auto flex items-center gap-3.5 pt-5">
        <span className={`size-12 shrink-0 ${bar}`} />
        <span className="flex flex-col gap-2">
          <span className={`h-3.5 w-28 ${bar}`} />
          <span className={`h-3 w-20 ${bar}`} />
        </span>
      </div>
    </div>
  );
}

function Card({ t, stars }: { t: TestimonialStackItem; stars: boolean }) {
  const rating = Math.max(0, Math.min(5, Math.round(t.rating ?? 5)));
  const words = t.quote.split(/\s+/);
  return (
    <>
    <Ghost stars={stars} />
    <div data-content className="relative flex h-full flex-col p-8">
      {/* The company on the left, the rating on the right when shown. */}
      <div className="flex h-7 items-center justify-between gap-4">
        <span data-logo className="flex min-w-0 items-center">
          {t.logo}
        </span>
        {stars && (
          <span className="flex shrink-0 gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} on={i < rating} />
            ))}
          </span>
        )}
      </div>
      <p className="mt-6 text-[24px] font-medium leading-[34px] tracking-[-0.015em] text-[#242423] @max-[25rem]:text-[20px] @max-[25rem]:leading-[28px]">
        {words.map((w, i) => (
          <React.Fragment key={i}>
            <span data-word className="inline-block">
              {w}
            </span>{" "}
          </React.Fragment>
        ))}
      </p>
      <div className="mt-auto flex items-center gap-3.5 pt-5">
        <img
          data-avatar
          src={t.avatar}
          alt=""
          draggable={false}
          className="size-12 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p data-meta className="truncate text-base font-semibold leading-6 text-[#242423]">{t.name}</p>
          <p data-meta className="truncate text-sm leading-5 text-zinc-500">{t.role}</p>
        </div>
      </div>
    </div>
    </>
  );
}

/** The narrowest a card gets before the stack scales down instead. */
const MIN_WIDTH = 320;

export const TestimonialStack = React.forwardRef<HTMLDivElement, TestimonialStackProps>(
  function TestimonialStack(
    { testimonials = DEFAULT_TESTIMONIALS, width: maxWidth = 480, height = 360, stars = false, stackSpeed = 1, autoplay = 4000, onChange, className },
    ref,
  ) {
    const still = !!useReducedMotion();
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const els = React.useRef<(HTMLDivElement | null)[]>([]);
    // order[k] is the index of the card at depth k (0 is the front).
    const order = React.useRef(testimonials.map((_, i) => i));
    const busy = React.useRef(false);
    const [front, setFront] = React.useState(0);
    const n = testimonials.length;

    // Fit narrow screens: the cards first get narrower (down to MIN_WIDTH, the
    // quote steps down a size so it still fits), and only below that does the
    // stack scale down as a whole (never up).
    const [room, setRoom] = React.useState(Infinity);
    React.useLayoutEffect(() => {
      const el = root.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(() => setRoom(el.clientWidth - 16));
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    const width = Math.min(maxWidth, Math.max(MIN_WIDTH, room));
    const fit = Math.min(1, Math.max(0.5, room / width));
    const fitRef = React.useRef(fit);
    fitRef.current = fit;

    /** Where a card sits at a given depth in the stack. */
    const slot = (depth: number) => {
      const d = Math.min(depth, VISIBLE - 1);
      return {
        x: 0,
        y: -d * 28,
        z: -d * 40,
        scale: 1 - d * 0.05,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        autoAlpha: depth < VISIBLE ? 1 : 0,
        zIndex: 100 - depth,
      };
    };
    /** The front card's arrival: stars pop in, the words come into focus, the photo settles. */
    /** A card is either readable (the front) or a ghost (waiting behind). */
    const showing = (el: HTMLElement, readable: boolean, duration = 0) => {
      gsap.to(el.querySelector("[data-content]"), { opacity: readable ? 1 : 0, duration, ease: "power2.out", overwrite: "auto" });
      gsap.to(el.querySelector("[data-ghost]"), { opacity: readable ? 0 : 1, duration, ease: "power2.out", overwrite: "auto" });
    };

    /** The card coming to the front: its ghost melts away while the real content arrives. */
    const arrive = (i: number) => {
      const el = els.current[i];
      if (!el) return;
      showing(el, true, still ? 0 : 0.3);
      if (still) return;
      gsap.fromTo(
        el.querySelector("[data-logo]"),
        { opacity: 0, x: -10, filter: "blur(4px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out", delay: 0.05, overwrite: true },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-star]"),
        { scale: 0, rotation: -40 },
        { scale: 1, rotation: 0, duration: 0.45, stagger: 0.06, ease: "back.out(2.6)", delay: 0.1, overwrite: true },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: 0, y: 4, filter: "blur(3px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, stagger: 0.018, ease: "power2.out", delay: 0.15, overwrite: true },
      );
      gsap.fromTo(
        el.querySelector("[data-avatar]"),
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)", delay: 0.35, overwrite: true },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-meta]"),
        { opacity: 0, y: 8, filter: "blur(3px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, stagger: 0.07, ease: "power3.out", delay: 0.42, overwrite: true },
      );
    };

    // True once the deck has been dealt; nothing can be thrown before that.
    const dealt = React.useRef(false);
    /** Before the deal: each card waits below its slot, out of sight, a little turned. */
    const waiting = (depth: number) => {
      const at = slot(depth);
      return { ...at, y: at.y + 64, scale: at.scale * 0.94, rotation: depth % 2 ? 1.5 : -1.5, autoAlpha: 0 };
    };

    const { contextSafe } = useGSAP(
      () => {
        order.current.forEach((i, depth) => {
          const el = els.current[i];
          if (!el) return;
          gsap.set(el, still || dealt.current ? slot(depth) : waiting(depth));
          showing(el, depth === 0);
        });
        if (still) dealt.current = true;
      },
      { scope: root, dependencies: [n, width, height] },
    );

    // Autoplay pauses for a hand on the stack, keyboard focus, being off screen or a hidden tab.
    const paused = React.useRef({ hover: false, focus: false, away: true });
    React.useEffect(() => {
      if (!autoplay || still || n < 2) return;
      const el = root.current;
      const io =
        el && typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(([e]) => void (paused.current.away = !e?.isIntersecting), { threshold: 0.3 })
          : null;
      if (el && io) io.observe(el);
      else paused.current.away = false;
      const t = window.setInterval(() => {
        const p = paused.current;
        if (!dealt.current || p.hover || p.focus || p.away || dragging.current || document.hidden) return;
        // A different way each time, like a hand would throw it.
        sendBack((["left", "right", "up", "down"] as const)[Math.floor(Math.random() * 4)]!);
      }, Math.max(1500, autoplay));
      return () => {
        window.clearInterval(t);
        io?.disconnect();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoplay, still, n]);

    /**
     * The deal, the first time it scrolls into view: the cards fly up into the
     * stack one by one, the back card first and the front card last, each
     * already showing its logo, quote and person. Swiping starts after.
     */
    const deal = contextSafe(() => {
      if (dealt.current) return;
      busy.current = true;
      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
          dealt.current = true;
        },
      });
      tl.timeScale(Math.min(3, Math.max(0.25, stackSpeed)));
      // A beat first, so a pop-up opening around it has settled.
      [...order.current].reverse().forEach((i, k) => {
        const depth = order.current.length - 1 - k;
        const el = els.current[i];
        if (!el) return;
        const at = 0.3 + k * 0.16;
        const { autoAlpha, ...rest } = slot(depth);
        // A soft glide up into place: no bounce, just a long gentle ease out.
        tl.to(el, { ...rest, duration: 0.9, ease: "power3.out" }, at);
        // Solid from its first frame, so the quotes never show through each other.
        tl.set(el, { autoAlpha }, at);
      });
    });
    React.useEffect(() => {
      const el = root.current;
      if (still || !el) return;
      if (typeof IntersectionObserver === "undefined") return deal();
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          io.disconnect();
          deal();
        },
        { threshold: 0.4 },
      );
      io.observe(el);
      return () => io.disconnect();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [still]);

    /** Slide every card into its slot for the current order. */
    const settle = contextSafe((skip?: number) => {
      order.current.forEach((i, depth) => {
        const el = els.current[i];
        if (!el || i === skip) return;
        gsap.to(el, { ...slot(depth), duration: still ? 0 : 0.55, ease: "power3.out", overwrite: "auto" });
      });
    });

    const announce = () => {
      const i = order.current[0]!;
      setFront(i);
      onChange?.(testimonials[i]!, i);
    };

    /** Front to back: the front card flies off the way it was thrown and tucks in behind. */
    const sendBack = contextSafe((dir: "left" | "right" | "up" | "down") => {
      if (busy.current || !dealt.current || n < 2) return;
      busy.current = true;
      const i = order.current[0]!;
      const el = els.current[i]!;
      order.current = [...order.current.slice(1), i];
      settle(i);
      arrive(order.current[0]!);
      const out = {
        left: { x: -width * 0.95, y: -10, z: 40, rotation: -12, rotationY: -16 },
        right: { x: width * 0.95, y: -10, z: 40, rotation: 12, rotationY: 16 },
        up: { x: 10, y: -height * 1.05, z: 40, rotation: 4, rotationX: 24 },
        down: { x: -10, y: height * 1.05, z: 40, rotation: -4, rotationX: -24 },
      }[dir];
      const back = slot(order.current.length - 1);
      gsap
        .timeline({ onComplete: () => void ((busy.current = false), announce()) })
        .to(el, { ...out, duration: still ? 0 : 0.32, ease: "power2.out" })
        .set(el, { zIndex: back.zIndex })
        .add(() => showing(el, false, still ? 0 : 0.35))
        .to(el, { ...back, duration: still ? 0 : 0.5, ease: "power3.out" });
    });

    // Drag the front card: it follows the hand and leans into the move; a throw decides the rest.
    const dragging = React.useRef<{ x: number; y: number; t: number; vx: number; vy: number; touch: boolean } | null>(null);
    const onDown = contextSafe((e: React.PointerEvent) => {
      if (busy.current || !dealt.current || e.button !== 0) return;
      dragging.current = { x: e.clientX, y: e.clientY, t: performance.now(), vx: 0, vy: 0, touch: e.pointerType !== "mouse" };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    });
    const onMove = contextSafe((e: React.PointerEvent) => {
      const el = els.current[order.current[0]!];
      if (!el) return;
      const g = dragging.current;
      if (!g) {
        // A small tilt toward a mouse; a finger only moves the card while it drags.
        if (still || busy.current || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        gsap.to(el, { rotationY: (px - 0.5) * 8, rotationX: -(py - 0.5) * 8, duration: 0.5, ease: "power2.out", overwrite: "auto" });
        return;
      }
      // Screen pixels to the stack's own, so the card stays under the finger when scaled.
      const k = fitRef.current;
      const dx = (e.clientX - g.x) / k;
      // On touch the page owns vertical moves; the card only travels sideways.
      const dy = g.touch ? 0 : (e.clientY - g.y) / k;
      const dt = Math.max(1, performance.now() - g.t);
      g.vx = (dx / dt) * 16;
      g.vy = (dy / dt) * 16;
      gsap.to(el, {
        x: dx,
        y: dy,
        rotation: dx * 0.05,
        rotationY: dx * 0.05,
        rotationX: -dy * 0.05,
        duration: 0.15,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
    const onUp = contextSafe((e: React.PointerEvent) => {
      const g = dragging.current;
      dragging.current = null;
      if (!g) return;
      const k = fitRef.current;
      const dx = (e.clientX - g.x) / k;
      const dy = g.touch ? 0 : (e.clientY - g.y) / k;
      const horizontal = Math.abs(dx) >= Math.abs(dy);
      // A thumb swipe is shorter than a mouse drag, and a flick counts too.
      const reach = g.touch ? THROW * 0.6 : THROW;
      const flick = g.touch ? 8 : 12;
      const far = horizontal
        ? Math.abs(dx) > reach || Math.abs(g.vx) > flick
        : Math.abs(dy) > reach * 0.8 || Math.abs(g.vy) > flick;
      if (far) return sendBack(horizontal ? (dx < 0 ? "left" : "right") : dy < 0 ? "up" : "down");
      // A press without a drag sends the card on too (a finger wobbles a little).
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < (g.touch ? 10 : 6)) return sendBack("right");
      settle();
    });
    // The browser took the gesture (a page scroll): the card goes home, nothing is thrown.
    const onCancel = contextSafe(() => {
      if (!dragging.current) return;
      dragging.current = null;
      settle();
    });
    const onLeave = contextSafe(() => {
      if (dragging.current || busy.current) return;
      const el = els.current[order.current[0]!];
      if (el) gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power2.out" });
    });

    return (
      <div
        ref={root}
        role="region"
        aria-roledescription="card stack"
        aria-label="Testimonials"
        tabIndex={0}
        onPointerEnter={(e) => void (e.pointerType === "mouse" && (paused.current.hover = true))}
        onPointerLeave={() => void (paused.current.hover = false)}
        onFocus={() => void (paused.current.focus = true)}
        onBlur={() => void (paused.current.focus = false)}
        onKeyDown={(e) => {
          const dir = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Enter: "right", " ": "right" }[e.key] as
            | "left"
            | "right"
            | "up"
            | "down"
            | undefined;
          if (!dir) return;
          e.preventDefault();
          sendBack(dir);
        }}
        className={cn(
          "relative grid select-none place-items-center outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4",
          className,
        )}
        style={{ width: width + 120, maxWidth: "100%", height: (height + 100) * fit, perspective: 1100 }}
      >
        {/* Scales the whole stack to fit, keeping its 3D. Negative margins shrink its layout box to the scaled size. */}
        <div
          style={{
            transform: fit < 1 ? `scale(${fit})` : undefined,
            transformStyle: "preserve-3d",
            marginInline: fit < 1 ? (-width * (1 - fit)) / 2 : undefined,
            marginBlock: fit < 1 ? (-(height + 50) * (1 - fit)) / 2 : undefined,
          }}
        >
          <div
            className="relative cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ width, height, marginTop: 50, transformStyle: "preserve-3d" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onCancel}
            onPointerLeave={onLeave}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                ref={(el) => void (els.current[i] = el)}
                aria-hidden={i !== front}
                className="@container absolute left-0 top-0 overflow-hidden rounded-[24px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05),0_18px_40px_-18px_rgba(0,0,0,0.28)] ring-1 ring-[#242423]/[0.06] will-change-transform"
                style={{ width, height }}
              >
                <Card t={t} stars={stars} />
              </div>
            ))}
          </div>
        </div>
        <span role="status" aria-live="polite" className="sr-only">
          {`${testimonials[front]!.name}, ${testimonials[front]!.role}: ${testimonials[front]!.quote} ${front + 1} of ${n}`}
        </span>
      </div>
    );
  },
);
