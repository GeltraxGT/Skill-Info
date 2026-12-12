/**
 * FlowDocument (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FlowDocument } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FlowDocument({ size = 24, ...props }: IconProps) {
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
      <path d="M5 5L19 5C20.6569 5 22 6.3431 22 8L22 15.0346C22 15.5868 21.5523 16.0346 21 16.0346C20.8304 16.0346 20.6635 15.9914 20.5152 15.9092C19.4395 15.3129 18.2299 15 17 15C15.1384 15 13.3481 15.7161 12 17C10.6519 18.2839 8.8616 19 7 19C5.3046 19 3.6627 18.4058 2.36 17.3207C2.1319 17.1307 2 16.8492 2 16.5523L2 8C2 6.3431 3.3431 5 5 5Z" />
    </svg>
  );
}

export default FlowDocument;
