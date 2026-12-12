/**
 * FileTxt (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FileTxt } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FileTxt({ size = 24, ...props }: IconProps) {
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
      <path d="M2 15.25L7.3333 15.25M4.6666 15.25L4.6666 23M9.9857 15.0725L14.0133 22.4275M14.0133 15.0725L9.9857 22.4275M16.6667 15.25L22 15.25M19.3334 15.25L19.3334 23" strokeWidth={1.5} />
    </svg>
  );
}

export default FileTxt;
