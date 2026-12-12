/**
 * BraceLeft (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { BraceLeft } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function BraceLeft({ size = 24, ...props }: IconProps) {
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
      <path d="M14 2C12.8954 2 12 2.8954 12 4L12 8.9645C12 9.4949 11.7893 10.0036 11.4142 10.3787L10.1464 11.6464C10.0527 11.7402 10 11.8674 10 12C10 12.1326 10.0527 12.2598 10.1464 12.3536L11.4142 13.6213C11.7893 13.9964 12 14.5051 12 15.0355L12 20C12 21.1046 12.8954 22 14 22" fill="none" />
    </svg>
  );
}

export default BraceLeft;
