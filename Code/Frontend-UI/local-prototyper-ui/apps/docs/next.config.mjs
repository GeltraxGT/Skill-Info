import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  experimental: {
    viewTransition: true,
  },
  outputFileTracingIncludes: {
    "/docs-og/[[...slug]]": [
      "./lib/fonts/GeistPixel-Square.ttf",
      "./node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf",
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.prototyper-ui.com",
          },
        ],
        destination: "https://prototyper-ui.com/:path*",
        permanent: true,
      },
      {
        source: "/docs/introduction",
        destination: "/docs",
        permanent: true,
      },
      {
        source: "/themes",
        destination: "/design",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/docs/opengraph-image",
        destination: "/docs-og",
      },
      {
        source: "/docs/:slug*/opengraph-image",
        destination: "/docs-og/:slug*",
      },
    ];
  },
};

export default withMDX(config);
