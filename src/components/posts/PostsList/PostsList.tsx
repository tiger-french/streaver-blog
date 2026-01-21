"use client";

import { useEffect, useState, useRef, lazy, Suspense } from "react";
import type { Post } from "@/types/post";
import { PostModal } from "../PostModal";
import { DeletePostModal } from "../DeletePostModal";
import { Toast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { useDeletePost } from "@/hooks/useDeletePost";

// Lazy load PostCard
const PostCard = lazy(() =>
  import("../PostCard").then((module) => ({ default: module.PostCard }))
);

type PostsListProps = {
  posts: Post[];
  onLoadNextPage?: () => void;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  currentUserId?: number;
};

export function PostsList({
  posts,
  onLoadNextPage,
  hasNextPage = false,
  isFetchingNextPage = false,
}: PostsListProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [toastError, setToastError] = useState<string | null>(null);
  const nextPageTriggerRef = useRef<HTMLDivElement>(null);
  const deletePostMutation = useDeletePost();

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPost(null), 200);
  };

  const handleDeleteClick = (post: Post) => {
    setPostToDelete(post);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setTimeout(() => setPostToDelete(null), 200);
  };

  const handleConfirmDelete = () => {
    if (!postToDelete) return;

    deletePostMutation.mutate(postToDelete.id, {
      onSuccess: () => {
        handleCloseDeleteModal();
      },
      onError: (error: Error) => {
        handleCloseDeleteModal();
        console.error(error)
        setToastError("Failed to delete post");
      },
    });
  };

  const handleSimulateError = () => {
    deletePostMutation.mutate(9999, {
      onError: (error: Error) => {
        console.error('error while deleting post', error)
        setToastError("Failed to delete post (simulated error)");
      },
    });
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
      {/* Simulate Error Button - for testing */}
      <div className="mb-4 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={handleSimulateError}
          disabled={deletePostMutation.isPending}
          className="text-orange-600 dark:text-orange-400 border-orange-300 dark:border-orange-700"
        >
          {deletePostMutation.isPending ? "Deleting..." : "Simulate server-side error"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Suspense
            key={post.id}
            fallback={
              <div className="h-48 bg-zinc-100 dark:bg-zinc-800 rounded-lg animate-pulse" />
            }
          >
            <PostCard
              post={post}
              onClick={() => handlePostClick(post)}
              onDelete={handleDeleteClick}
            />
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

      <DeletePostModal
        post={postToDelete}
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        isDeleting={deletePostMutation.isPending}
      />

      {toastError && (
        <Toast
          message={toastError}
          type="error"
          onClose={() => setToastError(null)}
        />
      )}
    </>
  );
}
