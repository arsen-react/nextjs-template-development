import "server-only";
import { POSTS_PAGE_SIZE } from "@/lib/constants";
import type { NewPost, Paginated, Post } from "@/lib/types";
import { apiClient } from "./api-client";

export async function getPosts(page: number): Promise<Paginated<Post>> {
  const { data, headers } = await apiClient.get<Post[]>("/posts", {
    _page: page,
    _limit: POSTS_PAGE_SIZE,
  });
  return { items: data, total: Number(headers.get("x-total-count")) };
}

export async function createPost(post: NewPost) {
  const { data } = await apiClient.post<Post>("/posts", post);
  return data;
}

export async function deletePost(id: number) {
  await apiClient.delete(`/posts/${id}`);
}
