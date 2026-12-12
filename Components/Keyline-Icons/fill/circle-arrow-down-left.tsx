/**
 * CircleArrowDownLeft (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { CircleArrowDownLeft } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function CircleArrowDownLeft({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      {...props}
    >
      <path d="M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM15.707 8.29297C15.3165 7.90244 14.6835 7.90244 14.293 8.29297L10 12.5859V9C10 8.44772 9.55229 8 9 8C8.44772 8 8 8.44772 8 9V14.5C8 15.3284 8.67157 16 9.5 16H15C15.5523 16 16 15.5523 16 15C16 14.4477 15.5523 14 15 14H11.4141L15.707 9.70703C16.0976 9.31651 16.0976 8.68349 15.707 8.29297Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}

export default CircleArrowDownLeft;
