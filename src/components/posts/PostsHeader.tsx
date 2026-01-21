import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import type { User } from "@/types/user";
import { PostsFilter } from "./PostsFilter";

type PostsHeaderProps = {
  users: User[];
};

function FilterFallback() {
  return (
    <div className="flex items-center gap-4 mt-4">
      <div className="h-10 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse"></div>
    </div>
  );
}

export function PostsHeader({ users }: PostsHeaderProps) {
  return (
    <div className="mb-8">
      <PageHeader
        title="Posts"
        description="Browse all posts from our community"
      />
      <div className="mt-4">
        <Suspense fallback={<FilterFallback />}>
          <PostsFilter users={users} />
        </Suspense>
      </div>
    </div>
  );
}
