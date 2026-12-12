/**
 * Moped (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Moped } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Moped({ size = 24, ...props }: IconProps) {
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
      <path d="M4 16.5C4 17.88 5.1193 19 6.5 19C7.8807 19 9 17.88 9 16.5M2 16H12.4414C12.7394 16 12.974 15.74 12.994 15.44C13.1115 13.7 14.3906 10.34 18.3884 10.02C18.7029 10 18.9423 9.71 18.8804 9.4L18.0804 5.4C18.0336 5.17 17.8284 5 17.5901 5H15M3 16V14C3 11.79 4.7909 10 7 10H9.5C9.7761 10 10 10.22 10 10.5V13V16M10 6H6M19.5 19C18.1193 19 17 17.88 17 16.5C17 15.12 18.1193 14 19.5 14C20.8807 14 22 15.12 22 16.5C22 17.88 20.8807 19 19.5 19Z" />
    </svg>
  );
}

export default Moped;
