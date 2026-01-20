import * as React from "react";
import { Heading } from "./Typography";
import { Text } from "./Typography";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({
  title,
  description,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <Heading level={2} className="mb-2">
        {title}
      </Heading>
      {description && <Text variant="muted">{description}</Text>}
    </div>
  );
}
