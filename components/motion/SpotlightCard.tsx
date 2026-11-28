"use client";

import React, { useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(176, 141, 79, 0.12)", // gold ambient glow
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.setProperty("--mx", `${x}px`);
        cardRef.current.style.setProperty("--my", `${y}px`);
        cardRef.current.style.setProperty("--spotlight-opacity", "1");
      }
    });
  };

  const handleMouseLeave = () => {
    requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.setProperty("--spotlight-opacity", "0");
      }
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden group ${className}`}
      style={
        {
          "--mx": "-999px",
          "--my": "-999px",
          "--spotlight-opacity": "0",
        } as React.CSSProperties
      }
      {...props}
    >
      {/* Subtle radial spotlight overlay following cursor */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          opacity: "var(--spotlight-opacity)",
          background: `radial-gradient(circle 320px at var(--mx) var(--my), ${spotlightColor}, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

