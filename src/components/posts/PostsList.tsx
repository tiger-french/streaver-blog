"use client";

import * as React from "react";
import type { Post } from "@/types/post";
import { PostCard } from "./PostCard";
import { PostModal } from "./PostModal";

type PostsListProps = {
  posts: Post[];
};

export function PostsList({ posts }: PostsListProps) {
  const [selectedPost, setSelectedPost] = React.useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Clear selected post after animation
    setTimeout(() => setSelectedPost(null), 200);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onClick={() => handlePostClick(post)}
          />
        ))}
      </div>
      <PostModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
