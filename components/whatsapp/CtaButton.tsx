"use client";

import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";

export interface CtaButtonProps {
  text?: string;
  context?: string;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export function CtaButton({
  text = "Plan My Ceremony",
  context,
  className,
  variant,
  size = "lg",
  onClick,
}: CtaButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (context) {
      const link = buildWhatsAppLink({ pageContext: context });
      trackWhatsAppClick(window.location.pathname, "cta_button");
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      window.dispatchEvent(new Event("open-enquiry"));
    }
  };

  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      onClick={handleClick}
    >
      {text}
    </Button>
  );
}

export default CtaButton;
