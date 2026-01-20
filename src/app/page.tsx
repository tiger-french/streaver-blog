import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/Typography";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <main className="w-full max-w-4xl space-y-8 text-center">
        <div className="space-y-4">
          <Heading level={1} className="sm:text-5xl">
            Welcome to Streaver Blog
          </Heading>
          <Text variant="muted" className="text-lg sm:text-xl">
            Explore posts from our community
          </Text>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/posts" className="inline-flex w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">
              View Posts
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
