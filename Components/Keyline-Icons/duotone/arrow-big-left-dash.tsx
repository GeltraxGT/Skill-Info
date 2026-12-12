/**
 * ArrowBigLeftDash (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ArrowBigLeftDash } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ArrowBigLeftDash({ size = 24, ...props }: IconProps) {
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
      <path d="M8.58576 3.58587C9.1577 3.01401 10.018 2.84267 10.7654 3.15228C11.5126 3.46196 11.9998 4.19117 11.9998 4.99993L11.9998 6.99993L16.9998 6.99993C18.1043 7.00004 18.9998 7.89544 18.9998 8.99993L18.9998 14.9999C18.9998 16.1044 18.1043 16.9998 16.9998 16.9999L11.9998 16.9999L11.9998 18.9999C11.9998 19.8087 11.5126 20.5379 10.7654 20.8476C10.018 21.1572 9.1577 20.9858 8.58576 20.414L1.58576 13.414C0.804751 12.633 0.804742 11.3669 1.58576 10.5859L8.58576 3.58587Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M22 8L22 16" fill="none" />
    </svg>
  );
}

export default ArrowBigLeftDash;
