/**
 * FlowDocuments (duotone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FlowDocuments } from "@keyline-icons/react/duotone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FlowDocuments({ size = 24, ...props }: IconProps) {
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
      <path d="M2 12L2 8C2 6.3431 3.3431 5 5 5L15 5" strokeOpacity={0.4} />
      <path d="M14 8L19 8C21.2092 8 23 9.7908 23 12L23 14.8038C23 15.9084 22.1046 16.8038 21 16.8038C20.649 16.8038 20.3042 16.7114 20.0002 16.5361C19.3919 16.1848 18.7022 16 18 16C16.741 16 15.5554 16.5928 14.8 17.6C13.6668 19.1108 11.8886 20 10 20C8.278 20 6.639 19.2601 5.5 17.9687C5.1778 17.6033 5 17.1329 5 16.6458L5 12C5 9.7908 6.7908 8 9 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />
    </svg>
  );
}

export default FlowDocuments;
