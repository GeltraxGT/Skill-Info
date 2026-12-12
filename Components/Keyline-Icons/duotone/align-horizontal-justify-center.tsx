/**
 * AlignHorizontalJustifyCenter (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { AlignHorizontalJustifyCenter } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function AlignHorizontalJustifyCenter({ size = 24, ...props }: IconProps) {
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
      <path d="M9 12L9 16C9 17.6569 7.6569 19 6 19L5 19C3.3431 19 2 17.6569 2 16L2 8C2 6.3431 3.3431 5 5 5L6 5C7.6569 5 9 6.3431 9 8ZM22 12L22 16C22 17.6569 20.6569 19 19 19L18 19C16.3431 19 15 17.6569 15 16L15 8C15 6.3431 16.3431 5 18 5L19 5C20.6569 5 22 6.3431 22 8Z" fill="currentColor" fillOpacity={0.4} />
      <path d="M13 2L13 22C13 22.5523 12.5523 23 12 23C11.4477 23 11 22.5523 11 22L11 2C11 1.4477 11.4477 1 12 1C12.5523 1 13 1.4477 13 2Z" fill="currentColor" />
    </svg>
  );
}

export default AlignHorizontalJustifyCenter;
