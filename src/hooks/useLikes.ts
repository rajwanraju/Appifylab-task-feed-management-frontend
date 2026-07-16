"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likeService } from "@/src/services/like.service";

export function useLikePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => likeService.togglePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });
      const previousData = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (old: any) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            data: page.data.map((p: any) =>
              p.id === postId
                ? {
                    ...p,
                    isLiked: !p.isLiked,
                    likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1,
                  }
                : p
            ),
          })),
        };
      });

      return { previousData };
    },
    onError: (error, _postId, context) => {
      console.error("Failed to toggle post like:", error);
      if (context?.previousData) {
        queryClient.setQueryData(["posts"], context.previousData);
      }
    },
    onSuccess: (data, postId) => {
      queryClient.setQueryData(["posts"], (old: any) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            data: page.data.map((p: any) =>
              p.id === postId
                ? { ...p, isLiked: data.liked, likesCount: data.count }
                : p
            ),
          })),
        };
      });
    },
  });
}

export function useLikeComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
    }: {
      postId: string;
      commentId: string;
    }) => likeService.toggleComment(postId, commentId),
    onMutate: async ({ postId, commentId }) => {
      const key = ["comments", postId];
      await queryClient.cancelQueries({ queryKey: key });
      const previousData = queryClient.getQueryData(key);

      queryClient.setQueryData(key, (old: any) => {
        if (!old) return old;
        return (Array.isArray(old) ? old : []).map((c: any) =>
          c.id === commentId
            ? {
                ...c,
                isLiked: !c.isLiked,
                likesCount: c.isLiked ? c.likesCount - 1 : c.likesCount + 1,
              }
            : c
        );
      });

      return { previousData, key };
    },
    onError: (err, _vars, context) => {
      console.error("Failed to toggle comment like:", err);
      if (context?.previousData) {
        queryClient.setQueryData(context.key!, context.previousData);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["comments", variables.postId], (old: any) => {
        if (!old) return old;
        return (Array.isArray(old) ? old : []).map((c: any) =>
          c.id === variables.commentId
            ? { ...c, isLiked: data.liked, likesCount: data.count }
            : c
        );
      });
    },
  });
}

export function useLikeReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
      replyId,
    }: {
      postId: string;
      commentId: string;
      replyId: string;
    }) => likeService.toggleReply(postId, commentId, replyId),
    onMutate: async ({ postId, commentId, replyId }) => {
      const key = ["replies", postId, commentId];
      await queryClient.cancelQueries({ queryKey: key });
      const previousData = queryClient.getQueryData(key);

      queryClient.setQueryData(key, (old: any) => {
        if (!old) return old;
        return (Array.isArray(old) ? old : []).map((r: any) =>
          r.id === replyId
            ? {
                ...r,
                isLiked: !r.isLiked,
                likesCount: r.isLiked ? r.likesCount - 1 : r.likesCount + 1,
              }
            : r
        );
      });

      return { previousData, key };
    },
    onError: (err, _vars, context) => {
      console.error("Failed to toggle reply like:", err);
      if (context?.previousData) {
        queryClient.setQueryData(context.key!, context.previousData);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["replies", variables.postId, variables.commentId], (old: any) => {
        if (!old) return old;
        return (Array.isArray(old) ? old : []).map((r: any) =>
          r.id === variables.replyId
            ? { ...r, isLiked: data.liked, likesCount: data.count }
            : r
        );
      });
    },
  });
}
