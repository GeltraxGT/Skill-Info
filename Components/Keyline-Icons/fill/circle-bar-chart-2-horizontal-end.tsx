/**
 * CircleBarChart2HorizontalEnd (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { CircleBarChart2HorizontalEnd } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function CircleBarChart2HorizontalEnd({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12ZM8 7C7.4477 7 7 7.4477 7 8C7 8.5523 7.4477 9 8 9L16 9C16.5523 9 17 8.5523 17 8C17 7.4477 16.5523 7 16 7ZM10.6667 11C10.1144 11 9.6667 11.4477 9.6667 12C9.6667 12.5523 10.1144 13 10.6667 13L16 13C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11ZM13.3333 15C12.781 15 12.3333 15.4477 12.3333 16C12.3333 16.5523 12.781 17 13.3333 17L16 17C16.5523 17 17 16.5523 17 16C17 15.4477 16.5523 15 16 15Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}

export default CircleBarChart2HorizontalEnd;
