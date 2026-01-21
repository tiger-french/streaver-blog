import { NextResponse } from "next/server";
import { getPosts, getUsersWithPosts } from "@/lib/posts";
import { PAGINATION } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userIdParam = searchParams.get("userId");
    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");

    const filters = userIdParam && !isNaN(parseInt(userIdParam, 10))
      ? { userId: parseInt(userIdParam, 10) }
      : undefined;

    const page = pageParam && !isNaN(parseInt(pageParam, 10))
      ? Math.max(PAGINATION.DEFAULT_PAGE, parseInt(pageParam, 10))
      : PAGINATION.DEFAULT_PAGE;

    const rawLimit = limitParam && !isNaN(parseInt(limitParam, 10))
      ? parseInt(limitParam, 10)
      : PAGINATION.DEFAULT_LIMIT;

    const limit = Math.min(
      Math.max(PAGINATION.MIN_LIMIT, rawLimit),
      PAGINATION.MAX_LIMIT
    );

    const [postsResult, users] = await Promise.all([
      getPosts(filters, { page, limit }),
      getUsersWithPosts(),
    ]);

    return NextResponse.json({
      posts: postsResult.posts,
      users,
      pagination: {
        page,
        limit,
        totalPosts: postsResult.total,
        totalPages: postsResult.totalPages,
        hasMore: page < postsResult.totalPages,
      },
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}
