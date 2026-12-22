import type { NextConfig } from "next";
import { assertValidEnv, loadEnvFiles, resolveAppEnv } from "./scripts/env.mjs";

// Load .env.local / .env.staging / .env.production before the build reads
// process.env, and fail fast with clear messages when required values are
// missing or malformed (#148). Deployment environment variables always win
// over env files.
const appEnv = resolveAppEnv();
loadEnvFiles({ appEnv });
if (process.env.NODE_ENV === "production" || appEnv === "staging") {
  assertValidEnv(process.env, appEnv);
}

const nextConfig: NextConfig = {
  experimental: {
    // Inline the Tailwind stylesheet into the initial HTML response so the
    // first paint does not block on an extra CSS request (FCP/LCP, #145).
    // Recommended in the Next.js docs for atomic CSS like Tailwind.
    inlineCss: true,
    // Group route CSS into shared chunks using the graph strategy, so each
    // route downloads closer to only the CSS it uses (#145).
    cssChunking: "graph",
  },
};

export default nextConfig;
