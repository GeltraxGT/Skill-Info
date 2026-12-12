/**
 * Construction (sharp-fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Construction } from "@keyline-icons/react/sharp/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Construction({ size = 24, ...props }: IconProps) {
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
      <path d="M2 3L22 3C22.5523 3 23 3.4477 23 4L23 11C23 11.5523 22.5523 12 22 12L2 12C1.4477 12 1 11.5523 1 11L1 4C1 3.4477 1.4477 3 2 3ZM5.0858 10L7.9142 10L12.9142 5L10.0858 5L5.0858 10ZM11.0858 10L13.9142 10L18.9142 5L16.0858 5L11.0858 10Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />
      <path d="M6 11L6 20M18 11L18 20M3 20L9 20M15 20L21 20" fill="none" />
    </svg>
  );
}

export default Construction;
