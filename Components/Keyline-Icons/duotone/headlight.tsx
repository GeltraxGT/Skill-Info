/**
 * Headlight (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Headlight } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Headlight({ size = 24, ...props }: IconProps) {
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
      <path d="M20.364 5.636C21.9916 7.2636 23 9.515 23 12C23 16.9706 18.9706 21 14 21C12.3431 21 11 19.6569 11 18L11 6C11 4.3431 12.3431 3 14 3C16.485 3 18.7364 4.0084 20.364 5.636Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M2 7H8M2 12H8M2 17H8" />
    </svg>
  );
}

export default Headlight;
