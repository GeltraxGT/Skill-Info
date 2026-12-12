/**
 * Perspective (sharp-fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Perspective } from "@keyline-icons/react/sharp/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Perspective({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      {...props}
    >
      <path d="M23 11V13H20V20.06C19.976 20.29 19.818 20.6 19.646 20.77C19.396 20.95 19.027 21.05 18.726 20.96L13 19.32V23H11V18.75L4.726 16.96C4.35 16.85 4.063 16.46 4 16.08V13H11V18.75L13 19.32V13H20V11H23Z" fill="currentColor" />
      <path d="M13 1V5.26L18.79 4.02C19.085 3.96 19.394 4.03 19.629 4.22C19.863 4.41 20 4.7 20 5V11H13V5.26L11 5.69V11H4V13H1V11H4V8C4 7.53 4.329 7.12 4.79 7.02L11 5.69V1H13Z" fill="currentColor" />
    </svg>
  );
}

export default Perspective;
