/**
 * Grid2x2X (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Grid2x2X } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Grid2x2X({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="butt" strokeLinejoin="round"
      {...props}
    >
      <path d="M2 1L20 1C20.5523 1 21 1.4477 21 2L21 11C21 11.5523 20.5523 12 20 12L12 12L12 20C12 20.5523 11.5523 21 11 21L2 21C1.4477 21 1 20.5523 1 20L1 2C1 1.4477 1.4477 1 2 1Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M2 11L20 11L20 2L2 2L2 20L11 20L11 2M15.7071 15.7071L22.2929 22.2929M22.2929 15.7071L15.7071 22.2929" fill="none" />
    </svg>
  );
}

export default Grid2x2X;
