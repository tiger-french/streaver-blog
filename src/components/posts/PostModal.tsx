"use client";

import type { Post } from "@/types/post";
import { Modal } from "@/components/ui/Modal";
import { Text } from "@/components/ui/Typography";
import { Separator } from "@/components/ui/Separator";

type PostModalProps = {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
};

export function PostModal({ post, isOpen, onClose }: PostModalProps) {
  if (!post) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={post.title}>
      <div className="space-y-6">
        <div>
          <Text variant="default" className="whitespace-pre-wrap leading-relaxed">
            {post.body}
          </Text>
        </div>

        <Separator />

        <div className="space-y-2">
          <Text variant="muted" className="text-sm font-medium">
            Author
          </Text>
          <div>
            <Text variant="default" className="font-medium">
              {post.user.name}
            </Text>
            <Text variant="muted" className="text-sm">
              @{post.user.username}
            </Text>
            <Text variant="muted" className="text-sm">
              {post.user.email}
            </Text>
          </div>
        </div>
      </div>
    </Modal>
  );
}
