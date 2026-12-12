"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Github,
  Sun,
  Moon,
  Menu as MenuIcon,
  X,
  Search,
  Terminal,
} from "lucide-react";
import { useMode } from "@/components/mode-provider";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { LogoIconMark } from "@/components/logo";
import { cn } from "@/lib/utils";
import { withViewTransition } from "@/lib/view-transition";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
} from "@/registry/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/ui/navigation-menu";

const mobileNavLinks = [
  { label: "Docs", href: "/docs" },
  { label: "Components", href: "/docs/components/button" },
  { label: "Compose", href: "/docs/compose" },
  { label: "Design", href: "/design" },
  { label: "Gallery", href: "/gallery" },
  { label: "Skills", href: "/skills" },
];

function SearchTrigger() {
  const { setOpenSearch } = useSearchContext();

  return (
    <button
      data-slot="search-trigger"
      onClick={() => setOpenSearch(true)}
      className={cn(
        "inline-flex h-8 w-52 items-center gap-2 rounded-lg",
        "bg-field-background border border-field-border shadow-field",
        "px-2.5 text-sm text-muted-foreground",
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        "hover-only:hover:border-field-border-hover",
        "focus-visible:focus-field-ring no-highlight",
      )}
    >
      <Search className="size-3.5 shrink-0" />
      <span className="flex-1 text-left text-xs">Search...</span>
      <kbd className="pointer-events-none hidden h-5 select-none items-center gap-0.5 rounded bg-muted px-1.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
        <span className="text-[11px]">⌘</span>K
      </kbd>
    </button>
  );
}

interface HeaderProps {
  /** Optional right-side content to replace default actions */
  actions?: React.ReactNode;
  /** Show border only after user scrolls (default: always show border) */
  borderOnScroll?: boolean;
  /** Hide the theme toggle button (useful when the page has its own) */
  hideThemeToggle?: boolean;
}

export function Header({
  actions,
  borderOnScroll,
  hideThemeToggle,
}: HeaderProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { mode, setMode } = useMode();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!borderOnScroll) return;
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [borderOnScroll]);

  function isActive(href: string) {
    if (href === "/docs") return pathname === "/docs";
    return pathname.startsWith(href);
  }

  const isComponentsActive = pathname.startsWith("/docs/components");

  const headerLinkClass = (active: boolean) =>
    cn(
      navigationMenuTriggerStyle(),
      "bg-transparent hover-only:hover:text-foreground",
      active ? "text-foreground" : "text-muted-foreground",
    );

  const defaultActions = (
    <>
      {!hideThemeToggle && (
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
      )}
      <button
        onClick={() => setMode(mode === "machine" ? "human" : "machine")}
        className={cn(
          "inline-flex size-8 items-center justify-center rounded-md transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth motion-reduce:transition-none motion-safe:active:scale-[0.97] hover-only:hover:bg-accent hover-only:hover:text-foreground focus-visible:focus-ring no-highlight",
          mode === "machine" ? "text-primary" : "text-muted-foreground",
        )}
        aria-label={`Switch to ${mode === "machine" ? "human" : "machine"} view`}
        title={`${mode === "machine" ? "Human" : "Machine"} view (Shift+M)`}
      >
        <Terminal className="size-3.5" />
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
    </>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/80 backdrop-blur-sm transition-[border-color] duration-150 ease-smooth motion-reduce:transition-none",
        borderOnScroll && !scrolled ? "border-transparent" : "border-border",
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        {/* Left — Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm text-foreground no-highlight focus-visible:focus-ring"
        >
          <LogoIconMark className="size-4" />
          <span className="font-pixel text-sm tracking-tight">
            Prototyper UI
          </span>
        </Link>

        {/* Center — Desktop nav */}
        <NavigationMenu className="max-md:hidden">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/docs" />}
                className={headerLinkClass(isActive("/docs"))}
              >
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "bg-transparent hover-only:hover:text-foreground data-open:text-foreground",
                  isComponentsActive
                    ? "text-foreground"
                    : "text-muted-foreground",
                )}
              >
                Components
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ComponentsMegaMenu />
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/docs/compose" />}
                className={headerLinkClass(isActive("/docs/compose"))}
              >
                Compose
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/design" />}
                className={headerLinkClass(isActive("/design"))}
              >
                Design
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/gallery" />}
                className={headerLinkClass(isActive("/gallery"))}
              >
                Gallery
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/skills" />}
                className={headerLinkClass(isActive("/skills"))}
              >
                Skills
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right — Actions */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-2 max-md:hidden">
            <SearchTrigger />
            {actions ?? defaultActions}
          </div>

          {/* Mobile hamburger */}
          <MobileNav
            pathname={pathname}
            resolvedTheme={resolvedTheme}
            setTheme={setTheme}
            isActive={isActive}
            mounted={mounted}
          />
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- */
/*  Components Mega-Menu              */
/* ---------------------------------- */

