"use client";

import * as React from "react";
import type { Post } from "@/types/post";
import { Card, CardHeader, CardFooter } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";

type PostCardProps = {
  post: Post;
  onClick?: () => void;
  onDelete?: (post: Post) => void;
};

const BODY_PREVIEW_LENGTH = 150;

export function truncateBody(body: string, maxLength: number): string {
  if (body.length <= maxLength) {
    return body;
  }
  return `${body.substring(0, maxLength)}...`;
}

export function PostCard({ post, onClick, onDelete }: PostCardProps) {
  const bodyPreview = truncateBody(post.body, BODY_PREVIEW_LENGTH);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(post);
  };

  return (
    <Card
      hover
      className="p-6 cursor-pointer transition-transform hover:scale-[1.02]"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Heading level={4} className="flex-1">
            {post.title}
          </Heading>
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeleteClick}
              className="shrink-0 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              aria-label={`Delete post: ${post.title}`}
            >
              Delete
            </Button>
          )}
        </div>
        <Text variant="muted" className="text-sm">
          {bodyPreview}
        </Text>
      </CardHeader>

      <CardFooter>
        <div className="flex items-center justify-between w-full">
          <div>
            <Text variant="default" className="text-sm font-medium">
              {post.user.name}
            </Text>
            <Text variant="small">@{post.user.username}</Text>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
