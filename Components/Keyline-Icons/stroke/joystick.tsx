/**
 * Joystick (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Joystick } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Joystick({ size = 24, ...props }: IconProps) {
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
      <path d="M14.7813 9.74C15.1537 9.91 15.5661 10 16 10C17.6569 10 19 8.66 19 7C19 5.34 17.6569 4 16 4C14.3431 4 13 5.34 13 7C13 8.22 13.7317 9.27 14.7813 9.74ZM14.7813 9.74L13.2184 13.26M5 14H19C20.1046 14 21 14.9 21 16V18C21 19.1 20.1046 20 19 20H5C3.8954 20 3 19.1 3 18V16C3 14.9 3.8954 14 5 14Z" />
    </svg>
  );
}

export default Joystick;
