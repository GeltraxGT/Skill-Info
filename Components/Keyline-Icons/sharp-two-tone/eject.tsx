/**
 * Eject (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Eject } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Eject({ size = 24, ...props }: IconProps) {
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
      <path d="M3.1679 15.4453L11.1679 3.4453C11.5638 2.8516 12.4362 2.8516 12.8321 3.4453L20.8321 15.4453C21.2751 16.1099 20.7987 17 20 17L4 17C3.2013 17 2.7249 16.1099 3.1679 15.4453Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M4 16L12 4L20 16L4 16ZM3 20L21 20" />
    </svg>
  );
}

export default Eject;
