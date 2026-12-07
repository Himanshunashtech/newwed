import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { WEDDING_DATA } from "./src/data/weddingData.js";

function resolveSiteBaseUrl() {
  const configured = (WEDDING_DATA.siteUrl || process.env.VITE_SITE_URL || "").trim();
  if (configured) return configured.replace(/\/$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  const netlifyUrl = process.env.URL || process.env.DEPLOY_PRIME_URL;
  if (netlifyUrl) return netlifyUrl.replace(/\/$/, "");

  const cfPagesUrl = process.env.CF_PAGES_URL;
  if (cfPagesUrl) return cfPagesUrl.replace(/\/$/, "");

  return "";
}

function injectShareMetaPlugin() {
  return {
    name: "inject-whatsapp-share-meta",
    transformIndexHtml(html) {
      const bride = WEDDING_DATA.bride.name;
      const groom = WEDDING_DATA.groom.name;
      const date = WEDDING_DATA.wedding.dateFormatted;
      const venue = WEDDING_DATA.wedding.venueAddress;
      const base = resolveSiteBaseUrl();
      const pageUrl = base ? `${base}/` : "";
      const imageUrl = `${base}/assets/images/whatsapp-share-envelope.jpg`;
      const title = `${bride} & ${groom} — Wedding Invitation | ${date}`;
      const desc = `You are cordially invited to the wedding celebration of ${bride} & ${groom} on ${date} at ${venue}. Tap the seal to open.`;

      return html
        .replace(/__OG_URL__/g, pageUrl)
        .replace(/__OG_TITLE__/g, title)
        .replace(/__OG_DESC__/g, desc)
        .replace(/__OG_IMAGE__/g, imageUrl);
    }
  };
}

export default defineConfig({
  plugins: [react(), injectShareMetaPlugin()],
  server: {
    port: 5173,
    open: true
  }
});
