"use server";

import { getPosts, getUsersWithPosts } from "./posts";
import { prisma } from "./prisma";
import { PAGINATION } from "./constants";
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
  if (isNaN(postId)) {
    throw new Error("Invalid post ID");
  }

  try {
    await prisma.post.delete({
      where: { id: postId },
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Record to delete does not exist")) {
      throw new Error("Post not found");
    }
    throw new Error("Failed to delete post");
  }
}
