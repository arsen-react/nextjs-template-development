import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";
import { POSTS_PAGE_SIZE } from "@/lib/constants";

export function PostsTableSkeleton() {
  const t = useTranslations("status");

  return (
    <div role="status" aria-label={t("loading")} className="grid gap-3">
      {Array.from({ length: POSTS_PAGE_SIZE }, (_, index) => (
        <Skeleton key={index} className="h-9" />
      ))}
    </div>
  );
}
