"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { createPost, deletePost } from "@/lib/api/posts";
import type { NewPost } from "@/lib/types";
import { newPostSchema } from "./schema";

// Anyone can call a server action with any value, so each one checks its input
export async function createPostAction(post: NewPost) {
  await createPost(newPostSchema.parse(post));
  refresh();
}

export async function deletePostAction(id: number) {
  await deletePost(z.int().positive().parse(id));
  refresh();
}
