import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://potatogame.mickschroeder.com",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ga"],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [react(), sitemap()],
})
