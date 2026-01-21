import { Suspense } from "react";
import { PostsClient } from "@/components/posts/PostsClient";
import { PostsLoading } from "@/components/posts/PostsLoading";
import { getPosts, getUsersWithPosts } from "@/lib/posts";
import { PAGINATION } from "@/lib/constants";
import type { InfiniteData } from "@tanstack/react-query";
import type { PostsResponse } from "@/hooks/usePostsInfinite";


type PostsPageProps = {
  searchParams: Promise<{ userId?: string }> | { userId?: string };
};

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const params = searchParams instanceof Promise ? await searchParams : searchParams;
  const userIdParam = params?.userId;

  const filters = userIdParam && !isNaN(parseInt(userIdParam, 10))
    ? { userId: parseInt(userIdParam, 10) }
    : undefined;

  // Fetch initial data server-side
  const [postsResult, users] = await Promise.all([
    getPosts(filters, { page: PAGINATION.DEFAULT_PAGE, limit: PAGINATION.DEFAULT_LIMIT }),
    getUsersWithPosts(),
  ]);

  const initialData: InfiniteData<PostsResponse> = {
    pages: [
      {
        posts: postsResult.posts,
        users,
        pagination: {
          page: PAGINATION.DEFAULT_PAGE,
          limit: PAGINATION.DEFAULT_LIMIT,
          totalPosts: postsResult.total,
          totalPages: postsResult.totalPages,
          hasMore: PAGINATION.DEFAULT_PAGE < postsResult.totalPages,
        },
      },
    ],
    pageParams: [PAGINATION.DEFAULT_PAGE],
  };

  return (
    <Suspense fallback={<PostsLoading />}>
      <PostsClient initialData={initialData} initialUserId={filters?.userId} />
    </Suspense>
  );
}
