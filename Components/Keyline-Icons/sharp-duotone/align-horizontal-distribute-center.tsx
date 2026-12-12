/**
 * AlignHorizontalDistributeCenter (sharp-duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { AlignHorizontalDistributeCenter } from "@keyline-icons/react/sharp/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function AlignHorizontalDistributeCenter({ size = 24, ...props }: IconProps) {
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
      <path d="M10 4C10.552 4 11 4.448 11 5V19C11 19.552 10.552 20 10 20H4C3.448 20 3 19.552 3 19V5C3 4.448 3.448 4 4 4H10ZM20 6C20.552 6 21 6.448 21 7V17C21 17.552 20.552 18 20 18H14C13.448 18 13 17.552 13 17V7C13 6.448 13.448 6 14 6H20Z" fill="currentColor" fillOpacity={0.4} />
      <path d="M8 19V23H6V19H8ZM18 17V23H16V17H18ZM18 1V7H16V1H18Z" fill="currentColor" />
      <path d="M8 1V5H6V1H8Z" fill="currentColor" />
    </svg>
  );
}

export default AlignHorizontalDistributeCenter;
