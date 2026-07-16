import api from "@/src/lib/axios";
import type { Like } from "@/src/types";

interface LikeResponse {
  liked: boolean;
  count: number;
}

export const likeService = {
  async togglePost(postId: string): Promise<LikeResponse> {
    const response = await api.post(`/posts/${postId}/toggle-like`);
    return response.data.data;
  },

  async getPostLikes(postId: string): Promise<Like[]> {
    const response = await api.get(`/posts/${postId}/likes`);
    return response.data.data;
  },

  async toggleComment(_postId: string, commentId: string): Promise<LikeResponse> {
    const response = await api.post(`/comments/${commentId}/toggle-like`);
    return response.data.data;
  },

  async getCommentLikes(_postId: string, commentId: string): Promise<Like[]> {
    const response = await api.get(`/comments/${commentId}/likes`);
    return response.data.data;
  },

  async toggleReply(_postId: string, _commentId: string, replyId: string): Promise<LikeResponse> {
    const response = await api.post(`/replies/${replyId}/toggle-like`);
    return response.data.data;
  },

  async getReplyLikes(_postId: string, _commentId: string, replyId: string): Promise<Like[]> {
    const response = await api.get(`/replies/${replyId}/likes`);
    return response.data.data;
  },
};
