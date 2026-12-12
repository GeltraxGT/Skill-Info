/**
 * SquareDashedPen (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { SquareDashedPen } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function SquareDashedPen({ size = 24, ...props }: IconProps) {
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
      <path d="M3 6C3 4.343 4.343 3 6 3M10.5 3H12.5M21 11.5V13.5M21 18C21 19.657 19.657 21 18 21M13.5 21H10.5M6 21C4.343 21 3 19.657 3 18M3 13.5V10.5" strokeOpacity={0.4} />
      <path d="M10.871 14.429L14.996 12.779C15.122 12.728 15.236 12.653 15.332 12.557L21.195 6.694C22.269 5.621 22.269 3.879 21.195 2.806C20.121 1.732 18.379 1.732 17.306 2.806L11.443 8.668C11.347 8.764 11.272 8.878 11.221 9.004L9.572 13.129C9.423 13.5 9.51 13.924 9.793 14.207C10.076 14.49 10.5 14.577 10.871 14.429Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />
    </svg>
  );
}

export default SquareDashedPen;
