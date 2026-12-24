import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Imports starting with @/, configured in tsconfig.json
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setup-tests.ts",
  },
});
