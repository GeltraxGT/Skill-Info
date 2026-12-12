/**
 * FolderCog (sharp-stroke) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FolderCog } from "@keyline-icons/react/sharp"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FolderCog({ size = 24, ...props }: IconProps) {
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
      <path d="M10 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 9M19.6667 16C19.6667 17.4728 18.4728 18.6667 17 18.6667C15.5272 18.6667 14.3333 17.4728 14.3333 16C14.3333 14.5272 15.5272 13.3333 17 13.3333C18.4728 13.3333 19.6667 14.5272 19.6667 16ZM19.99 16L22 16M19.1142 18.1142L20.5355 19.5355M17 18.99L17 21M14.8858 18.1142L13.4645 19.5355M14.01 16L12 16M14.8858 13.8858L13.4645 12.4645M17 13.01L17 11M19.1142 13.8858L20.5355 12.4645" />
    </svg>
  );
}

export default FolderCog;
