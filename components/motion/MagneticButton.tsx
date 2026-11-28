"use client";

import React, { useRef, useState } from "react";
import { m, HTMLMotionProps } from "motion/react";
import { motionTokens } from "@/lib/motion/tokens";

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  maxPull?: number; // max offset in px (default 8)
  className?: string;
}

export function MagneticButton({
  children,
  maxPull = 8,
  className = "",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const deltaX = (clientX - centerX) / (width / 2);
    const deltaY = (clientY - centerY) / (height / 2);
    setPosition({
      x: deltaX * maxPull,
      y: deltaY * maxPull,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <m.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", ...motionTokens.spring.stiff }}
      className={`relative overflow-hidden cursor-pointer select-none ${className}`}
      {...props}
    >
      {children}
    </m.button>
  );
}

