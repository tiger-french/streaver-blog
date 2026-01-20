import * as React from "react";

type BadgeVariant = "default" | "secondary" | "outline";
type BadgeSize = "default" | "sm" | "lg";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
};

const badgeVariants: Record<BadgeVariant, string> = {
  default:
    "bg-black text-white dark:bg-zinc-50 dark:text-black",
  secondary:
    "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50",
  outline:
    "border border-zinc-200 dark:border-zinc-800 bg-transparent",
};

const badgeSizes: Record<BadgeSize, string> = {
  default: "px-2.5 py-0.5 text-xs",
  sm: "px-2 py-0.5 text-xs",
  lg: "px-3 py-1 text-sm",
};

export function Badge({
  children,
  variant = "default",
  size = "default",
  className = "",
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center rounded-full font-medium transition-colors";
  const classes = `${baseClasses} ${badgeVariants[variant]} ${badgeSizes[size]} ${className}`;

  return <span className={classes}>{children}</span>;
}
