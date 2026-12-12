/**
 * CaseSensitive (sharp-duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { CaseSensitive } from "@keyline-icons/react/sharp/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function CaseSensitive({ size = 24, ...props }: IconProps) {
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
      <path d="M1.93 18.627L7.002 6L12.074 18.627M4.19 13H9.813" strokeOpacity={0.4} />
      <path d="M22 10V19M22 15C22 16.657 20.657 18 19 18C17.343 18 16 16.657 16 15C16 13.343 17.343 12 19 12C20.657 12 22 13.343 22 15Z" />
    </svg>
  );
}

export default CaseSensitive;
