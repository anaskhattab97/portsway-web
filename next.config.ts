import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

// NEXT_EXPORT=1 builds a fully static preview (no proxy, no Node server) that
// can be hosted anywhere, including under a sub-path: the locale pages sit one
// level deep, so a ".." asset prefix resolves wherever the build is served.
// Production stays on the standalone server output.
const isExport = process.env.NEXT_EXPORT === "1"

const nextConfig: NextConfig = isExport
  ? {
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
      assetPrefix: "..",
    }
  : { output: "standalone" }

export default withNextIntl(nextConfig)
