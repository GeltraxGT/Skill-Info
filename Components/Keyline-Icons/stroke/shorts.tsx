/**
 * Shorts (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Shorts } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Shorts({ size = 24, ...props }: IconProps) {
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
      <path d="M4 8V6C4 4.9 4.8954 4 6 4H18C19.1046 4 20 4.9 20 6V8M4 8L2.0338 17.07C1.8211 18.22 2.635 19.31 3.8151 19.46L8.107 19.98C9.1466 20.11 10.1195 19.46 10.3736 18.46L11.4975 14.04C11.6284 13.53 12.3716 13.53 12.5025 14.04L13.6264 18.46C13.8805 19.46 14.8534 20.11 15.893 19.98L20.1849 19.46C21.365 19.31 22.1789 18.22 21.9662 17.07L20 8M4 8H8M20 8H16" />
    </svg>
  );
}

export default Shorts;
