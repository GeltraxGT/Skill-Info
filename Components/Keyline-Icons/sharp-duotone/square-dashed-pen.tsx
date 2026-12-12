/**
 * SquareDashedPen (sharp-duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { SquareDashedPen } from "@keyline-icons/react/sharp/duotone"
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
      fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="butt" strokeLinejoin="round"
      {...props}
    >
      <path d="M3 7V3H7M21 17V21H17M14.5 21H9.5M7 21H3V17M3 14.5V9.5M9.5 3H13.283M21 10.717V14.5" strokeOpacity={0.4} />
      <path d="M10.871 14.428L14.996 12.779C15.122 12.728 15.236 12.653 15.332 12.557L21.195 6.694C22.171 5.718 22.171 3.782 21.195 2.805C20.218 1.829 18.282 1.829 17.305 2.805L11.443 8.668C11.347 8.764 11.272 8.878 11.221 9.004L9.572 13.129C9.245 13.945 10.055 14.755 10.871 14.428Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />
    </svg>
  );
}

export default SquareDashedPen;
