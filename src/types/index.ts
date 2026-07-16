export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export type Visibility = "public" | "private";

export interface Post {
  id: string;
  text: string;
  image?: string;
  visibility: Visibility;
  author: User;
  likesCount: number;
  commentsCount: number;
  sharesCount?: number;
  createdAt: string;
  updatedAt: string;
  isLiked: boolean;
  isOwn: boolean;
}

export interface CreatePostInput {
  text: string;
  image?: string;
  imageFile?: File;
  visibility: Visibility;
}

export interface UpdatePostInput {
  text?: string;
  image?: string;
  visibility?: Visibility;
}

export interface Comment {
  id: string;
  text: string;
  postId: string;
  author: User;
  likesCount: number;
  createdAt: string;
  updatedAt: string;
  isLiked: boolean;
  isOwn: boolean;
}

export interface CreateCommentInput {
  text: string;
}

export interface UpdateCommentInput {
  text: string;
}

export interface Reply {
  id: string;
  text: string;
  commentId: string;
  author: User;
  likesCount: number;
  createdAt: string;
  updatedAt: string;
  isLiked: boolean;
  isOwn: boolean;
}

export interface CreateReplyInput {
  text: string;
}

export interface UpdateReplyInput {
  text: string;
}

export interface Like {
  id: string;
  userId: string;
  user: User;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
