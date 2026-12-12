import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = {
  ...buildMetadata({
    title: "Redirecting",
    description: "Redirecting to the Design workspace.",
    path: "/preview",
    imagePath: "/design/opengraph-image",
    robots: {
      index: false,
      follow: false,
    },
  }),
  alternates: {
    canonical: "/design",
  },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
