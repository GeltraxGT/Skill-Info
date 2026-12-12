/**
 * Stairs (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Stairs } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Stairs({ size = 24, ...props }: IconProps) {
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
      <path d="M12 22L4 22C2.3431 22 1 20.6569 1 19L1 16C1 14.8954 1.8954 14 3 14L7 14L7 10C7 8.8954 7.8954 8 9 8L13 8L13 4C13 2.8954 13.8954 2 15 2L20 2C21.6569 2 23 3.3431 23 5L23 19C23 20.6569 21.6569 22 20 22Z" fill="currentColor" />
    </svg>
  );
}

export default Stairs;
