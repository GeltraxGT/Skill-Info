/**
 * RepeatOff (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { RepeatOff } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function RepeatOff({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      {...props}
    >
      <path d="M3 12L3 9C3 7.3432 4.3431 6 6 6M18 18L3 18M6 21L3 18L6 15M11.6569 6L21 6M18 3L21 6L18 9M21 12L21 15C21 15.11 20.9941 15.2187 20.9825 15.3257M2 2L22 22" fill="none" />
    </svg>
  );
}

export default RepeatOff;
