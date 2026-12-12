import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// ============================================================================
// Font loading — TTF files for Satori compatibility
// ============================================================================

// Geist Pixel Square pre-converted to TTF (Satori doesn't support woff2)
const pixelFont = readFile(
  join(process.cwd(), "lib/fonts/GeistPixel-Square.ttf"),
);
const sansFont = readFile(
  join(
    process.cwd(),
    "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf",
  ),
);

// ============================================================================
// Helpers
// ============================================================================

function truncateText(text: string | undefined, maxLength: number): string {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

// ============================================================================
// OG Image Generator
// Usage:
//
//   // app/opengraph-image.tsx
//   import { createOgImage, ogImageExports } from "@/lib/og-image";
//   export const { alt, size, contentType } = ogImageExports("Prototyper UI");
//   export default async function Image() {
//     return createOgImage({
//       title: "Prototyper UI",
//       subtitle: "Beautiful, accessible components built on Base UI",
//     });
//   }
//
// ============================================================================

export const OG_SIZE = { width: 1200, height: 630 };

export type OgImageProps = {
  /** Main title — large text */
  title: string;
  /** Subtitle — smaller text below title */
  subtitle?: string;
  /** Section label shown top-right (e.g. "Docs", "Gallery") */
  section?: string;
  /** Call-to-action text shown as pill at bottom-left (e.g. "Browse Components →") */
  cta?: string;
  /** Show site URL at bottom right (default: true) */
  showUrl?: boolean;
};

/** Generate the standard exports for an opengraph-image.tsx file */
export function ogImageExports(title: string) {
  return {
    alt: `${title} - Prototyper UI`,
    size: OG_SIZE,
    contentType: "image/png" as const,
  };
}

// Prototyper "P" icon mark (white, for dark backgrounds)
function PrototyperIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140">
      <path
        fill="#FFFFFF"
        d="M98.6932239,41.9029219 C102.378413,43.9965817 105.017507,46.6778152 106.610504,49.9466226 C108.203501,53.21543 109,56.6155984 109,60.1471276 C109,62.6206689 108.534408,64.7699931 107.603223,67.272444 C106.672039,69.7748948 105.202941,72.0762468 103.195931,74.1764999 C101.18892,76.2767531 98.6847887,78.3096699 95.481094,79.5852402 C92.2773992,80.8608105 88.6049458,82.2901079 81.8408622,82.2901079 C74.9377828,82.2901079 68.0347035,82.2901079 61.1316242,82.2901079 C58.0465806,82.2901079 55.5456587,84.7910298 55.5456587,87.8760733 L55.5456587,95.6857143 L55.5456587,95.6857143 L40.1160073,103 L40.1160073,82.6444074 C40.1160073,75.4647057 45.9363056,69.6444074 53.1160073,69.6444074 L84.3556567,69.6444074 L84.3556567,69.6444074 C86.9044525,69.6444074 88.9434062,69.1672731 90.4725177,68.2130045 C92.0016293,67.2587359 93.1026228,66.0529036 93.7754983,64.5955074 C94.4483737,63.1381113 94.6835898,61.6595402 94.6835898,60.1597941 C94.6835898,58.8030742 94.3808926,57.3846045 93.7754983,55.9043851 C93.170104,54.4241656 92.106308,53.1759833 90.5841105,52.1598381 C89.061913,51.143693 86.9520212,50.6356204 84.2544349,50.6356204 L44.8178102,50.6356204 C41.6047223,50.6356204 39,48.030898 39,44.8178102 C39,41.6047223 41.6047223,39 44.8178102,39 C57.8049062,39 70.7920023,39 83.7790983,39 C90.2824644,39 95.0080346,39.8092622 98.6932239,41.9029219 Z"
      />
    </svg>
  );
}

