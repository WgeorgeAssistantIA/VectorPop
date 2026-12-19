// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    preset: "vercel",
    routeRules: {
      // CDN cache for SSR pages: Vercel serves repeat visits (bots included) from cache
      // instead of running the function (Hobby Active CPU quota). Content updates appear
      // within ~1h of a request, and immediately after a new deployment.
      "/**": {
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "SAMEORIGIN",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        },
      },
      "/assets/**": { headers: { "Cache-Control": "public, max-age=31536000, immutable" } },
      "/api/**": { headers: { "Cache-Control": "no-store" } },
      // /api/downloads sets its own 1h CDN cache (GitHub API rate limit).
      "/api/downloads": { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    },
  },
});
