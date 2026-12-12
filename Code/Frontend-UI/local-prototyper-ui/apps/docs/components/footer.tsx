"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Github, Sun, Moon } from "lucide-react";
import { LogoIconMark } from "@/components/logo";
import { withViewTransition } from "@/lib/view-transition";

const footerLinks = [
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Components", href: "/docs/components/button" },
      { label: "Gallery", href: "/gallery" },
      { label: "Design", href: "/design" },
    ],
  },
  {
    heading: "Compose",
    links: [
      { label: "Documentation", href: "/docs/compose" },
      { label: "Playground", href: "/compose/playground" },
      { label: "Catalog Explorer", href: "/compose/catalog" },
      { label: "API Reference", href: "/docs/compose/api-reference" },
    ],
  },
  {
    heading: "For AI Agents",
    links: [
      { label: "MCP Server", href: "/docs/for-agents/mcp-server" },
      { label: "llms.txt", href: "/docs/for-agents/llms-txt" },
      { label: "Skills", href: "/skills" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Installation", href: "/docs/installation" },
      { label: "Theming", href: "/docs/theming" },
      { label: "Design Principles", href: "/docs/design-principles" },
      {
        label: "GitHub",
        href: "https://github.com/PrototyperAI/prototyper-ui",
        external: true,
      },
    ],
  },
];

export function Footer() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-sm text-foreground no-highlight focus-visible:focus-ring"
            >
              <LogoIconMark className="size-4" />
              <span className="font-pixel text-sm tracking-tight">
                Prototyper UI
              </span>
            </Link>
            <p className="max-w-[240px] text-[13px] leading-relaxed text-muted-foreground">
              Beautiful, accessible components built on Base UI. Copy-paste into
              your project.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.heading} className="flex flex-col gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                {group.heading}
              </span>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] text-foreground/70 transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:text-foreground no-highlight"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[13px] text-foreground/70 transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:text-foreground no-highlight"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex items-center justify-between border-t border-border pt-5">
          <span className="text-xs text-muted-foreground">
            by the{" "}
            <a
              href="https://prototyper.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:decoration-muted-foreground"
            >
              Prototyper
            </a>{" "}
            team
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() =>
                withViewTransition(() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark"),
                )
              }
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth motion-reduce:transition-none motion-safe:active:scale-[0.97] hover-only:hover:bg-accent hover-only:hover:text-foreground focus-visible:focus-ring no-highlight"
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`
                  : "Toggle theme"
              }
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Moon className="size-3.5" />
                ) : (
                  <Sun className="size-3.5" />
                )
              ) : (
                <span className="size-3.5" />
              )}
            </button>
            <a
              href="https://github.com/PrototyperAI/prototyper-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth motion-reduce:transition-none motion-safe:active:scale-[0.97] hover-only:hover:bg-accent hover-only:hover:text-foreground focus-visible:focus-ring no-highlight"
              aria-label="GitHub repository"
            >
              <Github className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
