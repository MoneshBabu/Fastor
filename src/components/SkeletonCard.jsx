import React from "react";

export default function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200/70 dark:border-gray-800/70 bg-white/50 dark:bg-gray-900/40 backdrop-blur animate-pulse">
      <div className="aspect-[16/10] bg-gray-200/70 dark:bg-gray-800/70" />
      <div className="p-3 space-y-2">
        <div className="h-4 w-2/3 bg-gray-200/80 dark:bg-gray-800/80 rounded" />
        <div className="h-3 w-1/3 bg-gray-200/70 dark:bg-gray-800/70 rounded" />
        <div className="h-3 w-4/5 bg-gray-200/70 dark:bg-gray-800/70 rounded" />
      </div>
    </div>
  );
}
