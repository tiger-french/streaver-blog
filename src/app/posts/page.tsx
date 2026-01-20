import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import type { PostWithUser } from "@/types/post";
import { PostsHeader } from "@/components/posts/PostsHeader";
import { PostsList } from "@/components/posts/PostsList";
import { EmptyState } from "@/components/posts/EmptyState";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Posts | Streaver Blog",
  description: "Browse all posts from our community",
};

async function getPosts(): Promise<PostWithUser[]> {
  const posts = await prisma.post.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          username: true,
          email: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
  });

  return JSON.parse(JSON.stringify(posts)) as PostWithUser[];
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <PageWrapper>
      <PostsHeader />
      {posts.length === 0 ? <EmptyState /> : <PostsList posts={posts} />}
    </PageWrapper>
  );
}
