"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { PostsHeader } from "../PostsHeader";
import { PostsList } from "../PostsList";
import { EmptyState } from "../EmptyState";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { usePostsInfinite } from "@/hooks/usePostsInfinite";
import type { InfiniteData } from "@tanstack/react-query";
import type { PostsResponse } from "@/hooks/usePostsInfinite";

type PostsClientProps = {
  initialData: InfiniteData<PostsResponse>;
  initialUserId?: number;
};

export function PostsClient({ initialData, initialUserId }: PostsClientProps) {
  const searchParams = useSearchParams();
  const userIdParam = searchParams.get("userId");
  const currentUserId = userIdParam && !isNaN(parseInt(userIdParam, 10))
    ? parseInt(userIdParam, 10)
    : undefined;

  // Only use initialData if the userId matches (to avoid using wrong cached data)
  const shouldUseInitialData = initialUserId === currentUserId;
  
  const {
    data,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = usePostsInfinite(currentUserId, shouldUseInitialData ? initialData : undefined);

  // Flatten all posts from all pages
  const posts = React.useMemo(
    () => data?.pages.flatMap((page) => page.posts) ?? [],
    [data]
  );

  // Get users from first page (same across all pages)
  const users = data?.pages[0]?.users ?? [];

  const handleRetry = () => {
    refetch();
  };

  return (
    <PageWrapper>
      <PostsHeader users={users} />
      {error && (
        <ErrorBanner
          error={error as Error}
          onRetry={handleRetry}
        />
      )}
      {!error && posts.length === 0 ? (
        <EmptyState />
      ) : !error ? (
        <PostsList
          posts={posts}
          onLoadNextPage={() => hasNextPage && fetchNextPage()}
          hasNextPage={!!hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      ) : null}
    </PageWrapper>
  );
}