function ComponentsMegaMenu() {
  return (
    <div className="grid w-[540px] grid-cols-3 gap-x-2 p-2">
      {/* Column 1: Actions, Navigation, Layout, Data Display */}
      <div>
        <CategoryHeading first>Actions</CategoryHeading>
        <MegaMenuLink slug="button">Button</MegaMenuLink>
        <MegaMenuLink slug="toggle">Toggle</MegaMenuLink>
        <MegaMenuLink slug="toggle-group">Toggle Group</MegaMenuLink>
        <MegaMenuLink slug="toolbar">Toolbar</MegaMenuLink>

        <CategoryHeading>Navigation</CategoryHeading>
        <MegaMenuLink slug="navigation-menu">Navigation Menu</MegaMenuLink>
        <MegaMenuLink slug="tabs">Tabs</MegaMenuLink>

        <CategoryHeading>Layout</CategoryHeading>
        <MegaMenuLink slug="accordion">Accordion</MegaMenuLink>
        <MegaMenuLink slug="collapsible">Collapsible</MegaMenuLink>
        <MegaMenuLink slug="scroll-area">Scroll Area</MegaMenuLink>

        <CategoryHeading>Data Display</CategoryHeading>
        <MegaMenuLink slug="avatar">Avatar</MegaMenuLink>
      </div>

      {/* Column 2: Forms */}
      <div>
        <CategoryHeading first>Forms</CategoryHeading>
        <MegaMenuLink slug="autocomplete">Autocomplete</MegaMenuLink>
        <MegaMenuLink slug="checkbox">Checkbox</MegaMenuLink>
        <MegaMenuLink slug="checkbox-group">Checkbox Group</MegaMenuLink>
        <MegaMenuLink slug="color-picker">Color Picker</MegaMenuLink>
        <MegaMenuLink slug="combobox">Combobox</MegaMenuLink>
        <MegaMenuLink slug="field">Field</MegaMenuLink>
        <MegaMenuLink slug="fieldset">Fieldset</MegaMenuLink>
        <MegaMenuLink slug="form">Form</MegaMenuLink>
        <MegaMenuLink slug="number-field">NumberField</MegaMenuLink>
        <MegaMenuLink slug="radio-group">Radio Group</MegaMenuLink>
        <MegaMenuLink slug="select">Select</MegaMenuLink>
        <MegaMenuLink slug="slider">Slider</MegaMenuLink>
        <MegaMenuLink slug="switch">Switch</MegaMenuLink>
        <MegaMenuLink slug="text-field">TextField</MegaMenuLink>
      </div>

      {/* Column 3: Overlays, Feedback */}
      <div>
        <CategoryHeading first>Overlays</CategoryHeading>
        <MegaMenuLink slug="alert-dialog">Alert Dialog</MegaMenuLink>
        <MegaMenuLink slug="context-menu">Context Menu</MegaMenuLink>
        <MegaMenuLink slug="dialog">Dialog</MegaMenuLink>
        <MegaMenuLink slug="drawer">Drawer</MegaMenuLink>
        <MegaMenuLink slug="menu">Menu</MegaMenuLink>
        <MegaMenuLink slug="menubar">Menubar</MegaMenuLink>
        <MegaMenuLink slug="popover">Popover</MegaMenuLink>
        <MegaMenuLink slug="preview-card">Preview Card</MegaMenuLink>
        <MegaMenuLink slug="tooltip">Tooltip</MegaMenuLink>

        <CategoryHeading>Feedback</CategoryHeading>
        <MegaMenuLink slug="meter">Meter</MegaMenuLink>
        <MegaMenuLink slug="progress">Progress</MegaMenuLink>
        <MegaMenuLink slug="toast">Toast</MegaMenuLink>
      </div>
    </div>
  );
}

function CategoryHeading({
  children,
  first,
}: {
  children: React.ReactNode;
  first?: boolean;
}) {
  return (
    <p
      className={cn(
        "px-2 pb-1 text-xs font-medium text-muted-foreground",
        first ? "pt-1" : "pt-4",
      )}
    >
      {children}
    </p>
  );
}

function MegaMenuLink({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <NavigationMenuLink
      render={<Link href={`/docs/components/${slug}`} />}
      className="py-1 text-[13px]"
    >
      {children}
    </NavigationMenuLink>
  );
}

/* ---------------------------------- */
/*  Mobile Navigation Drawer          */
/* ---------------------------------- */

function MobileNav({
  pathname,
  resolvedTheme,
  setTheme,
  isActive,
  mounted,
}: {
  pathname: string;
  resolvedTheme: string | undefined;
  setTheme: (theme: string) => void;
  isActive: (href: string) => boolean;
  mounted: boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger
        className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground focus-visible:focus-ring no-highlight md:hidden"
        aria-label="Open menu"
      >
        <MenuIcon className="size-4" />
      </DialogTrigger>
      <DialogContent
        side="left"
        showCloseButton={false}
        className="flex flex-col gap-0 p-0"
      >
        {/* Drawer header */}
        <div className="flex h-14 items-center justify-between border-b border-border px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm text-foreground no-highlight focus-visible:focus-ring"
          >
            <LogoIconMark className="size-4" />
            <span className="font-pixel text-sm tracking-tight">
              Prototyper UI
            </span>
          </Link>
          <DialogClose
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground focus-visible:focus-ring no-highlight"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </DialogClose>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1 p-4">
          {mobileNavLinks.map((link) => (
            <DialogClose
              key={link.href}
              nativeButton={false}
              render={<Link href={link.href} />}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors duration-150 ease-smooth motion-reduce:transition-none no-highlight focus-visible:focus-ring",
                isActive(link.href)
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover-only:hover:bg-accent hover-only:hover:text-foreground",
              )}
            >
              {link.label}
            </DialogClose>
          ))}
          <DialogClose
            nativeButton={false}
            render={
              <a
                href="https://github.com/PrototyperAI/prototyper-ui"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground no-highlight focus-visible:focus-ring"
          >
            GitHub
          </DialogClose>
        </nav>

        {/* Theme toggle */}
        <div className="mt-auto border-t border-border p-4">
          <button
            onClick={() =>
              withViewTransition(() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark"),
              )
            }
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground no-highlight focus-visible:focus-ring"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Moon className="size-4" />
            ) : (
              <Sun className="size-4" />
            )}
            {mounted
              ? resolvedTheme === "dark"
                ? "Dark mode"
                : "Light mode"
              : "Theme"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
