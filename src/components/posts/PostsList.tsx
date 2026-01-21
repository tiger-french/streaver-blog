"use client";

import { useEffect, useState, useRef, lazy, Suspense } from "react";
import type { Post } from "@/types/post";
import { PostModal } from "./PostModal";

// Lazy load PostCard
const PostCard = lazy(() =>
  import("./PostCard").then((module) => ({ default: module.PostCard }))
);

type PostsListProps = {
  posts: Post[];
  onLoadNextPage?: () => void;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
};

export function PostsList({
  posts,
  onLoadNextPage,
  hasNextPage = false,
  isFetchingNextPage = false,
}: PostsListProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const nextPageTriggerRef = useRef<HTMLDivElement>(null);

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPost(null), 200);
  };

  useEffect(() => {
    if (!onLoadNextPage || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadNextPage();
        }
      },
      {
        rootMargin: "100px", 
      }
    );

    const currentRef = nextPageTriggerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [onLoadNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Suspense
            key={post.id}
            fallback={
              <div className="h-48 bg-zinc-100 dark:bg-zinc-800 rounded-lg animate-pulse" />
            }
          >
            <PostCard post={post} onClick={() => handlePostClick(post)} />
          </Suspense>
        ))}
      </div>

      {hasNextPage && (
        <div
          ref={nextPageTriggerRef}
          className="h-20 flex items-center justify-center"
        >
          {isFetchingNextPage && (
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading more posts...
            </div>
          )}
        </div>
      )}

      <PostModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
