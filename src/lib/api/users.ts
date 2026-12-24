import "server-only";
import { cache } from "react";
import type { User } from "@/lib/types";
import { apiClient } from "./api-client";

// cache: components on the same page share one request
export const getUsers = cache(async () => {
  const { data } = await apiClient.get<User[]>("/users");
  return data;
});
