/**
 * Messages (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Messages } from "@keyline-icons/react/duotone"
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
      <path d="M17 10 C20.0939 10 23 12.0419 23 15 C23 16.1758 22.5089 17.2737 21.6768 18.1367 L21.4961 20.0928 C21.4656 20.4197 21.2765 20.7112 20.9902 20.8721 C20.7039 21.0329 20.3566 21.0425 20.0615 20.8984 L18.0605 19.9209 C17.7104 19.973 17.3556 20 17 20 C13.9061 20 11 17.9581 11 15 C11 12.0419 13.9061 10 17 10 Z" fill="currentColor" stroke="none" />
      <path d="M8.0633 13.955C7.8086 13.9305 7.5559 13.8959 7.3065 13.8515L4.1 15.25L3.798 12.3457C2.6405 11.4274 2 10.2356 2 9C2 6.2386 5.134 4 9 4C11.8401 4 14.3988 5.2258 15.4765 7.1027" strokeOpacity={0.4} />
    </svg>
  );
}

export default Messages;
