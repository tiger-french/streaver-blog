import * as React from "react";
import { Container } from "./Container";

type PageWrapperProps = {
  children: React.ReactNode;
  className?: string;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
};

export function PageWrapper({
  children,
  className = "",
  containerSize = "lg",
}: PageWrapperProps) {
  return (
    <div className={`min-h-screen bg-zinc-50 dark:bg-black py-8 px-4 sm:px-6 lg:px-8 ${className}`}>
      <Container size={containerSize}>{children}</Container>
    </div>
  );
}
