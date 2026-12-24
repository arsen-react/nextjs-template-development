import { expect, it } from "vitest";
import { getPageItems } from "./get-page-items";

it("shows every page when there are few", () => {
  expect(getPageItems(1, 1)).toEqual([1]);
  expect(getPageItems(2, 3)).toEqual([1, 2, 3]);
});

it("leaves out pages far from the current one", () => {
  expect(getPageItems(1, 10)).toEqual([1, 2, "gap-end", 10]);
  expect(getPageItems(5, 10)).toEqual([1, "gap-start", 4, 5, 6, "gap-end", 10]);
  expect(getPageItems(10, 10)).toEqual([1, "gap-start", 9, 10]);
});
