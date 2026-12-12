/**
 * ShoppingBagMinus (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ShoppingBagMinus } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ShoppingBagMinus({ size = 24, ...props }: IconProps) {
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
      <path d="M4.0572 7L4.2 6.7333L6.1 4.2C6.6666 3.4446 7.5557 3 8.5 3L15.5 3C16.4443 3 17.3334 3.4446 17.9 4.2L19.8 6.7333L19.9428 7Z" fill="currentColor" stroke="none" />
      <path d="M4.0572 7L19.9428 7M15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11M10 21L7 21C5.3431 21 4 19.6569 4 18L4 7.3333C4 7.117 4.0702 6.9064 4.2 6.7333L6.1 4.2C6.6666 3.4446 7.5557 3 8.5 3L15.5 3C16.4443 3 17.3334 3.4446 17.9 4.2L19.8 6.7333C19.9298 6.9064 20 7.117 20 7.3333L20 12M14 19L20 19" />
    </svg>
  );
}

export default ShoppingBagMinus;
