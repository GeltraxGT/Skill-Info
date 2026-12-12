/**
 * ArrowInDownRightDashedPanel (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ArrowInDownRightDashedPanel } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ArrowInDownRightDashedPanel({ size = 24, ...props }: IconProps) {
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
      <path d="M10.5 21L13.5 21M21 13.5L21 10.5M3 17L3 18C3 19.6569 4.3431 21 6 21M18 21C19.6569 21 21 19.6569 21 18M17 3L18 3C19.6569 3 21 4.3431 21 6" strokeOpacity={0.4} />
      <path d="M3 12.5L12 12.5C12.2761 12.5 12.5 12.2761 12.5 12L12.5 3M3 3L12 12" />
    </svg>
  );
}

export default ArrowInDownRightDashedPanel;
