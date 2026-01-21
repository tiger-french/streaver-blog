"use server";

import { getPosts, getUsersWithPosts } from "./posts";
import { prisma } from "./prisma";
import { PAGINATION } from "./constants";
import { PostNotFoundError, InvalidPostIdError } from "./errors";
import type { Post } from "@/types/post";
import type { User } from "@/types/user";

type PostsResponse = {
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

export async function getPostsAction(
  page: number = PAGINATION.DEFAULT_PAGE,
  limit: number = PAGINATION.DEFAULT_LIMIT,
  userId?: number
): Promise<PostsResponse> {
  const filters = userId ? { userId } : undefined;

  // Arguably we could just fetch the list from current posts instead of doing these two
  const postsResult = await getPosts(filters, { page, limit });
  const users = await getUsersWithPosts();

  return {
    posts: postsResult.posts,
    users,
    pagination: {
      page,
      limit,
      totalPosts: postsResult.total,
      totalPages: postsResult.totalPages,
      hasMore: page < postsResult.totalPages,
    },
  };
}

export async function deletePostAction(postId: number): Promise<void> {
  if (isNaN(postId) || postId <= 0) {
    throw new InvalidPostIdError();
  }

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  });

  if (!post) {
    // This should show up as bad request
    throw new PostNotFoundError();
  }

  try {
    await prisma.post.delete({
      where: { id: postId },
    });
  } catch (error) {
    console.error('Error while deleting post', error)
    throw new Error("Failed to delete post");
  }
}
