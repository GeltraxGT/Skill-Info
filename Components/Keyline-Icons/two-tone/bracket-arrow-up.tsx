/**
 * BracketArrowUp (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { BracketArrowUp } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function BracketArrowUp({ size = 24, ...props }: IconProps) {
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
      <path d="M20 12.8907L20 18C20 20.2091 18.2091 22 16 22L8 22C5.7909 22 4 20.2091 4 18L4 12.8907" strokeOpacity={0.4} />
      <path d="M12 2.7693L12 12.8907M17.5 7.83L12.3686 2.1641C12.1704 1.9453 11.8296 1.9453 11.6314 2.1641L6.5 7.83" />
    </svg>
  );
}

export default BracketArrowUp;
