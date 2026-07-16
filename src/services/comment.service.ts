import api from "@/src/lib/axios";
import type { Comment, CreateCommentInput, UpdateCommentInput, User } from "@/src/types";

function transformComment(raw: any, currentUserId?: string): Comment {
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
    postId: raw.postId,
    author: user,
    likesCount: raw.stats?.likesCount ?? raw.likesCount ?? raw._count?.likes ?? 0,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    isLiked: raw.isLiked ?? false,
    isOwn: raw.isOwn ?? (currentUserId ? raw.userId === currentUserId : false),
  };
}

export const commentService = {
  async getByPost(postId: string, currentUserId?: string): Promise<Comment[]> {
    const response = await api.get(`/posts/${postId}/comments`);
    const raw = response.data.comments ?? response.data.data ?? response.data ?? [];
    return (Array.isArray(raw) ? raw : []).map((c: any) => transformComment(c, currentUserId));
  },

  async create(postId: string, data: CreateCommentInput, currentUserId?: string): Promise<Comment> {
    const response = await api.post(`/posts/${postId}/comments`, { content: data.text });
    const raw = response.data?.data?.comment ?? response.data?.comment ?? response.data?.data ?? response.data;
    return transformComment(raw, currentUserId);
  },

  async update(_postId: string, commentId: string, data: UpdateCommentInput): Promise<Comment> {
    const response = await api.patch(`/comments/${commentId}`, { content: data.text });
    const raw = response.data?.data ?? response.data;
    return transformComment(raw);
  },

  async delete(_postId: string, commentId: string): Promise<void> {
    await api.delete(`/comments/${commentId}`);
  },
};
