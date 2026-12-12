/**
 * TableOff (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { TableOff } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function TableOff({ size = 24, ...props }: IconProps) {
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
      <path d="M3.17157 3.17157C2.42143 3.92172 2 4.93913 2 6V9H9ZM7.94975 3.70711C7.76221 3.51957 7.65685 3.26522 7.65685 3C7.65685 2.44772 8.10457 2 8.65685 2H18C20.20914 2 22 3.79086 22 6V10H14.65685C14.39164 10 14.13728 9.89464 13.94975 9.70711Z" fill="currentColor" stroke="none" />
      <path d="M20.12132 20.12132C19.55871 20.68393 18.79565 21 18 21H6C4.34315 21 3 19.65685 3 18V6C3 5.20435 3.31607 4.44129 3.87868 3.87868M3 9H9M3 15H15M12 12V21M8.65685 3H18C19.65685 3 21 4.34315 21 6V15.34315M14.65685 9H21M2 2L22 22" />
    </svg>
  );
}

export default TableOff;
