import api from "@/src/lib/axios";
import type { Reply, CreateReplyInput, UpdateReplyInput, User } from "@/src/types";

function transformReply(raw: any, currentUserId?: string): Reply {
  const authorData = raw.user ?? raw.author;
  const user: User = {
    id: authorData?.id ?? raw.userId,
    firstName: authorData?.firstName ?? "Unknown",
    lastName: authorData?.lastName ?? "",
    email: authorData?.email ?? "",
    avatar: authorData?.avatar ?? undefined,
    createdAt: authorData?.createdAt ?? raw.createdAt,
  };

  return {
    id: raw.id,
    text: raw.content ?? raw.text ?? "",
    commentId: raw.commentId,
    author: user,
    likesCount: raw.stats?.likesCount ?? raw.likesCount ?? raw._count?.likes ?? 0,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    isLiked: raw.isLiked ?? false,
    isOwn: raw.isOwn ?? (currentUserId ? raw.userId === currentUserId : false),
  };
}

export const replyService = {
  async getByComment(commentId: string, currentUserId?: string): Promise<Reply[]> {
    const response = await api.get(`/comments/${commentId}/replies`);
    const raw = response.data.replies ?? response.data.data ?? response.data ?? [];
    return (Array.isArray(raw) ? raw : []).map((r: any) => transformReply(r, currentUserId));
  },

  async create(_postId: string, commentId: string, data: CreateReplyInput, currentUserId?: string): Promise<Reply> {
    const response = await api.post(`/comments/${commentId}/replies`, { content: data.text });
    const raw = response.data?.data?.reply ?? response.data?.reply ?? response.data?.data ?? response.data;
    return transformReply(raw, currentUserId);
  },

  async update(_postId: string, _commentId: string, replyId: string, data: UpdateReplyInput): Promise<Reply> {
    const response = await api.patch(`/replies/${replyId}`, { content: data.text });
    const raw = response.data?.data ?? response.data;
    return transformReply(raw);
  },

  async delete(_postId: string, _commentId: string, replyId: string): Promise<void> {
    await api.delete(`/replies/${replyId}`);
  },
};
