/**
 * BriefcaseOff (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { BriefcaseOff } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function BriefcaseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M8.25 3L15.75 3L15.75 6.5M2 10.5C4.0312 11.6425 8.1252 12.2049 12.1871 12.1871M16.4775 11.9578L17.4665 11.8096C19.3378 11.5292 20.9464 11.0926 22 10.5M9.5 12.1132L9.5 15.5L14.5 15.5L14.5 14.5M21 21L2 21L2 6.5L6.5 6.5M11.1569 6.5L12.1569 6.5L22 6.5L22 16.3431L22 17.3431M1.7071 1.7071L22.2929 22.2929" />
    </svg>
  );
}

export default BriefcaseOff;
