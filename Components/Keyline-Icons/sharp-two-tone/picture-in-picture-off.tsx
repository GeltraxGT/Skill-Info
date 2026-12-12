/**
 * PictureInPictureOff (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { PictureInPictureOff } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function PictureInPictureOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21 21H12C11.448 21 11 20.552 11 20V12C11 11.724 11.112 11.474 11.293 11.293L21 21ZM14.657 11H22C22.552 11 23 11.448 23 12V19.343L14.657 11ZM21 9V5H9.657H8.657V3H9.657H22C22.552 3 23 3.448 23 4V9H21Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M4 4H2V20H9M20 20H12V12M1.707 1.707L22.293 22.293" />
    </svg>
  );
}

export default PictureInPictureOff;
