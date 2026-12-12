"use client";

import dynamic from "next/dynamic";

const AsciiOrbs = dynamic(
  () =>
    import("@/components/ascii-orbs").then((m) => ({
      default: m.AsciiOrbs,
    })),
  { ssr: false, loading: () => <div className="absolute inset-0" /> },
);

export default function HeroCanvas() {
  return <AsciiOrbs className="absolute inset-0" />;
}
