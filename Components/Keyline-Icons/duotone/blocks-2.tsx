/**
 * Blocks2 (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Blocks2 } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Blocks2({ size = 24, ...props }: IconProps) {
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
      <path d="M1 16C1 14.3431 2.3431 13 4 13L8 13C9.6569 13 11 14.3431 11 16L11 20C11 21.6569 9.6569 23 8 23L4 23C2.3431 23 1 21.6569 1 20L1 16ZM13 16C13 14.3431 14.3431 13 16 13L20 13C21.6569 13 23 14.3431 23 16L23 20C23 21.6569 21.6569 23 20 23L16 23C14.3431 23 13 21.6569 13 20L13 16Z" fill="currentColor" fillOpacity={0.4} fillRule="evenodd" clipRule="evenodd" />
      <path d="M7 4C7 2.3431 8.3431 1 10 1L14 1C15.6569 1 17 2.3431 17 4L17 8C17 9.6569 15.6569 11 14 11L10 11C8.3431 11 7 9.6569 7 8L7 4Z" fill="currentColor" />
    </svg>
  );
}

export default Blocks2;
