import api from "@/src/lib/axios";
import type { Post, CreatePostInput, UpdatePostInput, User } from "@/src/types";

function transformPost(raw: any, currentUserId?: string): Post {
  const user: User = {
    id: raw.user?.id ?? raw.userId,
    firstName: raw.user?.firstName ?? "Unknown",
    lastName: raw.user?.lastName ?? "",
    email: "",
    avatar: raw.user?.avatar ?? undefined,
    createdAt: raw.createdAt,
  };

  const isLiked = raw.isLiked ?? (currentUserId
    ? (raw.topReactions ?? []).some(
        (r: any) => r.userId === currentUserId && r.reactionType === "LIKE"
      )
    : false);

  return {
    id: raw.id,
    text: raw.content ?? raw.text ?? "",
    image: raw.image ?? undefined,
    visibility: (raw.visibility ?? "public").toLowerCase() as "public" | "private",
    author: user,
    likesCount: raw.stats?.likesCount ?? raw.likesCount ?? raw._count?.likes ?? 0,
    commentsCount: raw.stats?.commentsCount ?? raw.commentsCount ?? raw._count?.comments ?? 0,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    isLiked,
    isOwn: currentUserId ? raw.userId === currentUserId : false,
  };
}

export const postService = {
  async getAll(cursor?: string, limit = 10, currentUserId?: string) {
    const params: Record<string, string | number> = { limit };
    if (cursor) params.cursor = cursor;
    const response = await api.get("/posts", { params });
    const resultData = response.data?.data ?? {};
    const rawPosts = resultData.posts ?? [];
    return {
      data: rawPosts.map((p: any) => transformPost(p, currentUserId)),
      nextCursor: resultData.nextCursor ?? null,
      hasMore: resultData.hasMore ?? false,
    };
  },

  async getById(id: string, currentUserId?: string): Promise<Post> {
    const response = await api.get(`/posts/${id}`);
    return transformPost(response.data.data?.post ?? response.data.post ?? response.data.data ?? response.data, currentUserId);
  },

  async create(data: CreatePostInput, currentUserId?: string): Promise<Post> {
    let response;
    if (data.imageFile) {
      const formData = new FormData();
      formData.append("content", data.text);
      formData.append("visibility", data.visibility.toUpperCase());
      formData.append("image", data.imageFile);
      response = await api.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      const payload: Record<string, string> = {
        content: data.text,
        visibility: data.visibility.toUpperCase(),
      };
      if (data.image) payload.image = data.image;
      response = await api.post("/posts", payload);
    }
    const raw = response.data?.data?.post ?? response.data?.post ?? response.data?.data ?? response.data;
    return transformPost(raw, currentUserId);
  },

  async update(id: string, data: UpdatePostInput): Promise<Post> {
    const payload: Record<string, string> = {};
    if (data.text) payload.content = data.text;
    if (data.visibility) payload.visibility = data.visibility.toUpperCase();
    if (data.image) payload.image = data.image;
    const response = await api.patch(`/posts/${id}`, payload);
    return transformPost(response.data.data ?? response.data);
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/posts/${id}`);
  },
};
