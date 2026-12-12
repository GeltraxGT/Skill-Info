/**
 * Rainbow (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Rainbow } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Rainbow({ size = 24, ...props }: IconProps) {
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
      <path d="M2 20V15C2 9.477 6.477 5 12 5C17.523 5 22 9.477 22 15V20M6 20V15C6 11.686 8.686 9 12 9C15.314 9 18 11.686 18 15V20M10 20V15C10 13.895 10.895 13 12 13C13.105 13 14 13.895 14 15V20" />
    </svg>
  );
}

export default Rainbow;
