import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Throws outside Next.js, where nothing separates server and browser code
vi.mock("server-only", () => ({}));

// next-themes needs it, and jsdom does not have it
globalThis.matchMedia ??= (query) =>
  ({
    matches: false,
    media: query,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList;

afterEach(cleanup);
