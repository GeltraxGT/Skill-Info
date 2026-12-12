/**
 * Sneaker (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Sneaker } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Sneaker({ size = 24, ...props }: IconProps) {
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
      <path d="M9.56 4.68L12.386 7.69M18.562 12.4L15.125 10.12L14.099 9.44C13.969 9.35 13.849 9.25 13.741 9.13L12.386 7.69M18.562 12.4L19.414 12.97C21.022 14.04 21.999 15.92 21.999 17.93C21.999 18.52 21.551 19 20.999 19H6.821L2 18.78L2.268 14.15L2.774 9.31L7.833 10.38L12.386 7.69M15.125 10.12L12.595 12.86M2.268 14.15C3.785 14.33 6.821 15.55 6.821 19M18.562 12.4L16.643 14.47" />
    </svg>
  );
}

export default Sneaker;
