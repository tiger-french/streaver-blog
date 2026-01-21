"use client";

import * as React from "react";
import { PostsHeader } from "./PostsHeader";
import { PostsList } from "./PostsList";
import { EmptyState } from "./EmptyState";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { usePostsInfinite } from "@/hooks/usePostsInfinite";
import type { InfiniteData } from "@tanstack/react-query";
import type { PostsResponse } from "@/hooks/usePostsInfinite";

type PostsClientProps = {
  initialData: InfiniteData<PostsResponse>;
  initialUserId?: number;
};

export function PostsClient({ initialData, initialUserId }: PostsClientProps) {
  const {
    data,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = usePostsInfinite(initialUserId, initialData);

  // Flatten all posts from all pages
  const posts = React.useMemo(
    () => data?.pages.flatMap((page) => page.posts) ?? [],
    [data]
  );

  // Get users from first page (same across all pages)
  const users = data?.pages[0]?.users ?? [];

  return (
    <PageWrapper>
      <PostsHeader users={users} />
      {posts.length === 0 ? (
        <EmptyState />
      ) : (
        <PostsList
          posts={posts}
          onLoadNextPage={() => hasNextPage && fetchNextPage()}
          hasNextPage={!!hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      )}
    </PageWrapper>
  );
}
