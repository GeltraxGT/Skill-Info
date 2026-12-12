"use client";

import { cn } from "@/lib/utils";
import { type Transition, motion } from "motion/react";
import {
  Children,
  cloneElement,
  type ReactElement,
  useEffect,
  useRef,
  useState,
  useId,
} from "react";

type AnimatedBackgroundProps = {
  children:
    | ReactElement<{ "data-id": string }>[]
    | ReactElement<{ "data-id": string }>;
  defaultValue?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
};

const DEFAULT_TRANSITION: Transition = {
  type: "spring",
  bounce: 0.15,
  duration: 0.4,
};

export default function AnimatedBackground({
  children,
  defaultValue,
  onValueChange,
  className,
  transition = DEFAULT_TRANSITION,
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const uniqueId = useId();
  const prevActiveId = useRef<string | null>(null);

  const handleSetActiveId = (id: string | null) => {
    prevActiveId.current = activeId;
    setActiveId(id);
    onValueChange?.(id);
  };

  useEffect(() => {
    if (defaultValue !== undefined) {
      setActiveId(defaultValue);
    }
  }, [defaultValue]);

  // When moving between items, skip opacity animation (just slide).
  // Only fade when entering from nothing or exiting to nothing.
  const isTransferring = activeId !== null && prevActiveId.current !== null;

  return Children.map(children, (child: any, index) => {
    const id = child.props["data-id"];

    const interactionProps = enableHover
      ? {
          onMouseEnter: () => handleSetActiveId(id),
          onMouseLeave: () => handleSetActiveId(null),
        }
      : {
          onClick: () => handleSetActiveId(id),
        };

    return cloneElement(
      child,
      {
        key: index,
        className: cn("relative", child.props.className),
        "aria-selected": activeId === id,
        "data-checked": activeId === id ? "true" : "false",
        ...interactionProps,
      },
      <>
        {activeId === id && (
          <motion.div
            layoutId={`background-${uniqueId}`}
            layout="position"
            className={cn("absolute inset-0 will-change-transform", className)}
            data-slot="animated-background"
            transition={transition}
            initial={{ opacity: isTransferring ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        <span className="relative z-10">{child.props.children}</span>
      </>,
    );
  });
}
