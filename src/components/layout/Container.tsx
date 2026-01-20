import * as React from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
};

const containerSizes = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-screen-xl",
  full: "max-w-full",
};

export function Container({
  children,
  className = "",
  size = "lg",
}: ContainerProps) {
  const sizeClasses = containerSizes[size];
  return (
    <div className={`${sizeClasses} mx-auto ${className}`}>
      {children}
    </div>
  );
}
