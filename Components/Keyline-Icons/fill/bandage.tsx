/**
 * Bandage (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Bandage } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Bandage({ size = 24, ...props }: IconProps) {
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
      <path d="M13.7574 3.1716C14.5075 2.4214 15.5249 2 16.5858 2C17.6467 2 18.6641 2.4214 19.4142 3.1716L20.8284 4.5858C21.5786 5.3359 22 6.3533 22 7.4142C22 8.4751 21.5786 9.4925 20.8284 10.2426L10.2426 20.8284C9.4925 21.5786 8.4751 22 7.4142 22C6.3533 22 5.3359 21.5786 4.5858 20.8284L3.1716 19.4142C2.4214 18.6641 2 17.6467 2 16.5858C2 15.5249 2.4214 14.5075 3.1716 13.7574L13.7574 3.1716ZM17.6569 10.5858L13.4142 6.3431L12 7.7574L16.2426 12L17.6569 10.5858ZM12 16.2426L7.7574 12L6.3431 13.4142L10.5858 17.6569L12 16.2426Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}

export default Bandage;
