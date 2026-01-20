"use client";

import type { Post } from "@/types/post";
import { Card, CardHeader, CardFooter } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/Typography";

type PostCardProps = {
  post: Post;
  onClick?: () => void;
};

const BODY_PREVIEW_LENGTH = 150;

export function truncateBody(body: string, maxLength: number): string {
  if (body.length <= maxLength) {
    return body;
  }
  return `${body.substring(0, maxLength)}...`;
}

export function PostCard({ post, onClick }: PostCardProps) {
  const bodyPreview = truncateBody(post.body, BODY_PREVIEW_LENGTH);

  return (
    <Card
      hover
      className="p-6 cursor-pointer transition-transform hover:scale-[1.02]"
      onClick={onClick}
    >
      <CardHeader>
        <Heading level={4} className="mb-2">
          {post.title}
        </Heading>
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
