/**
 * GarageOpen (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { GarageOpen } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function GarageOpen({ size = 24, ...props }: IconProps) {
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
      <path d="M11.66 1.06C11.916 0.967 12.201 0.982 12.447 1.105L22.447 6.105C22.786 6.275 23 6.621 23 7V22C23 22.552 22.552 23 22 23H2C1.448 23 1 22.552 1 22V7C1 6.621 1.214 6.275 1.553 6.105L11.553 1.105L11.66 1.06Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M6 22H2V7L12 2L22 7V22H18M18 22V11H6V22M18 22H6M22 7H2" />
    </svg>
  );
}

export default GarageOpen;
