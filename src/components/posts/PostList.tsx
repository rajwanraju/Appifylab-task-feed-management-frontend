"use client";

import { useEffect, useRef } from "react";
import { usePosts } from "@/src/hooks/usePosts";
import { PostCard } from "./PostCard";

export function PostList() {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePosts();

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <div className="text-center py-5" style={{color:"#999"}}>
        <div className="border-2 rounded-full mx-auto mb-2" style={{animation:"spin 1s linear infinite",height:"2rem",width:"2rem",borderColor:"#377DFF",borderTopColor:"transparent"}} />
        <p className="text-sm">Loading posts...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-5">
        <p className="text-red-500 text-sm">
          {(error as Error)?.message || "Failed to load posts"}
        </p>
      </div>
    );
  }

  const posts = data?.pages.flatMap((page) => page.data) ?? [];

  if (posts.length === 0) {
    return (
      <div className="text-center py-5" style={{color:"#999"}}>
        <p className="text-sm">No posts yet. Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {hasNextPage && (
        <div className="text-center py-3">
          {isFetchingNextPage && (
            <div className="flex items-center justify-center gap-2 text-sm" style={{color:"#999"}}>
              <div className="border-2 rounded-full" style={{animation:"spin 1s linear infinite",height:"1rem",width:"1rem",borderColor:"#377DFF",borderTopColor:"transparent"}} />
              Loading more...
            </div>
          )}
          <div ref={sentinelRef} style={{height:"1rem"}} />
        </div>
      )}
    </div>
  );
}
