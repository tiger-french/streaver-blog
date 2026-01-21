import { prisma } from "./prisma";
import type { Post } from "@/types/post";
import type { User } from "@/types/user";

type PostFilters = {
  userId?: number;
};

type PaginationOptions = {
  page: number;
  limit: number;
};

type PaginatedPostsResult = {
  posts: Post[];
  total: number;
  totalPages: number;
};

export async function getPosts(
  filters?: PostFilters,
  pagination?: PaginationOptions
): Promise<PaginatedPostsResult> {
  const where = filters ? { userId: filters.userId } : undefined;

  const skip = pagination ? (pagination.page - 1) * pagination.limit : undefined;
  const take = pagination?.limit;

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      skip,
      take,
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
    }),
    prisma.post.count({ where }),
  ]);

  const totalPages = pagination ? Math.ceil(total / pagination.limit) : 1;

  return {
    posts: JSON.parse(JSON.stringify(posts)) as Post[],
    total,
    totalPages,
  };
}

export async function getUsersWithPosts(): Promise<User[]> {
  const posts = await prisma.post.findMany({
    select: {
      userId: true,
    },
    distinct: ["userId"],
  });

  const userIds = posts.map((post) => post.userId);

  const users = await prisma.user.findMany({
    where: {
      id: {
        in: userIds,
      },
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return JSON.parse(JSON.stringify(users)) as User[];
}
