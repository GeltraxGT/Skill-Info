/**
 * Rewind (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Rewind } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Rewind({ size = 24, ...props }: IconProps) {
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
      <path d="M21.4216 18.8137L12.9633 12.8157C12.4012 12.4171 12.4012 11.5829 12.9633 11.1843L21.4216 5.1863C22.0838 4.7167 23 5.1902 23 6.002L23 17.998C23 18.8098 22.0838 19.2833 21.4216 18.8137ZM9.4001 18.7981L1.4001 12.8001C0.8666 12.4001 0.8666 11.5999 1.4001 11.1999L9.4001 5.2019C10.0594 4.7076 11 5.178 11 6.002L11 17.998C11 18.822 10.0594 19.2924 9.4001 18.7981Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M22 17.998L13.5417 12L22 6.002L22 17.998ZM10 17.998L2 12L10 6.002L10 17.998Z" />
    </svg>
  );
}

export default Rewind;
