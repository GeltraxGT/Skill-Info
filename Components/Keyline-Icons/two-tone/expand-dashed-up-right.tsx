/**
 * ExpandDashedUpRight (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ExpandDashedUpRight } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ExpandDashedUpRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11 18L21 18M18 21L21 18L18 15M6 13L6 3M9 6L6 3L3 6" />
      <path d="M13 3L14.3333 3M18.3333 3C19.8061 3 21 4.1939 21 5.6667M21 9.6667L21 11" strokeOpacity={0.4} />
    </svg>
  );
}

export default ExpandDashedUpRight;
