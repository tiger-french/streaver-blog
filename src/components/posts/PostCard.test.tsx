import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PostCard } from "./PostCard";
import type { Post } from "@/types/post";

const createMockPost = (overrides?: Partial<Post>): Post => ({
  id: 1,
  userId: 1,
  title: "Test Post Title",
  body: "This is a test post body that is short",
  user: {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
  },
  ...overrides,
});

describe("PostCard", () => {
  it("should render post title", () => {
    const post = createMockPost();
    render(<PostCard post={post} />);
    
    expect(screen.getByText("Test Post Title")).toBeInTheDocument();
  });

  it("should render post body preview", () => {
    const post = createMockPost();
    render(<PostCard post={post} />);
    
    expect(screen.getByText(/This is a test post body/)).toBeInTheDocument();
  });

  it("should render user name", () => {
    const post = createMockPost();
    render(<PostCard post={post} />);
    
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("should render username with @ symbol", () => {
    const post = createMockPost();
    render(<PostCard post={post} />);
    
    expect(screen.getByText("@johndoe")).toBeInTheDocument();
  });

  it("should truncate long post body", () => {
    const longBody = "a".repeat(200);
    const post = createMockPost({ body: longBody });
    render(<PostCard post={post} />);
    
    const bodyText = screen.getByText(/^a{150}\.\.\.$/);
    expect(bodyText).toBeInTheDocument();
  });

  it("should not truncate short post body", () => {
    const shortBody = "Short body";
    const post = createMockPost({ body: shortBody });
    render(<PostCard post={post} />);
    
    expect(screen.getByText("Short body")).toBeInTheDocument();
    expect(screen.queryByText(/\.\.\./)).not.toBeInTheDocument();
  });

  it("should handle exact body length at truncation point", () => {
    const exactLengthBody = "a".repeat(150);
    const post = createMockPost({ body: exactLengthBody });
    render(<PostCard post={post} />);
    
    const bodyText = screen.getByText(exactLengthBody);
    expect(bodyText).toBeInTheDocument();
  });

});
