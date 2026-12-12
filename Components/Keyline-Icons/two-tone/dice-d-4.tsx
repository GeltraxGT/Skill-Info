/**
 * DiceD4 (two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { DiceD4 } from "@keyline-icons/react/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function DiceD4({ size = 24, ...props }: IconProps) {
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
      <path d="M12 22L19.1943 22C20.6788 22 21.8764 21.168 22.5045 20.0393C23.132 18.9116 23.2122 17.4529 22.4623 16.1724L15.268 3.8869C14.5353 2.6357 13.2661 2.0001 12 2.0001C10.7339 2.0001 9.4647 2.6357 8.732 3.8869L1.5377 16.1724C0.7878 17.4529 0.868 18.9116 1.4955 20.0393C2.1236 21.168 3.3212 22 4.8057 22Z" fill="currentColor" fillOpacity={0.4} stroke="none" />
      <path d="M14.4051 4.3922C13.3181 2.536 10.6819 2.536 9.5949 4.3922L2.4006 16.6777C1.2854 18.5822 2.6307 21 4.8057 21L19.1943 21C21.3693 21 22.7146 18.5822 21.5994 16.6777L14.4051 4.3922ZM12 3L12 14M2.3693 19.553L12 14L21.6307 19.553" />
    </svg>
  );
}

export default DiceD4;
