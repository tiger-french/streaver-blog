import { prisma } from "./prisma";
import type { Post } from "@/types/post";
import type { User } from "@/types/user";

type PostFilters = {
  userId?: number;
};

export async function getPosts(filters?: PostFilters): Promise<Post[]> {
  const posts = await prisma.post.findMany({
    where: filters ? { userId: filters.userId } : undefined,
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

  return JSON.parse(JSON.stringify(posts)) as Post[];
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
