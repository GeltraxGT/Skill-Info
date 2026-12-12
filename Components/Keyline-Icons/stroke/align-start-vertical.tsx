/**
 * AlignStartVertical (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { AlignStartVertical } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function AlignStartVertical({ size = 24, ...props }: IconProps) {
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
      <path d="M2 2V22M6 6V8C6 9.105 6.8954 10 8 10H12C13.1046 10 14 9.105 14 8V6C14 4.895 13.1046 4 12 4H8C6.8954 4 6 4.895 6 6ZM6 16V18C6 19.105 6.8954 20 8 20H20C21.1046 20 22 19.105 22 18V16C22 14.895 21.1046 14 20 14H8C6.8954 14 6 14.895 6 16Z" />
    </svg>
  );
}

export default AlignStartVertical;
