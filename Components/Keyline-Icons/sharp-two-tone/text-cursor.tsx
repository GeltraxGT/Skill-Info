/**
 * TextCursor (sharp-two-tone) from @keyline-icons/react 3.5.0, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import { TextCursor } from "@keyline-icons/react/sharp/two-tone"
 * See ../LICENSE-Keyline-Icons.md
 */
import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
};

export function TextCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M12 4.25C11.5556 3.6875 10.1333 2 8 2L7 2M12 4.25C12.4444 3.6875 13.8667 2 16 2L17 2M12 4.25L12 19.75M12 19.75C12.4444 20.3125 13.8667 22 16 22L17 22M12 19.75C11.5556 20.3125 10.1333 22 8 22L7 22" fill="none" />
    </svg>
  );
}

export default TextCursor;
