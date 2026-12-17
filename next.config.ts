import type { NextConfig } from "next";

// `npm run build:static` sets STATIC_EXPORT=1 to produce a plain HTML site in ./out
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the user folder confuses workspace-root detection.
  turbopack: { root: __dirname },
  ...(isStatic && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    // skip type files left by `next dev` — they reference the API route that is parked during export
    typescript: { tsconfigPath: "tsconfig.static.json" },
  }),
  env: { NEXT_PUBLIC_STATIC_EXPORT: isStatic ? "1" : "" },
};

export default nextConfig;
