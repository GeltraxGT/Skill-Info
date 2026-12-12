/**
 * Pentagon (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Pentagon } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Pentagon({ size = 24, ...props }: IconProps) {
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
      <path d="M3.0507 11.1725L6.0442 20.2995C6.1813 20.7176 6.5715 21.0003 7.0114 21.0003L16.9885 21.0003C17.4285 21.0003 17.8187 20.7176 17.9558 20.2995L20.9493 11.1725C21.0777 10.7808 20.9573 10.3503 20.6442 10.0822L12.6623 3.2446C12.2811 2.9181 11.7188 2.9181 11.3377 3.2446L3.3558 10.0822C3.0427 10.3503 2.9222 10.7808 3.0507 11.1725Z" fill="none" />
    </svg>
  );
}

export default Pentagon;
