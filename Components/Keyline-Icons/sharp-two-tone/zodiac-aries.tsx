/**
 * ZodiacAries (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ZodiacAries } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ZodiacAries({ size = 24, ...props }: IconProps) {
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
      <path d="M3 7L3 6C3 4.3431 4.3431 3 6 3C7.4961 3 8.7635 4.1023 8.971 5.5839L11.0097 20.1387C11.0788 20.6326 11.5013 21 12 21C12.4987 21 12.9212 20.6326 12.9903 20.1387L15.029 5.5839C15.2365 4.1023 16.5039 3 18 3C19.6569 3 21 4.3431 21 6L21 7" fill="none" />
    </svg>
  );
}

export default ZodiacAries;
