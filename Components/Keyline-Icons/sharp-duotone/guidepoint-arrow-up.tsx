/**
 * GuidepointArrowUp (sharp-duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { GuidepointArrowUp } from "@keyline-icons/react/sharp/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function GuidepointArrowUp({ size = 24, ...props }: IconProps) {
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
      <path d="M5 13C7.209 13 9 14.79 9 17C9 19.21 7.209 21 5 21C2.791 21 1 19.21 1 17C1 14.79 2.791 13 5 13ZM19 13C21.209 13 23 14.79 23 17C23 19.21 21.209 21 19 21C16.791 21 15 19.21 15 17C15 14.79 16.791 13 19 13Z" fill="currentColor" fillOpacity={0.4} />
      <path d="M15.999 16V18H7.999V16H15.999ZM12.005 3C12.275 3.03 12.635 3.19 12.8 3.41L17.285 9.41C17.483 9.67 17.514 10.08 17.411 10.39C17.241 10.73 16.863 11 16.485 11H7.512C7.134 11 6.787 10.79 6.617 10.45C6.448 10.11 6.485 9.71 6.711 9.41L11.228 3.36C11.392 3.19 11.768 3.02 12.005 3Z" fill="currentColor" />
    </svg>
  );
}

export default GuidepointArrowUp;
