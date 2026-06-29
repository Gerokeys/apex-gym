"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { ComponentPropsWithoutRef, forwardRef } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

const buttonStyles = {
  base: "inline-flex items-center justify-center font-body font-semibold tracking-wider uppercase text-xs transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-apex-gold focus-visible:ring-offset-2 focus-visible:ring-offset-apex-black disabled:opacity-50 disabled:cursor-not-allowed",
  variant: {
    primary:
      "bg-apex-gold text-apex-black hover:bg-apex-gold-light active:bg-apex-gold-dark",
    secondary:
      "bg-apex-cream text-apex-black hover:bg-apex-cream-dark active:bg-white",
    ghost:
      "bg-transparent text-apex-cream hover:text-apex-gold border border-transparent hover:border-apex-gold/30",
    outline:
      "bg-transparent text-apex-cream border border-apex-border hover:border-apex-gold hover:text-apex-gold",
  },
  size: {
    sm: "h-9 px-5 text-[10px] gap-2",
    md: "h-11 px-7 gap-2.5",
    lg: "h-14 px-10 text-[11px] gap-3",
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      buttonStyles.base,
      buttonStyles.variant[variant],
      buttonStyles.size[size],
      className
    );

    if (href) {
      return (
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={classes}
        >
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export const MotionButton = motion.create(Button);
