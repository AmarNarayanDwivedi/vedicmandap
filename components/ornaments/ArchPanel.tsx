import { cn } from "@/lib/utils";

interface ArchPanelProps {
  children?: React.ReactNode;
  className?: string;
  /** Whether to render an offset gold keyline frame */
  withKeyline?: boolean;
  /** Whether to render fine corner frame brackets */
  withCornerFrames?: boolean;
  /** Whether to show a faint lotus watermark in the background */
  withWatermark?: boolean;
}

/**
 * ArchPanel — Cusped temple-arch container mask with offset gold keyline
 * Matching item 8 on the Ornament Styleboard.
 */
export function ArchPanel({
  children,
  className,
  withKeyline = true,
  withCornerFrames = false,
  withWatermark = false,
}: ArchPanelProps) {
  return (
    <div className={cn("relative group", className)}>
      {/* Offset gold keyline */}
      {withKeyline && (
        <div
          className="absolute -inset-2 rounded-t-full border border-gold/35 pointer-events-none transition-all duration-300 group-hover:border-gold/60"
          aria-hidden="true"
        />
      )}

      {/* Main Arch Container */}
      <div className="relative w-full h-full rounded-t-full overflow-hidden bg-sand/20 border border-gold/40">
        {/* Optional Faint Lotus Watermark */}
        {withWatermark && (
          <div
            className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            <svg width="180" height="180" viewBox="0 0 32 32" fill="none" className="text-gold">
              <path d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z" fill="currentColor"/>
              <path d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z" fill="currentColor"/>
              <path d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z" fill="currentColor"/>
            </svg>
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
}

