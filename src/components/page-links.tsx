import { useTranslations } from "next-intl";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getPageItems } from "@/lib/get-page-items";

interface PageLinksProps {
  page: number;
  pageCount: number;
  // Path of the page, without ?page=
  path: string;
}

export function PageLinks({ page, pageCount, path }: PageLinksProps) {
  const t = useTranslations("pagination");
  const getHref = (number: number) => `${path}?page=${number}`;

  if (pageCount <= 1) return null;

  return (
    <Pagination aria-label={t("label")}>
      <PaginationContent>
        {page > 1 ? (
          <PaginationItem>
            <PaginationPrevious text={t("previous")} href={getHref(page - 1)} />
          </PaginationItem>
        ) : null}
        {getPageItems(page, pageCount).map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? (
              <PaginationLink
                href={getHref(item)}
                isActive={item === page}
                aria-label={t("page", { page: item })}
              >
                {item}
              </PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        {page < pageCount ? (
          <PaginationItem>
            <PaginationNext text={t("next")} href={getHref(page + 1)} />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  );
}
