import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  // Other sites cannot show this one inside a frame
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Browsers trust the file type the server sends, and do not guess it
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only the domain a visitor came from, not the full address
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Remove a feature from this list when the project needs it
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // Stops next dev from telling AI tools to upgrade Next.js by themselves
  experimental: { agentUpgrade: false },
};

export default withNextIntl(nextConfig);
