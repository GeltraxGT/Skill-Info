"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={cn(
        "relative inline-flex h-10 items-center px-3 text-sm font-medium transition-colors duration-150 ease-smooth motion-reduce:transition-none no-highlight",
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover-only:hover:text-foreground",
      )}
    >
      {label}
      {isActive && (
        <span className="absolute inset-x-3 bottom-0 h-px bg-foreground" />
      )}
    </Link>
  );
}

export function ComposeNav() {
  return (
    <nav data-slot="compose-nav" className="shrink-0 bg-background">
      <div className="mx-auto flex max-w-screen-2xl items-center gap-1 px-4">
        <NavLink href="/docs/compose" label="Docs" />
        <NavLink href="/compose/playground" label="Playground" />
        <NavLink href="/compose/catalog" label="Catalog" />
        <NavLink href="/compose/chat" label="Chat" />
        <NavLink href="/design" label="Live Canvas" />
      </div>
    </nav>
  );
}
