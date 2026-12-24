import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { PageLinks } from "@/components/page-links";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getPosts } from "@/lib/api/posts";
import { getUsers } from "@/lib/api/users";
import { POSTS_PAGE_SIZE } from "@/lib/constants";
import { paths } from "@/lib/paths";
import { DeletePostButton } from "./delete-post-button";

export async function PostsTable({ page }: { page: number }) {
  const [t, posts, users] = await Promise.all([
    getTranslations("posts"),
    getPosts(page),
    getUsers(),
  ]);
  const pageCount = Math.max(1, Math.ceil(posts.total / POSTS_PAGE_SIZE));

  // For example after deleting the only post on the last page
  if (page > pageCount) redirect(`${paths.posts}?page=${pageCount}`);

  if (posts.items.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>{t("empty")}</EmptyTitle>
          <EmptyDescription>{t("emptyHint")}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const authorNames = new Map(users.map(({ id, name }) => [id, name]));

  return (
    <>
      <div className="rounded-lg border">
        <Table className="min-w-160">
          <TableHeader>
            <TableRow>
              <TableHead>{t("columnTitle")}</TableHead>
              <TableHead className="w-56">{t("columnAuthor")}</TableHead>
              <TableHead className="w-28">{t("columnActions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.items.map(({ id, userId, title }) => (
              <TableRow key={id}>
                <TableCell className="whitespace-normal">{title}</TableCell>
                <TableCell>
                  {authorNames.get(userId) ?? t("unknownAuthor")}
                </TableCell>
                <TableCell>
                  <DeletePostButton id={id} title={title} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <PageLinks page={page} pageCount={pageCount} path={paths.posts} />
    </>
  );
}
