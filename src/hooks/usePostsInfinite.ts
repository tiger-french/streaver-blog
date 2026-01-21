"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import type { InfiniteData, InfiniteQueryPageParamsOptions } from "@tanstack/react-query";
import { PAGINATION } from "@/lib/constants";
import { getPostsAction } from "@/lib/actions";

export type PostsResponse = Awaited<ReturnType<typeof getPostsAction>>;

async function fetchPosts(
  page: number,
  userId?: number
): Promise<PostsResponse> {
  return getPostsAction(page, PAGINATION.DEFAULT_LIMIT, userId);
}

export function usePostsInfinite(
  userId?: number,
  initialData?: InfiniteData<PostsResponse>
) {
  return useInfiniteQuery({
    queryKey: ["posts", userId],
    queryFn: ({ pageParam }) => {
      const page = typeof pageParam === "number" ? pageParam : 1;
      return fetchPosts(page, userId);
    },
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
