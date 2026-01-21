"use client";

import { useEffect } from "react";
import { Button } from "./Button";
import { Text } from "./Typography";

type ToastProps = {
  message: string;
  type?: "error" | "success";
  onClose: () => void;
};

export function Toast({ message, type = "error", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor =
    type === "error"
      ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
      : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800";

  const textColor =
    type === "error"
      ? "text-red-800 dark:text-red-200"
      : "text-green-800 dark:text-green-200";

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 ${bgColor} border rounded-lg shadow-lg p-4 min-w-[300px] max-w-[500px]`}
    >
      <div className="flex items-start justify-between gap-4">
        <Text className={`${textColor} flex-1`}>{message}</Text>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className={textColor}
        >
          ✕
        </Button>
      </div>
    </div>
  );
}
