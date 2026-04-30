/**
 * next.config.ts — Next.js configuration for the Data Relay project.
 *
 * The only meaningful option here is the `rewrites` rule:
 *   - Any request to /ingest/<anything> is transparently proxied
 *     to the upstream collector at 176.124.221.33:35938.
 *   - The browser never sees the upstream address; all traffic
 *     flows through this server.
 *
 * reactStrictMode is enabled to surface side-effects in development.
 * No other config is required for a pure relay setup.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Helps catch bugs early by running effects twice in dev */
  reactStrictMode: true,

  /**
   * Rewrite rules — the core of the relay.
   *
   * source      : incoming path pattern (wildcard :path*)
   * destination : upstream URL that receives the forwarded request
   *
   * Note: rewrites() is async to allow fetching rules from a remote
   * config store in the future if needed.
   */
  async rewrites() {
    return [
      {
        source: "/ingest/:path*",
        destination: "http://45.80.229.16:2080/:path*",
      },
    ];
  },
};

export default nextConfig;
