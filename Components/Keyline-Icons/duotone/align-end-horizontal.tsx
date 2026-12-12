/**
 * AlignEndHorizontal (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { AlignEndHorizontal } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function AlignEndHorizontal({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      {...props}
    >
      <path d="M8 1C9.6569 1 11 2.343 11 4V16C11 17.657 9.6568 19 8 19H6C4.3432 19 3 17.657 3 16V4C3 2.343 4.3431 1 6 1H8ZM18 9C19.6569 9 21 10.343 21 12V16C21 17.657 19.6569 19 18 19H16C14.3431 19 13 17.657 13 16V12C13 10.343 14.3431 9 16 9H18Z" fill="currentColor" fillOpacity={0.4} />
      <path d="M22 21C22.5523 21 23 21.448 23 22C23 22.552 22.5523 23 22 23H2C1.4477 23 1 22.552 1 22C1 21.448 1.4477 21 2 21H22Z" fill="currentColor" />
    </svg>
  );
}

export default AlignEndHorizontal;
