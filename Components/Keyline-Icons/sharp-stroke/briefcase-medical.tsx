/**
 * BriefcaseMedical (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { BriefcaseMedical } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function BriefcaseMedical({ size = 24, ...props }: IconProps) {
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
      <path d="M8.25 6.5L8.25 3L15.75 3L15.75 6.5M2 6.5L22 6.5L22 21L2 21L2 6.5Z" fill="none" />
      <path d="M10.5 10L13.5 10L13.5 12.5L16 12.5L16 15.5L13.5 15.5L13.5 18L10.5 18L10.5 15.5L8 15.5L8 12.5L10.5 12.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default BriefcaseMedical;
