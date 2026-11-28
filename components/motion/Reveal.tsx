"use client";

import React from "react";
import { m, HTMLMotionProps } from "motion/react";
import { motionTokens } from "@/lib/motion/tokens";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  cascade?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 24,
  duration = motionTokens.duration.base,
  className = "",
  ...props
}: RevealProps) {
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { y: distance, opacity: 0 };
      case "down":
        return { y: -distance, opacity: 0 };
      case "left":
        return { x: distance, opacity: 0 };
      case "right":
        return { x: -distance, opacity: 0 };
      case "none":
      default:
        return { opacity: 0 };
    }
  };

  return (
    <m.div
      initial={getInitialPosition()}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration,
        delay,
        ease: motionTokens.easing.easeOutExpo,
      }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}

