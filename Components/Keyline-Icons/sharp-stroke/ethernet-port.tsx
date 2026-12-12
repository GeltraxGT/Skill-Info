/**
 * EthernetPort (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { EthernetPort } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function EthernetPort({ size = 24, ...props }: IconProps) {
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
      <path d="M2 3L22 3L22 13L18 13L18 17L15 17L15 21L9 21L9 17L6 17L6 13L2 13ZM6 3L6 8M10 3L10 8M14 3L14 8M18 3L18 8" />
    </svg>
  );
}

export default EthernetPort;
