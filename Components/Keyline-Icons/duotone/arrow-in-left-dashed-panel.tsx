/**
 * ArrowInLeftDashedPanel (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ArrowInLeftDashedPanel } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ArrowInLeftDashedPanel({ size = 24, ...props }: IconProps) {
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
      <path d="M3 6C3 4.3431 4.3431 3 6 3M10.5 3L13.5 3M21 7L21 6.0003C21 4.3434 19.6569 3 18 3M7 21L6 21C4.3431 21 3 19.6569 3 18M3 10.5L3 13.5" strokeOpacity={0.4} />
      <path d="M21 15.5L11 15.5M16 10L10.4021 15.1314C10.1859 15.3296 10.1859 15.6704 10.4021 15.8686L16 21" />
    </svg>
  );
}

export default ArrowInLeftDashedPanel;
