/**
 * SquareCursor (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { SquareCursor } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function SquareCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M6 3H18C19.6569 3 21 4.34315 21 6V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V6C3 4.34315 4.34315 3 6 3Z" />
      <path d="M9.88767 16.6457L7.02471 7.66244C6.89855 7.26656 7.27689 6.89543 7.6725 7.02702L16.6515 10.0135C17.0987 10.1623 17.1212 10.7838 16.6859 10.9643L12.9526 12.5116C12.8352 12.5602 12.7403 12.6508 12.6865 12.7654L10.8359 16.7071C10.6392 17.1262 10.0282 17.0866 9.88767 16.6457Z" />
    </svg>
  );
}

export default SquareCursor;
