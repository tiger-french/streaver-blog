"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePostAction } from "@/lib/actions";

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePostAction,
    onSuccess: () => {
      // Invalidate and refetch posts queries
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
