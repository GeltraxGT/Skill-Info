/**
 * FileM4p (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FileM4p } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FileM4p({ size = 24, ...props }: IconProps) {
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
      <path d="M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8" />
      <path d="M1.75 23L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 23M10.442 14.5L10.442 20.15L15.346 20.15M13.557 14.5L13.557 23M18.096 23L18.096 15.25L20.22 15.25C21.3411 15.25 22.25 16.1589 22.25 17.28C22.25 18.4011 21.3411 19.31 20.22 19.31L18.096 19.31" strokeWidth={1.5} />
    </svg>
  );
}

export default FileM4p;
