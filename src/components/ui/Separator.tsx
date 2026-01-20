import * as React from "react";

type SeparatorProps = {
  orientation?: "horizontal" | "vertical";
  className?: string;
};

export function Separator({
  orientation = "horizontal",
  className = "",
}: SeparatorProps) {
  const baseClasses =
    "border-zinc-200 dark:border-zinc-800";
  const orientationClasses =
    orientation === "horizontal"
      ? "w-full border-t"
      : "h-full border-l";
  const classes = `${baseClasses} ${orientationClasses} ${className}`;

  return <div className={classes} role="separator" />;
}
