/**
 * CodePanel (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { CodePanel } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function CodePanel({ size = 24, ...props }: IconProps) {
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
      <path d="M18 4C19.6569 4 21 5.3431 21 7L21 17C21 18.6569 19.6569 20 18 20L6 20C4.3431 20 3 18.6569 3 17L3 16" fill="none" strokeOpacity={0.4} />
      <path d="M6.4286 4L3 8L6.4286 12M11 4L14.4286 8L11 12" fill="none" />
    </svg>
  );
}

export default CodePanel;