// Prototyper wordmark (white, for dark backgrounds)
function PrototyperWordmark() {
  return (
    <svg
      width={150}
      height={30}
      viewBox="0 0 249 50"
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="#FFFFFF" fillRule="nonzero">
        <path d="M29.857 5.815c1.843 1.157 3.163 2.638 3.96 4.444a13.813 13.813 0 0 1 1.195 5.635c0 1.366-.233 2.553-.699 3.936-.466 1.382-1.2 2.653-2.204 3.813-1.004 1.16-2.257 2.284-3.86 2.988-1.601.705-3.438 1.494-6.821 1.494H11.069a2.794 2.794 0 0 0-2.793 2.794v4.606l-7.718 4.04V27.642A6.502 6.502 0 0 1 7.06 21.14h15.625c1.275 0 2.295-.264 3.06-.79.765-.528 1.315-1.194 1.652-2 .336-.804.454-1.621.454-2.45 0-.749-.151-1.532-.454-2.35-.303-.818-.835-1.507-1.596-2.069-.762-.56-1.817-.842-3.166-.842H3.214a3.214 3.214 0 1 1 0-6.427h19.183c3.253 0 5.616.447 7.46 1.603ZM38.811 39.027V11.405h6.687v2.973c.496-1.07 1.28-1.941 2.352-2.613 1.072-.672 2.202-1.008 3.392-1.008 1.94 0 3.575.674 4.908 2.021l-.922 6.184c-.729-.609-1.442-1.04-2.14-1.295-.699-.254-1.471-.38-2.318-.38-1.104 0-2.047.262-2.829.789-.782.526-1.385 1.284-1.808 2.275-.424.991-.635 2.179-.635 3.562v15.114H38.81ZM68.651 39.676c-3.858 0-6.9-1.288-9.125-3.862-2.225-2.575-3.338-6.099-3.338-10.57 0-2.963.508-5.528 1.522-7.695 1.014-2.168 2.455-3.842 4.321-5.022 1.867-1.18 4.073-1.77 6.62-1.77 2.544 0 4.743.586 6.599 1.76 1.856 1.172 3.286 2.84 4.292 5.002 1.005 2.162 1.508 4.73 1.508 7.703 0 2.983-.499 5.555-1.498 7.716-.998 2.16-2.425 3.823-4.28 4.989-1.856 1.166-4.063 1.749-6.62 1.749Zm0-6.454c1.811 0 3.218-.702 4.22-2.106 1.002-1.403 1.503-3.368 1.503-5.894 0-2.534-.506-4.506-1.52-5.917-1.012-1.41-2.413-2.116-4.203-2.116-1.797 0-3.205.712-4.225 2.135-1.02 1.424-1.53 3.397-1.53 5.92 0 2.493.51 4.446 1.53 5.859 1.02 1.412 2.428 2.119 4.225 2.119ZM93.316 39.676c-2.176 0-3.807-.606-4.895-1.817-1.088-1.21-1.631-3.009-1.631-5.394V17.33h-3.998v-5.925h3.998V3.211L93.444 0v11.405h3.243a2.962 2.962 0 0 1 0 5.925h-3.243v13.924c0 .85.174 1.483.523 1.897.348.415.89.622 1.626.622 1.325 0 2.774-.41 4.345-1.232l-.76 5.891c-.836.411-1.736.721-2.698.93-.963.21-2.018.314-3.164.314ZM114.49 39.676c-3.858 0-6.9-1.288-9.125-3.862-2.225-2.575-3.338-6.099-3.338-10.57 0-2.963.508-5.528 1.522-7.695 1.014-2.168 2.455-3.842 4.321-5.022 1.867-1.18 4.073-1.77 6.62-1.77 2.544 0 4.743.586 6.599 1.76 1.855 1.172 3.286 2.84 4.292 5.002 1.005 2.162 1.508 4.73 1.508 7.703 0 2.983-.499 5.555-1.498 7.716-.998 2.16-2.425 3.823-4.28 4.989-1.857 1.166-4.063 1.749-6.62 1.749Zm0-6.454c1.811 0 3.218-.702 4.22-2.106 1.002-1.403 1.503-3.368 1.503-5.894 0-2.534-.506-4.506-1.52-5.917-1.012-1.41-2.413-2.116-4.203-2.116-1.797 0-3.205.712-4.225 2.135-1.02 1.424-1.53 3.397-1.53 5.92 0 2.493.51 4.446 1.53 5.859 1.02 1.412 2.428 2.119 4.225 2.119ZM139.155 39.676c-2.176 0-3.807-.606-4.895-1.817-1.088-1.21-1.631-3.009-1.631-5.394V17.33h-3.998v-5.925h3.998V3.211L139.283 0v11.405h3.243a2.962 2.962 0 1 1 0 5.925h-3.243v13.924c0 .85.174 1.483.523 1.897.348.415.89.622 1.626.622 1.325 0 2.774-.41 4.345-1.232l-.76 5.891c-.836.411-1.736.721-2.698.93-.963.21-2.018.314-3.164.314ZM153.546 49.514l4.147-10.962-10.255-27.147h6.88l5.968 16.152c.165.39.32.809.467 1.26.146.45.277.902.39 1.356.122-.454.259-.904.41-1.349.152-.445.302-.867.448-1.267l5.98-16.152h6.89l-14.424 38.109h-6.9ZM177.085 50V11.405h6.687v2.033c1.504-1.788 3.511-2.681 6.023-2.681 2.343 0 4.361.583 6.054 1.748 1.693 1.166 2.997 2.83 3.912 4.992.914 2.163 1.371 4.737 1.371 7.725 0 2.9-.475 5.434-1.425 7.6-.95 2.165-2.28 3.849-3.989 5.05-1.71 1.203-3.705 1.804-5.987 1.804-1.265 0-2.395-.228-3.39-.684-.994-.456-1.85-1.136-2.569-2.04v9.988L177.085 50Zm11.638-16.778c1.822 0 3.224-.698 4.206-2.095.982-1.396 1.474-3.365 1.474-5.905 0-2.544-.499-4.52-1.495-5.925-.997-1.405-2.392-2.108-4.185-2.108-1.082 0-2.03.2-2.842.6-.813.4-1.516 1-2.109 1.8v11.168c.475.767 1.155 1.37 2.039 1.808.884.438 1.855.657 2.912.657ZM216.013 39.676c-2.63 0-4.895-.595-6.797-1.784-1.902-1.19-3.363-2.869-4.383-5.038-1.02-2.17-1.53-4.724-1.53-7.665 0-2.98.523-5.55 1.568-7.708 1.045-2.159 2.518-3.819 4.42-4.981 1.902-1.162 4.143-1.743 6.722-1.743 2.214 0 4.225.47 6.03 1.408 1.806.939 3.244 2.377 4.314 4.313 1.07 1.937 1.604 4.398 1.604 7.381 0 .476-.01 1.052-.032 1.728a21.864 21.864 0 0 1-.16 2.035h-17.865c.072 1.265.365 2.368.88 3.31a5.593 5.593 0 0 0 2.11 2.198c.893.522 1.947.783 3.162.783 1.3 0 2.43-.218 3.389-.653.23-.105.497-.264.8-.477a2.983 2.983 0 0 1 3.87.374 2.653 2.653 0 0 1-.282 3.927c-.775.605-1.46 1.055-2.055 1.351-1.664.827-3.586 1.24-5.765 1.24Zm-6.066-17.33h11.531c-.086-1.2-.354-2.236-.804-3.108-.45-.872-1.075-1.543-1.875-2.014-.8-.47-1.772-.705-2.915-.705-1.575 0-2.915.486-4.018 1.46-1.104.972-1.744 2.428-1.919 4.367ZM231.661 39.027V14.749a3.343 3.343 0 0 1 3.344-3.344h.37a2.973 2.973 0 0 1 2.973 2.973c.497-1.07 1.28-1.941 2.352-2.613 1.072-.672 2.203-1.008 3.392-1.008 1.94 0 3.576.674 4.908 2.021l-.921 6.184c-.962-.694-1.676-1.125-2.141-1.295-.698-.254-1.47-.38-2.318-.38-1.103 0-2.046.262-2.829.789-.782.526-1.385 1.284-1.808 2.275-.423.991-.635 2.179-.635 3.562v11.612l-6.687 3.502Z" />
      </g>
    </svg>
  );
}

