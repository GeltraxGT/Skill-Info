/**
 * Landmark (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Landmark } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Landmark({ size = 24, ...props }: IconProps) {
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
      <path d="M3 9L21 9C21.5524 9.0002 22.0002 8.5524 22.0002 8.0001C22.0002 7.6368 21.8032 7.3022 21.4856 7.1258L12.4856 2.1258C12.3371 2.0433 12.1699 2 12 2C11.8301 2 11.6629 2.0433 11.5144 2.1258L2.5144 7.1258C2.1968 7.3022 1.9998 7.6368 1.9998 8.0001C1.9998 8.5524 2.4476 9.0002 3 9Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M3 8L21 8L12 3L3 8ZM6 11L6 18M12 11L12 18M18 11L18 18M2 21L22 21" fill="none" />
    </svg>
  );
}

export default Landmark;
