import { PostsHeader } from "@/components/posts/PostsHeader";
import { PostsList } from "@/components/posts/PostsList";
import { EmptyState } from "@/components/posts/EmptyState";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { getPosts, getUsersWithPosts } from "@/lib/posts";

type PostsPageProps = {
  searchParams: Promise<{ userId?: string }> | { userId?: string };
};

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const params = searchParams instanceof Promise ? await searchParams : searchParams;
  const userIdParam = params?.userId;

  const filters = userIdParam && !isNaN(parseInt(userIdParam, 10))
    ? { userId: parseInt(userIdParam, 10) }
    : undefined;

  /*
    Load all posts and users (with posts) to fill out the filter selector.
    We could potentially fill out the list of users by fetching all posts. 
  */ 
  const [posts, users] = await Promise.all([
    getPosts(filters),
    getUsersWithPosts(),
  ]);

  return (
    <PageWrapper>
      <PostsHeader users={users} />
      {posts.length === 0 ? <EmptyState /> : <PostsList posts={posts} />}
    </PageWrapper>
  );
}
