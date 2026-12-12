/**
 * Flip3Horizontal (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Flip3Horizontal } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Flip3Horizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M2 5L22 5M5 2L2 5L5 8M19 2L22 5L19 8M10 13.7712L10 21C10 21.5523 9.5523 22 9 22L3.0019 22C2.1551 22 1.6916 21.0132 2.2323 20.3614L8.2304 13.1327C8.8283 12.4121 10 12.8349 10 13.7712ZM14 13.7712L14 21C14 21.5523 14.4477 22 15 22L20.9981 22C21.8449 22 22.3084 21.0132 21.7677 20.3614L15.7696 13.1327C15.1717 12.4121 14 12.8349 14 13.7712Z" fill="none" />
    </svg>
  );
}

export default Flip3Horizontal;
