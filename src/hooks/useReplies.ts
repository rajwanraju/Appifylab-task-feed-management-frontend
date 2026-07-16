"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { replyService } from "@/src/services/reply.service";
import { useAuthStore } from "@/src/stores/authStore";
import type { CreateReplyInput, UpdateReplyInput } from "@/src/types";

export function useReplies(
  postId: string,
  commentId: string
) {
  const user = useAuthStore((s) => s.user);

  return useQuery({
    queryKey: ["replies", postId, commentId],
    queryFn: () => replyService.getByComment(commentId, user?.id),
    enabled: !!postId && !!commentId,
  });
}

export function useCreateReply() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
      data,
    }: {
      postId: string;
      commentId: string;
      data: CreateReplyInput;
    }) => replyService.create(postId, commentId, data, user?.id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["replies", variables.postId, variables.commentId],
      });
    },
  });
}

export function useUpdateReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
      replyId,
      data,
    }: {
      postId: string;
      commentId: string;
      replyId: string;
      data: UpdateReplyInput;
    }) => replyService.update(postId, commentId, replyId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["replies", variables.postId, variables.commentId],
      });
    },
  });
}

export function useDeleteReply() {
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
    }) => replyService.delete(postId, commentId, replyId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["replies", variables.postId, variables.commentId],
      });
    },
  });
}
