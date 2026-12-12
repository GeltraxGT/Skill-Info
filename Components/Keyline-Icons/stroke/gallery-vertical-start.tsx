/**
 * GalleryVerticalStart (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { GalleryVerticalStart } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function GalleryVerticalStart({ size = 24, ...props }: IconProps) {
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
      <path d="M5 3L19 3C20.10457 3 21 3.89543 21 5L21 11C21 12.10457 20.10457 13 19 13L5 13C3.89543 13 3 12.10457 3 11L3 5C3 3.89543 3.89543 3 5 3ZM5 17H19M7 21H17" />
    </svg>
  );
}

export default GalleryVerticalStart;
