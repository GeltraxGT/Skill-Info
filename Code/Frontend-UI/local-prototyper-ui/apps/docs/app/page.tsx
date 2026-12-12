import Link from "next/link";
import dynamic from "next/dynamic";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  TopLeftShiningLight,
  TopRightShiningLight,
} from "@/components/shining-light";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/registry/ui/button";
import HeroCanvas from "@/components/landing/hero-canvas";
import { buildHomeJsonLd } from "@/lib/structured-data";

const ComponentShowcase = dynamic(
  () => import("@/components/landing/component-showcase"),
);
const TerminalBlock = dynamic(
  () => import("@/components/landing/terminal-block"),
);
const FeaturesGrid = dynamic(
  () => import("@/components/landing/features-grid"),
);
const DesignBridgeSection = dynamic(
  () => import("@/components/landing/design-bridge-section"),
);
const AgentTerminal = dynamic(
  () => import("@/components/landing/agent-terminal"),
);
const ComposeDemo = dynamic(() =>
  import("@/components/compose/demo").then((m) => ({
    default: m.ComposeDemo,
  })),
);
const ArchitectureDiagram = dynamic(
  () => import("@/components/landing/architecture-diagram"),
);

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  const jsonLd = buildHomeJsonLd();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background text-foreground"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header borderOnScroll />

      {/* ======================== Hero (two-column) ======================== */}
      <section className="relative overflow-hidden px-6 py-16 md:py-24">
        <HeroCanvas />
        <TopLeftShiningLight className="absolute top-0 left-0 -z-10" />
        <TopRightShiningLight className="absolute top-0 right-0 -z-10" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Left — branding + connect */}
          <div className="space-y-6">
            <div>
              <h1 className="font-pixel text-5xl font-medium tracking-tight md:text-6xl lg:text-7xl">
                Prototyper UI
              </h1>
              <p className="mt-4 font-heading text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                The UI framework for the AI era
              </p>
            </div>

            <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
              56 accessible components that agents can read, compose, and
              render. Open source. One prompt to set up.
            </p>

            <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Built on{" "}
              <a
                href="https://base-ui.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:decoration-foreground"
              >
                Base UI
              </a>
              . Styled with Tailwind CSS v4. Themed with OKLCH tokens. A typed
              catalog guarantees what agents generate actually renders.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" render={<Link href="/design?connect=1" />}>
                Connect your agent
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/docs" />}
              >
                Documentation
              </Button>
            </div>
          </div>

          {/* Right — generative UI demo */}
          <ComposeDemo sequence="login-form" />
        </div>
      </section>

      {/* ============= Agent Workflow (Canvas + Compose) ============= */}
      <section className="mx-auto max-w-6xl border-t border-border px-6 py-16 md:py-24">
        <h2 className="mb-4 text-center font-pixel text-3xl font-medium tracking-tight md:text-4xl">
          From prompt to preview
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          One prompt. Your agent installs, builds, and previews &mdash; live in
          the browser. Powered by Yjs for conflict-free collaboration.
        </p>
        <DesignBridgeSection />

        <div className="mt-16 border-t border-border/50 pt-16">
          <h3 className="mb-4 text-center font-pixel text-2xl font-medium tracking-tight md:text-3xl">
            Prototyper UI CLI
          </h3>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-muted-foreground">
            A terminal-first workflow for browsing, installing, and managing
            components. Health checks, theme builder, and AI tooling built in.{" "}
            <Link
              href="/docs/cli"
              className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth hover-only:hover:decoration-foreground"
            >
              Read the CLI docs
            </Link>
          </p>
          <div className="mx-auto max-w-3xl">
            <AgentTerminal />
          </div>
        </div>
      </section>

      {/* ========== 56 Components + Architecture =========== */}
      <section className="mx-auto max-w-6xl border-t border-border px-6 py-16 md:py-24">
        <h2 className="mb-4 text-center font-pixel text-3xl font-medium tracking-tight md:text-4xl">
          56 Components
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Copy-paste into your project. No runtime dependency. Accessible,
          interactive, and styled out of the box.
        </p>
        <ComponentShowcase />

        <div className="mt-16">
          <FeaturesGrid />
        </div>

        <div className="mt-16 border-t border-border/50 pt-16">
          <h3 className="mb-4 text-center font-pixel text-2xl font-medium tracking-tight md:text-3xl">
            Architecture
          </h3>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-muted-foreground">
            One library. Agents connect via MCP. The canvas streams over Yjs.
            The CLI installs components.
          </p>
          <ArchitectureDiagram />
        </div>
      </section>

      {/* ======================== CTA ======================== */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-24">
        <div className="flex items-center justify-center gap-2 text-primary">
          <Sparkles className="size-5" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-pixel text-3xl font-medium tracking-tight md:text-4xl">
          Start building
        </h2>
        <p className="mt-4 text-muted-foreground">
          Install your first component in seconds. Or connect your agent and let
          it handle everything.
        </p>
        <TerminalBlock />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" render={<Link href="/design?connect=1" />}>
            Connect your agent
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
          <Button variant="outline" size="lg" render={<Link href="/docs" />}>
            Documentation
          </Button>
        </div>
      </section>

      {/* ====================== Footer ======================= */}
      <Footer />
    </main>
  );
}
