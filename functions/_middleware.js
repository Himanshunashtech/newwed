/**
 * Cloudflare Pages Middleware:
 * Ensures Open Graph / Twitter share meta tags always carry the full absolute
 * https:// origin of the incoming request (works on preview URLs and custom domains).
 */
export async function onRequest(context) {
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return response;
  }

  const origin = new URL(context.request.url).origin;
  const shareImageUrl = `${origin}/assets/images/whatsapp-share-envelope.jpg`;

  return new HTMLRewriter()
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", `${origin}/`);
      }
    })
    .on('meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", shareImageUrl);
      }
    })
    .transform(response);
}
