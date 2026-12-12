/**
 * Files (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Files } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Files({ size = 24, ...props }: IconProps) {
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
      <path d="M15.2361 3C14.6669 2.3637 13.8537 2 13 2H6C4.3431 2 3 3.3431 3 5V14C3 14.8537 3.3637 15.6669 4 16.2361M15 7H11C9.3431 7 8 8.3431 8 10V19C8 20.6569 9.3431 22 11 22H18C19.6569 22 21 20.6569 21 19V13L15 7ZM15 7V10C15 11.6569 16.3431 13 18 13H21" />
    </svg>
  );
}

export default Files;
