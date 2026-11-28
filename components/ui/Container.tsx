import * as React from "react";
import { cn } from "@/lib/utils";

export const Container = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("max-w-screen-xl mx-auto px-4 md:px-6", className)}
        {...props}
      />
    );
  }
);
Container.displayName = "Container";
