import { Button } from "./Button";
import { Text } from "./Typography";

type ErrorBannerProps = {
  error: Error | null;
  onRetry?: () => void;
  onDismiss?: () => void;
};

export function ErrorBanner({ error, onRetry, onDismiss }: ErrorBannerProps) {
  if (!error) return null;

  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Text className="text-red-800 dark:text-red-200 font-medium mb-1">
            Error loading posts
          </Text>
          <Text variant="small" className="text-red-700 dark:text-red-300">
            {error.message || "Something went wrong. Please try again."}
          </Text>
        </div>
        <div className="flex gap-2">
          {onRetry && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/40"
            >
              Retry
            </Button>
          )}
          {onDismiss && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              className="text-red-700 dark:text-red-300"
            >
              ✕
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
