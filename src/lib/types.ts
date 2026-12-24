export interface ApiResponse<T> {
  data: T;
  headers: Headers;
}

export interface Paginated<T> {
  items: T[];
  total: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RefreshTokenResponse {
  token: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export type NewPost = Omit<Post, "id">;

export interface User {
  id: number;
  name: string;
  email: string;
}
