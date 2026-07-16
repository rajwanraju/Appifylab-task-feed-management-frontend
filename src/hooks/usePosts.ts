"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { postService } from "@/src/services/post.service";
import { useAuthStore } from "@/src/stores/authStore";
import type { CreatePostInput, UpdatePostInput } from "@/src/types";

export function usePosts() {
  const user = useAuthStore((s) => s.user);

  return useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: ({ pageParam }) =>
      postService.getAll(pageParam as string | undefined, 10, user?.id),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextCursor : undefined,
    initialPageParam: undefined as string | undefined,
  });
}

export function usePost(id: string) {
  const user = useAuthStore((s) => s.user);

  return useQuery({
    queryKey: ["posts", id],
    queryFn: () => postService.getById(id, user?.id),
    enabled: !!id,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  return useMutation({
    mutationFn: (data: CreatePostInput) => postService.create(data, user?.id),
    onSuccess: (newPost) => {
      queryClient.setQueryData(["posts"], (old: any) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page: any, index: number) => {
            if (index === 0) {
              return {
                ...page,
                data: [newPost, ...page.data],
              };
            }
            return page;
          }),
        };
      });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePostInput }) =>
      postService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => postService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
