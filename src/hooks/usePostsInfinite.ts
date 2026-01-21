"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import type { InfiniteData } from "@tanstack/react-query";
import { PAGINATION } from "@/lib/constants";
import type { Post } from "@/types/post";
import type { User } from "@/types/user";

export type PostsResponse = {
  posts: Post[];
  users: User[];
  pagination: {
    page: number;
    limit: number;
    totalPosts: number;
    totalPages: number;
    hasMore: boolean;
  };
};

async function fetchPosts(
  page: number,
  userId?: number
): Promise<PostsResponse> {
  const url = new URL("/api/posts", window.location.origin);
  if (userId) {
    url.searchParams.set("userId", String(userId));
  }
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(PAGINATION.DEFAULT_LIMIT));

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }

  return response.json();
}

export function usePostsInfinite(
  userId?: number,
  initialData?: InfiniteData<PostsResponse>
) {
  return useInfiniteQuery({
    queryKey: ["posts", userId],
    queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam, userId),
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasMore
        ? lastPage.pagination.page + 1
        : undefined;
    },
    initialPageParam: 1,
    initialData,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
