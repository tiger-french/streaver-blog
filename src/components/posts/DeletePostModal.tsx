"use client";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Typography";
import type { Post } from "@/types/post";

type DeletePostModalProps = {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
};

export function DeletePostModal({
  post,
  isOpen,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeletePostModalProps) {
  if (!post) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Post"
      className="max-w-md"
    >
      <div className="space-y-4">
        <Text>
          Are you sure you want to delete this post? This action cannot be undone.
        </Text>
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4 border border-zinc-200 dark:border-zinc-700">
          <Text variant="muted" className="text-sm font-medium mb-1">
            {post.title}
          </Text>
          <Text variant="small" className="text-zinc-600 dark:text-zinc-400">
            by {post.user.name}
          </Text>
        </div>
        <div className="flex gap-3 justify-end pt-4">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
