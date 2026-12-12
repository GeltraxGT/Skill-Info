/**
 * ListPen (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { ListPen } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function ListPen({ size = 24, ...props }: IconProps) {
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
      <path d="M1 4L23 4M1 11L14.6361 11M1 18L10.1716 18" strokeOpacity={0.4} />
      <path d="M21.5607 13.5607L16.5355 18.5858L13 20L14.4142 16.4645L19.4393 11.4393C19.7207 11.158 20.1022 11 20.5 11C20.8978 11 21.2794 11.158 21.5607 11.4393C21.842 11.7206 22 12.1022 22 12.5C22 12.8978 21.842 13.2793 21.5607 13.5607Z" />
    </svg>
  );
}

export default ListPen;
