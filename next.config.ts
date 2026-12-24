import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Stops next dev from telling AI tools to upgrade Next.js by themselves
  experimental: { agentUpgrade: false },
};

export default withNextIntl(nextConfig);
