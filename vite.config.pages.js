import base44 from "@base44/vite-plugin";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Static build for GitHub Pages (see .github/workflows/deploy-pages.yml).
// Same app, built as a client-side SPA instead of the server-rendered Cloudflare Worker:
// `GH_PAGES_BASE` is the site's base path (e.g. "/excalidraw/"), default "/".
export default defineConfig({
  base: process.env.GH_PAGES_BASE || "/",
  // The prerender step fetches the preview server over IPv4; bind it there explicitly.
  preview: { host: "127.0.0.1" },
  plugins: [
    base44({ hmrNotifier: true, navigationNotifier: true, analyticsTracker: true, visualEditAgent: true }),
    cloudflare({ viteEnvironment: { name: "ssr" }, inspectorPort: false }),
    // SPA mode: every route is served by the one static index.html shell.
    tanstackStart({
      srcDirectory: "src",
      spa: { enabled: true, maskPath: "/", prerender: { outputPath: "/index", autoSubfolderIndex: false } },
    }),
    react(),
  ],
});
