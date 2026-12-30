import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dillyphilly.dev",
  trailingSlash: "never",
  // Emit about.html rather than about/index.html so /about never redirects.
  build: { format: "file" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
