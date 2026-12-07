import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { WEDDING_DATA } from "./src/data/weddingData.js";

function injectShareMetaPlugin() {
  return {
    name: "inject-whatsapp-share-meta",
    transformIndexHtml(html) {
      const bride = WEDDING_DATA.bride.name;
      const groom = WEDDING_DATA.groom.name;
      const date = WEDDING_DATA.wedding.dateFormatted;
      const venue = WEDDING_DATA.wedding.venueAddress;
      const base = (WEDDING_DATA.siteUrl || "").replace(/\/$/, "");
      const imageUrl = `${base}/assets/images/whatsapp-share-envelope.jpg`;
      const title = `${bride} & ${groom} — Wedding Invitation | ${date}`;
      const desc = `You are cordially invited to the wedding celebration of ${bride} & ${groom} on ${date} at ${venue}. Tap the seal to open.`;

      return html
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
