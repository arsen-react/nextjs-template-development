export type PageItem = number | "gap-start" | "gap-end";

// Shows the first and last page, and the pages next to the current one
export function getPageItems(page: number, pageCount: number): PageItem[] {
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);

  const items: PageItem[] = [1];
  if (start > 2) items.push("gap-start");
  for (let number = start; number <= end; number++) items.push(number);
  if (end < pageCount - 1) items.push("gap-end");
  if (pageCount > 1) items.push(pageCount);
  return items;
}
