/**
 * Messages (stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Messages } from "@keyline-icons/react"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Messages({ size = 24, ...props }: IconProps) {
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
      <path d="M20.7157 17.6765 C21.5425 16.9419 22 15.9885 22 15 C22 12.7909 19.7614 11 17 11 C14.2386 11 12 12.7909 12 15 C12 17.2091 14.2386 19 17 19 C17.4078 19 17.814 18.9601 18.2096 18.8812 L20.5 20 L20.7157 17.6765 ZM8.0633 13.955 C7.8086 13.9305 7.5559 13.8959 7.3065 13.8515 L4.1 15.25 L3.798 12.3457 C2.6405 11.4274 2 10.2356 2 9 C2 6.2386 5.134 4 9 4 C11.8401 4 14.3988 5.2258 15.4765 7.1027" fill="none" />
    </svg>
  );
}

export default Messages;
