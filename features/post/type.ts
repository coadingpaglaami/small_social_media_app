export interface User {
  id: string;
  firstName: string;
}

export interface LikePreview {
  user: User;
}

export interface Comment {
  id: string;
  content: string;
  user: User;
}

export interface Post {
  id: string;
  content: string;
  image?: string;
  video?: string;
  isPrivate: boolean;
  createdAt: string;

  author: User;

  // 🔥 important
  likes: { id: string }[]; // current user like only
  _count: {
    likes: number;
  };

  comments: Comment[];
}

export interface FeedResponse {
  data: Post[];
  nextCursor: string | null;
}

export interface LikeUser {
  id: string;
  firstName: string;
  email: string;
}

export interface PostLike {
  id: string;
  user: LikeUser;
}