/**
 * CarTaxiFrontOff (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { CarTaxiFrontOff } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function CarTaxiFrontOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20 20L3 20L3 12L12 12M5.0513 12L5.3518 11L6 6M18 20L19 20L19 22L18 22L18 20ZM5 20L6 20L6 22L5 22L5 20ZM5.3518 11L2.5 11M6 16L9 16M16.6569 12L21 12L21 16.3431M10.6569 6L18 6L18.6482 11L18.9487 12M9.1145 4.9735L10.5 2L13.5 2L15.3638 6M18.6482 11L21.5 11M1.7071 1.7071L22.2929 22.2929" fill="none" />
    </svg>
  );
}

export default CarTaxiFrontOff;
