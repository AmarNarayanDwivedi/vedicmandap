import * as React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "whatsapp" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  arrow?: boolean;
}

const buttonVariants = {
  primary:
    "bg-vermilion hover:bg-[#8F2420] text-[#FAF6EE] shadow-sm border border-transparent font-heading tracking-wide",
  secondary:
    "bg-transparent border border-gold/70 hover:border-gold hover:bg-gold/10 text-charcoal font-heading tracking-wide",
  whatsapp:
    "bg-[#1FA463] hover:bg-[#198852] text-white shadow-sm border border-transparent",
  outline:
    "bg-transparent border border-charcoal/20 hover:border-gold text-charcoal",
  ghost:
    "hover:bg-sand/40 text-charcoal",
};

const buttonSizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      arrow = true,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
      buttonVariants[variant],
      buttonSizes[size],
      className
    );

    const content = (
      <>
        {variant === "whatsapp" && <WhatsAppIcon size={18} className="text-white shrink-0" />}
        <span>{children}</span>
        {arrow && (variant === "primary" || variant === "secondary") && (
          <ArrowRightIcon size={15} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </>
    );

    if (href) {
      return (
        <Link href={href} className={classes}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
