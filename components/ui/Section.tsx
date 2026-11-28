import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  alternate?: boolean;
  divider?: boolean;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, alternate, divider, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "py-16 md:py-24",
          alternate && "bg-warm-white",
          divider && "border-t border-sand/50",
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);
Section.displayName = "Section";
