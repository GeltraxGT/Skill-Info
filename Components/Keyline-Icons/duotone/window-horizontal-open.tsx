/**
 * WindowHorizontalOpen (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { WindowHorizontalOpen } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function WindowHorizontalOpen({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      {...props}
    >
      <path d="M20 4C21.1046 4 22 4.895 22 6V18C22.5523 18 23 18.448 23 19C23 19.552 22.5523 20 22 20H2C1.4477 20 1 19.552 1 19C1 18.448 1.4477 18 2 18V6C2 4.895 2.8954 4 4 4H20ZM13 18H20V6H13V18Z" fill="currentColor" fillOpacity={0.4} fillRule="evenodd" clipRule="evenodd" />
      <path d="M11 13V18H4V13H11ZM11 6V11H4V6H11Z" fill="currentColor" />
    </svg>
  );
}

export default WindowHorizontalOpen;
