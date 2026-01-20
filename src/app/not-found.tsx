import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/Typography";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md space-y-4 text-center">
        <Heading level={1}>404</Heading>
        <Text variant="muted" className="text-xl">
          Page not found
        </Text>
        <Text variant="muted">
          The page you are looking for does not exist.
        </Text>
        <Link href="/" className="inline-flex">
          <Button>Go back home</Button>
        </Link>
      </div>
    </div>
  );
}
