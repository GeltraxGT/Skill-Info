/**
 * ExpandDashedUpRightBox (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ExpandDashedUpRightBox } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ExpandDashedUpRightBox({ size = 24, ...props }: IconProps) {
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
      <path d="M6 13L6 3M9 6L6 3L3 6M11 18L21 18M18 21L21 18L18 15" />
      <path d="M16 3L18 3M21 6L21 8M18 11L16 11M13 6L13 8" strokeOpacity={0.4} />
    </svg>
  );
}

export default ExpandDashedUpRightBox;
