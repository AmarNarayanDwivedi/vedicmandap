import { cn } from "@/lib/utils";

interface JaaliPatternProps {
  className?: string;
  /** Additional inline styles for the wrapper */
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Jaali lattice pattern wrapper — applies the quadrefoil CSS pattern
 * defined in globals.css via the `.bg-jaali` utility class.
 * Used for the dark footer and CTA band sections.
 */
export function JaaliPattern({ className, style, children }: JaaliPatternProps) {
  return (
    <div className={cn("bg-jaali", className)} style={style}>
      {children}
    </div>
  );
}
