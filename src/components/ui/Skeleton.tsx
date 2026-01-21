type SkeletonProps = {
  className?: string;
  variant?: "text" | "rectangular" | "circular";
};

export function Skeleton({
  className = "",
  variant = "rectangular",
}: SkeletonProps) {
  const baseClasses = "bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse";
  
  const variantClasses = {
    text: "h-4",
    rectangular: "",
    circular: "rounded-full",
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      aria-label="Loading..."
    />
  );
}
