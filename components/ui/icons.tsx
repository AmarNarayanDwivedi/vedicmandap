import { cn } from "@/lib/utils";

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
  strokeWidth?: number;
}

/**
 * Sacred Brand Icon Library
 * Custom inline SVGs with ~1.5px stroke matching the Brand Style Guide.
 * Replaces Lucide and generic off-the-shelf icon sets.
 */

export function DiyaIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M12 2C12 2 9.5 5.5 9.5 8C9.5 9.4 10.6 10.5 12 10.5C13.4 10.5 14.5 9.4 14.5 8C14.5 5.5 12 2 12 2Z" fill="#B4322B" stroke="#B4322B" strokeWidth="0.5" />
      <path d="M4 13C4 16.5 7.5 19.5 12 19.5C16.5 19.5 20 16.5 20 13H4Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3" y1="13" x2="21" y2="13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M10 19.5L9 22H15L14 19.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function KalashIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      {/* Coconut atop mango leaves */}
      <circle cx="12" cy="5" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <path d="M7 8C8.5 7 10 7.5 12 8C14 7.5 15.5 7 17 8" stroke={color} strokeWidth={strokeWidth} />
      {/* Neck rim */}
      <path d="M8 9H16L17.5 11H6.5L8 9Z" stroke={color} strokeWidth={strokeWidth} />
      {/* Round Pot Body */}
      <path d="M6.5 11C5 13.5 5 17 8 19.5C9.5 20.5 14.5 20.5 16 19.5C19 17 19 13.5 17.5 11" stroke={color} strokeWidth={strokeWidth} />
      {/* Sacred Swastika / Thread dot */}
      <circle cx="12" cy="15" r="1.5" fill={color} />
      {/* Base */}
      <path d="M9 20.5L8.5 22H15.5L15 20.5" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

export function MandapIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      {/* Canopy Dome */}
      <path d="M12 2L3 8H21L12 2Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M12 2V5" stroke={color} strokeWidth={strokeWidth} />
      {/* 4 Pillars */}
      <line x1="5" y1="8" x2="5" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="8" y1="8" x2="8" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="16" y1="8" x2="16" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="19" y1="8" x2="19" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Base Platform */}
      <line x1="2" y1="21" x2="22" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Floral Garland Swag */}
      <path d="M5 11Q12 14 19 11" stroke={color} strokeWidth="1" strokeDasharray="1.5 2" />
    </svg>
  );
}

export function HavanKundIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      {/* Agni Sacred Flames */}
      <path d="M12 3C12 3 10 6 10 8C10 9.1 10.9 10 12 10C13.1 10 14 9.1 14 8C14 6 12 3 12 3Z" fill="#B4322B" />
      <path d="M9.5 7C9.5 7 8 9 8 10.5C8 11.3 8.7 12 9.5 12C10.3 12 11 11.3 11 10.5C11 9 9.5 7 9.5 7Z" fill="#D4A96A" />
      <path d="M14.5 7C14.5 7 13 9 13 10.5C13 11.3 13.7 12 14.5 12C15.3 12 16 11.3 16 10.5C16 9 14.5 7 14.5 7Z" fill="#D4A96A" />
      {/* Stepped Kund Rim */}
      <path d="M3 13H21L18 21H6L3 13Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <line x1="5" y1="16" x2="19" y2="16" stroke={color} strokeWidth={strokeWidth} />
      <line x1="1" y1="13" x2="23" y2="13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="4" y1="21" x2="20" y2="21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function MarigoldIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill={color} />
      {/* Radiating Petal Clusters */}
      <circle cx="12" cy="6" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="12" cy="18" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="6" cy="12" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="18" cy="12" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="7.7" cy="7.7" r="2.2" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="16.3" cy="7.7" r="2.2" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="7.7" cy="16.3" r="2.2" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="16.3" cy="16.3" r="2.2" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

export function LotusIcon({ size = 24, className, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z" fill={color} />
      <path d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z" fill={color} fillOpacity="0.6" />
      <path d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z" fill={color} fillOpacity="0.6" />
      <path d="M16 24.5 L16 28" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M12 2L4 5V11C4 16.5 7.5 21 12 22C16.5 21 20 16.5 20 11V5L12 2Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M9 11.5L11 13.5L15 9.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LocationPinIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="12" cy="9" r="2.5" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

export function CalendarIcon({ size = 24, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="3" y1="10" x2="21" y2="10" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="8" cy="14" r="1" fill={color} />
      <circle cx="12" cy="14" r="1" fill={color} />
      <circle cx="16" cy="14" r="1" fill={color} />
      <circle cx="8" cy="17" r="1" fill={color} />
      <circle cx="12" cy="17" r="1" fill={color} />
    </svg>
  );
}

export function WhatsAppIcon({ size = 24, className, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.38 5.07L2 22l4.93-1.36A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2ZM16.91 15.57c-.19.51-1.09.98-1.51 1.01-.38.03-.75.17-2.6-.55-2.2-.85-3.58-3.09-3.69-3.23-.11-.14-.92-1.2-.92-2.3 0-1.1.59-1.65.81-1.88.22-.23.47-.29.63-.29.16 0 .31 0 .45.01.17.01.39-.05.61.5.22.55.75 1.65.81 1.77.06.12.1.26.01.4-.09.14-.14.23-.26.37-.12.14-.25.28-.36.39-.12.11-.24.23-.12.44.13.21.63 1 1.37 1.66.96.85 1.76 1.12 1.98 1.24.21.11.34.09.47-.05.13-.14.61-.69.76-.9.15-.21.3-.18.5-.11.2.09 1.25.61 1.46.72.21.11.35.16.4.25.06.08.06.46-.12.95Z" />
    </svg>
  );
}

export function ChatBubbleIcon({ size = 20, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M21 11.5C21 16.1944 16.9706 20 12 20C10.4571 20 9.00696 19.6322 7.74418 18.9882L3 20L4.35478 16.4876C3.50428 15.0487 3 13.3424 3 11.5C3 6.80558 7.02944 3 12 3C16.9706 3 21 6.80558 21 11.5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DocumentIcon({ size = 20, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M14 2V8H20" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <line x1="8" y1="13" x2="16" y2="13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="8" y1="17" x2="13" y2="17" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function UsersIcon({ size = 20, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M16 21V19C16 17.8954 15.1046 17 14 17H6C4.89543 17 4 17.8954 4 19V21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="10" cy="9" r="4" stroke={color} strokeWidth={strokeWidth} />
      <path d="M22 21V19C21.9986 18.177 21.4284 17.4725 20.62 17.29" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M16 5.13C17.0252 5.37893 17.7554 6.2974 17.7554 7.355C17.7554 8.4126 17.0252 9.33107 16 9.58" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon({ size = 16, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <line x1="2" y1="12" x2="22" y2="12" stroke={color} strokeWidth={strokeWidth} />
      <path d="M12 2A15.3 15.3 0 0 1 16 12A15.3 15.3 0 0 1 12 22A15.3 15.3 0 0 1 8 12A15.3 15.3 0 0 1 12 2Z" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  );
}

export function CheckCircleIcon({ size = 16, className, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <path d="M8 12L11 15L16 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className, color = "currentColor", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, className, color = "currentColor", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