// Combined icon + wordmark logo
function PrototyperLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <PrototyperIcon size={36} />
      <PrototyperWordmark />
    </div>
  );
}

/**
 * Generate an OG image with consistent Prototyper UI branding.
 *
 * @example
 * // In your opengraph-image.tsx file:
 * import { createOgImage, ogImageExports } from "@/lib/og-image";
 * export const { alt, size, contentType } = ogImageExports("Button");
 * export default async function Image() {
 *   return createOgImage({
 *     title: "Button",
 *     subtitle: "A versatile button component with 6 variants and 9 sizes.",
 *     section: "Docs",
 *   });
 * }
 */
export async function createOgImage(props: OgImageProps) {
  const { title, subtitle, section, cta, showUrl = true } = props;

  const displayTitle = truncateText(title, 80) || "Prototyper UI";
  const displaySubtitle = truncateText(subtitle, 150);

  const [pixelFontData, sansFontData] = await Promise.all([
    pixelFont,
    sansFont,
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        backgroundColor: "#000000",
        fontFamily: "Geist Sans",
        overflow: "hidden",
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -100,
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
        }}
      />

      {/* Large watermark P icon — bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: -60,
          right: -30,
          opacity: 0.03,
          display: "flex",
        }}
      >
        <PrototyperIcon size={340} />
      </div>

      {/* Subtle outer border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: "1px solid rgba(255, 255, 255, 0.06)",
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "56px 70px",
          flex: 1,
          zIndex: 1,
        }}
      >
        {/* Header: Logo left, section right */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <PrototyperLogo />
          {section && (
            <div
              style={{
                display: "flex",
                fontSize: 15,
                color: "rgba(255, 255, 255, 0.5)",
                fontFamily: "Geist Sans",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: 999,
                padding: "6px 16px",
                letterSpacing: "0.02em",
              }}
            >
              {section}
            </div>
          )}
        </div>

        {/* Gradient divider */}
        <div
          style={{
            width: "100%",
            height: 1,
            marginTop: 36,
            background:
              "linear-gradient(to right, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
          }}
        />

        {/* Title & Subtitle — vertically centered */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: displayTitle.length > 40 ? 56 : 68,
              fontFamily: "Geist Pixel",
              color: "#ffffff",
              lineHeight: 1.1,
              maxWidth: "1000px",
              letterSpacing: "-0.02em",
            }}
          >
            {displayTitle}
          </div>
          {displaySubtitle && (
            <div
              style={{
                fontSize: 26,
                color: "rgba(255, 255, 255, 0.55)",
                fontFamily: "Geist Sans",
                maxWidth: "850px",
                lineHeight: 1.4,
              }}
            >
              {displaySubtitle}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {cta ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: 16,
                color: "#000000",
                fontFamily: "Geist Sans",
                backgroundColor: "#ffffff",
                borderRadius: 999,
                padding: "10px 24px",
                letterSpacing: "0.01em",
              }}
            >
              {cta}
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
          {showUrl && (
            <div
              style={{
                fontSize: 17,
                color: "rgba(255, 255, 255, 0.35)",
                fontFamily: "Geist Sans",
                letterSpacing: "0.02em",
              }}
            >
              prototyper-ui.com
            </div>
          )}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "Geist Pixel",
          data: pixelFontData,
          style: "normal" as const,
          weight: 400 as const,
        },
        {
          name: "Geist Sans",
          data: sansFontData,
          style: "normal" as const,
          weight: 400 as const,
        },
      ],
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    },
  );
}
