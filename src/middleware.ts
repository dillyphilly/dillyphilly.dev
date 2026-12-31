import { defineMiddleware } from "astro:middleware";
import { profile } from "./data/profile";

const LINK = /<a\s[^>]*?href="(https?:\/\/[^"]+)"[^>]*>[\s\S]*?<\/a>/g;
const own = new URL(profile.site).host;

/** Links to other sites open in a new tab, including ones written in Markdown. Runs at build time. */
export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const html = (await response.text()).replace(LINK, (link, href: string) =>
    new URL(href).host === own
      ? link
      : link
          .replace(/^<a\s/, '<a target="_blank" rel="noopener" ')
          .replace(/<\/a>$/, '<span class="sr-only"> (opens in a new tab)</span></a>'),
  );
  return new Response(html, response);
});
