import { Text } from "@/components/ui/Typography";

export function EmptyState() {
  return (
    <div className="text-center py-12">
      <Text variant="muted" className="text-lg">
        No posts found
      </Text>
    </div>
  );
}
