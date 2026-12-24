import { InfoIcon } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { getUsers } from "@/lib/api/users";
import { CreatePostDialog } from "./_components/create-post-dialog";
import { PostsTable } from "./_components/posts-table";
import { PostsTableSkeleton } from "./_components/posts-table-skeleton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("posts");
  return { title: t("title") };
}

export default async function PostsPage({ searchParams }: PageProps<"/posts">) {
  const [t, params] = await Promise.all([
    getTranslations("posts"),
    searchParams,
  ]);
  const pageParam = Number(params.page);
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <Suspense fallback={<Button disabled>{t("create")}</Button>}>
          <CreatePost />
        </Suspense>
      </div>
      <Alert role="note">
        <InfoIcon />
        <AlertTitle>{t("testApiNotice")}</AlertTitle>
      </Alert>
      {/* The key shows the skeleton again on every page change */}
      <Suspense key={page} fallback={<PostsTableSkeleton />}>
        <PostsTable page={page} />
      </Suspense>
    </>
  );
}

async function CreatePost() {
  const users = await getUsers();
  // Sends the browser only the fields it needs
  return (
    <CreatePostDialog users={users.map(({ id, name }) => ({ id, name }))} />
  );
}
