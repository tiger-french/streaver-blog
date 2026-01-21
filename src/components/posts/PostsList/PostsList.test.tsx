import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@/test/test-utils";
import { PostsList } from "./PostsList";
import type { Post } from "@/types/post";

const createMockPost = (id: number): Post => ({
  id,
  userId: id,
  title: `Post ${id}`,
  body: `Body of post ${id}`,
  user: {
    id,
    name: `User ${id}`,
    username: `user${id}`,
    email: `user${id}@example.com`,
  },
});

describe("PostsList", () => {
  it("should render list of posts", async () => {
    const posts = [createMockPost(1), createMockPost(2), createMockPost(3)];
    render(<PostsList posts={posts} />);
    
    // Wait for lazy-loaded PostCard components to render
    await waitFor(() => {
      expect(screen.getByText("Post 1")).toBeInTheDocument();
    });
    
    expect(screen.getByText("Post 2")).toBeInTheDocument();
    expect(screen.getByText("Post 3")).toBeInTheDocument();
  });

  it("should render empty list without errors", () => {
    const { container } = render(<PostsList posts={[]} />);
    
    const gridContainer = container.querySelector(".grid");
    expect(gridContainer).toBeInTheDocument();
    expect(gridContainer?.children).toHaveLength(0);
  });

  it("should render single post", async () => {
    const posts = [createMockPost(1)];
    render(<PostsList posts={posts} />);
    
    // Wait for lazy-loaded PostCard component to render
    await waitFor(() => {
      expect(screen.getByText("Post 1")).toBeInTheDocument();
    });
    
    expect(screen.getByText("User 1")).toBeInTheDocument();
  });
});
