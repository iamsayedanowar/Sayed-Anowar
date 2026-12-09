"use client";

import { useEffect, useImperativeHandle } from "react";
import { motion, useAnimation } from "motion/react";

export type ChevronsUpDownIconHandle = {
  startAnimation: () => void;
  stopAnimation: () => void;
};

export type ChevronsUpDownIconProps = React.ComponentPropsWithoutRef<"svg"> & {
  ref?: React.Ref<ChevronsUpDownIconHandle>;
  duration?: number;
  open?: boolean;
};

export function ChevronsUpDownIcon({
  ref,
  duration = 0.3,
  open,
  ...props
}: ChevronsUpDownIconProps) {
  const controls = useAnimation();
  const isExpanded = !!open;

  useImperativeHandle(ref, () => {
    return {
      startAnimation: () => controls.start("animate"),
      stopAnimation: () => controls.start("normal"),
    };
  });

  useEffect(() => {
    if (open === undefined) return;
    controls.start(open ? "animate" : "normal");
  }, [controls, open]);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <motion.path
        d={isExpanded ? "M7 20L12 15L17 20" : "M7 15L12 20L17 15"}
        variants={{
          normal: {
            d: "M7 15L12 20L17 15",
          },
          animate: {
            d: "M7 20L12 15L17 20",
          },
        }}
        initial={isExpanded ? "animate" : "normal"}
        animate={controls}
        transition={{
          duration,
        }}
      />
      <motion.path
        d={isExpanded ? "M7 4L12 9L17 4" : "M7 9L12 4L17 9"}
        variants={{
          normal: {
            d: "M7 9L12 4L17 9",
          },
          animate: {
            d: "M7 4L12 9L17 4",
          },
        }}
        initial={isExpanded ? "animate" : "normal"}
        animate={controls}
        transition={{
          duration,
        }}
      />
    </svg>
  );
}
