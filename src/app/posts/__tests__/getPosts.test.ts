import { describe, it, expect, vi, beforeEach } from "vitest";
import { prisma } from "@/lib/prisma";
import type { Post } from "@/types/post";

// Mock Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    post: {
      findMany: vi.fn(),
    },
  },
}));

const createMockPost = (id: number): Post => ({
  id,
  userId: id,
  title: `Test Post ${id}`,
  body: `Body of test post ${id}`,
  user: {
    id,
    name: `User ${id}`,
    username: `user${id}`,
    email: `user${id}@example.com`,
  },
});

async function getPosts(): Promise<Post[]> {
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

  return JSON.parse(JSON.stringify(posts)) as Post[];
}

describe("getPosts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch posts from database", async () => {
    const mockPosts = [createMockPost(1), createMockPost(2)];
    vi.mocked(prisma.post.findMany).mockResolvedValue(
      mockPosts as unknown as Awaited<ReturnType<typeof prisma.post.findMany>>
    );

    const result = await getPosts();

    expect(prisma.post.findMany).toHaveBeenCalledTimes(1);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(2);
  });

  it("should include user data in posts", async () => {
    const mockPosts = [createMockPost(1)];
    vi.mocked(prisma.post.findMany).mockResolvedValue(
      mockPosts as unknown as Awaited<ReturnType<typeof prisma.post.findMany>>
    );

    const result = await getPosts();

    expect(result[0].user).toBeDefined();
    expect(result[0].user.name).toBe("User 1");
    expect(result[0].user.username).toBe("user1");
  });

  it("should serialize posts correctly", async () => {
    const mockPosts = [createMockPost(1)];
    vi.mocked(prisma.post.findMany).mockResolvedValue(
      mockPosts as unknown as Awaited<ReturnType<typeof prisma.post.findMany>>
    );

    const result = await getPosts();

    expect(result[0]).toHaveProperty("id");
    expect(result[0]).toHaveProperty("title");
    expect(result[0]).toHaveProperty("body");
    expect(result[0]).toHaveProperty("user");
  });

  it("should return empty array when no posts exist", async () => {
    vi.mocked(prisma.post.findMany).mockResolvedValue([]);

    const result = await getPosts();

    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });

  it("should order posts by id ascending", async () => {
    const mockPosts = [createMockPost(3), createMockPost(1), createMockPost(2)];
    vi.mocked(prisma.post.findMany).mockResolvedValue(
      mockPosts as unknown as Awaited<ReturnType<typeof prisma.post.findMany>>
    );

    await getPosts();

    expect(prisma.post.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: {
          id: "asc",
        },
      })
    );
  });
});
