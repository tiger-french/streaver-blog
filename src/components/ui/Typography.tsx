import * as React from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingProps = {
  level: HeadingLevel;
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

const headingSizes: Record<HeadingLevel, string> = {
  1: "text-4xl font-bold",
  2: "text-3xl font-bold",
  3: "text-2xl font-semibold",
  4: "text-xl font-semibold",
  5: "text-lg font-semibold",
  6: "text-base font-semibold",
};

export function Heading({
  level,
  children,
  className = "",
  as,
}: HeadingProps) {
  const baseClasses = "text-black dark:text-zinc-50";
  const sizeClasses = headingSizes[level];
  const classes = `${baseClasses} ${sizeClasses} ${className}`;

  const Component: HeadingTag = as ?? (`h${level}` as HeadingTag);

  return <Component className={classes}>{children}</Component>;
}

type TextProps = {
  children: React.ReactNode;
  variant?: "default" | "muted" | "small" | "large";
  className?: string;
  as?: "p" | "span" | "div";
};

const textVariants: Record<NonNullable<TextProps["variant"]>, string> = {
  default: "text-base text-black dark:text-zinc-50",
  muted: "text-sm text-zinc-600 dark:text-zinc-400",
  small: "text-xs text-zinc-500 dark:text-zinc-500",
  large: "text-lg text-black dark:text-zinc-50",
};

export function Text({
  children,
  variant = "default",
  className = "",
  as: Component = "p",
}: TextProps) {
  const classes = `${textVariants[variant]} ${className}`;

  return <Component className={classes}>{children}</Component>;
}
