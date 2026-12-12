/**
 * MicPlus (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { MicPlus } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function MicPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M5 5C5 2.7909 6.7909 1 9 1L9 1C11.2091 1 13 2.7909 13 5L13 11C13 13.2091 11.2091 15 9 15L9 15C6.7909 15 5 13.2091 5 11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />
      <path d="M16 11C16 14.866 12.866 18 9 18C5.134 18 2 14.866 2 11M9 18L9 22M5 22L13 22M19 2L19 8M16 5L22 5" />
    </svg>
  );
}

export default MicPlus;
