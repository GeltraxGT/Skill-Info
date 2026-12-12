/**
 * Bike2Off (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { Bike2Off } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function Bike2Off({ size = 24, ...props }: IconProps) {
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
      <path d="M19.6465 19.6465C19.1443 19.8736 18.5869 20 18 20C15.7909 20 14 18.2091 14 16C14 15.4131 14.1264 14.8557 14.3535 14.3535M10 16C10 18.2091 8.2091 20 6 20C3.7909 20 2 18.2091 2 16C2 13.7909 3.7909 12 6 12C8.2091 12 10 13.7909 10 16ZM7.2914 7.2914C7.5872 7.9108 8.0892 8.4128 8.7086 8.7086M5.7403 16.6061L6 16L9 9M16.4994 12.291C16.9628 12.1034 17.4693 12 18 12C20.2091 12 22 13.7909 22 16C22 16.5307 21.8966 17.0372 21.709 17.5006M13.6569 9L15.8462 9M15.7071 3.7071L16 4L18 6L15 7L15.8462 9M1.7071 1.7071L22.2929 22.2929" fill="none" />
    </svg>
  );
}

export default Bike2Off;
