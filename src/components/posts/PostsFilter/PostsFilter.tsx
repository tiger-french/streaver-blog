"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Select } from "@/components/ui/Select";
import type { User } from "@/types/user";

type PostsFilterProps = {
  users: User[];
};

export function PostsFilter({ users }: PostsFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedUserId = searchParams.get("userId");

  const handleFilterChange = React.useCallback(
    (userId: string | number) => {
      const params = new URLSearchParams();

      if (userId && userId !== "all" && userId !== "") {
        params.set("userId", String(userId));
      }

      const newUrl = params.toString() ? `/posts?${params.toString()}` : "/posts";
      router.push(newUrl);
      router.refresh();
    },
    [router]
  );

  const selectOptions = React.useMemo(
    () => [
      { value: "all", label: "All Users" },
      ...users.map((user) => ({
        value: user.id,
        label: user.name,
      })),
    ],
    [users]
  );

  return (
    <div className="flex items-center gap-4">
      <label htmlFor="user-filter" className="text-sm font-medium text-black dark:text-zinc-50">
        Filter by author:
      </label>
      <Select
        options={selectOptions}
        value={selectedUserId || "all"}
        onChange={handleFilterChange}
        placeholder="Select user..."
        aria-label="Filter posts by author"
        className="min-w-[200px]"
      />
    </div>
  );
}
