/**
 * Headset2 (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Headset2 } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Headset2({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="butt" strokeLinejoin="round"
      {...props}
    >
      <path d="M4 10C4 8.8954 4.8954 8 6 8L8 8L8 17L6 17C4.8954 17 4 16.1046 4 15L4 10ZM20 10C20 8.8954 19.1046 8 18 8L16 8L16 17L18 17C19.1046 17 20 16.1046 20 15L20 10ZM10 21C10 20.4477 10.4477 20 11 20L13 20C13.5523 20 14 20.4477 14 21C14 21.5523 13.5523 22 13 22L11 22C10.4477 22 10 21.5523 10 21ZM4 10C4 5.5817 7.5817 2 12 2C16.4183 2 20 5.5817 20 10M18 17L18 21L14 21" />
    </svg>
  );
}

export default Headset2;
