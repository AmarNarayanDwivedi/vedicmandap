import React from "react";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
  enableGlare?: boolean;
}

/**
 * Lightweight CSS-only card wrapper (replaces JS mouse-tracking tilt to avoid forced reflows).
 */
export function TiltCard({
  children,
  className = "",
  ...props
}: TiltCardProps) {
  return (
    <div className={`relative ${className}`} {...props}>
      {children}
    </div>
  );
}

