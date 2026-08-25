import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "accent" | "dark" | "light" | "outline" | "success";
  size?: "sm" | "md";
}

export function Badge({
  children,
  className,
  variant = "accent",
  size = "sm",
  ...props
}: BadgeProps) {
  const variantClasses = {
    accent: "bg-accent-soft text-accent border border-accent/20",
    dark: "bg-surface-3 text-text-on-dark-muted border border-border-dark",
    light: "bg-paper text-text-on-light-muted border border-border-light",
    outline: "bg-transparent text-text-on-dark-muted border border-border-dark",
    success: "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20",
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-xs font-semibold tracking-wider uppercase",
    md: "px-4 py-1.5 text-sm font-semibold tracking-wide",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill transition-colors select-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
