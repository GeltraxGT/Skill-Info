/**
 * FlowManualOperation (fill) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { FlowManualOperation } from "@keyline-icons/react/fill"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function FlowManualOperation({ size = 24, ...props }: IconProps) {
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
      <path d="M12 4L18.9972 4C20.3986 4 21.5864 4.7064 22.2925 5.7327C22.9986 6.7589 23.2339 8.1208 22.7331 9.4296L19.6717 17.4296C19.0793 18.9777 17.5934 20 15.9359 20L8.0641 20C6.4066 20 4.9207 18.9777 4.3283 17.4296L1.2669 9.4296C0.7661 8.1208 1.0014 6.7589 1.7075 5.7327C2.4136 4.7064 3.6014 4 5.0028 4Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}

export default FlowManualOperation;
