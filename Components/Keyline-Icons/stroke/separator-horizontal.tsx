/**
 * SeparatorHorizontal (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { SeparatorHorizontal } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function SeparatorHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M7 3L17 3C18.1046 3 19 3.8954 19 5L19 6C19 7.1046 18.1046 8 17 8L7 8C5.8954 8 5 7.1046 5 6L5 5C5 3.8954 5.8954 3 7 3ZM3 12H21M7 16L17 16C18.1046 16 19 16.8954 19 18L19 19C19 20.1046 18.1046 21 17 21L7 21C5.8954 21 5 20.1046 5 19L5 18C5 16.8954 5.8954 16 7 16Z" />
    </svg>
  );
}

export default SeparatorHorizontal;
