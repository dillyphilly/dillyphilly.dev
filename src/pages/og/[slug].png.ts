import { readFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";
import { profile } from "../../data/profile";
import { getPages, ogImage, type PageMeta } from "../../lib/pages";

const colors = {
  ash: ["#1d1e1d", "#f8f8ff"],
  royal: ["#7851a9", "#f8f8ff"],
  chartreuse: ["#d1e25b", "#1d1e1d"],
  tangerine: ["#ffa472", "#1d1e1d"],
  umber: ["#856648", "#f8f8ff"],
  ghost: ["#f8f8ff", "#1d1e1d"],
} as const;

export async function getStaticPaths() {
  return (await getPages()).map((page) => ({
    params: { slug: ogImage(page.path).slice("/og/".length, -".png".length) },
    props: { page },
  }));
}

const el = (style: object, children?: unknown) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

export const GET: APIRoute<{ page: PageMeta }> = async ({ props: { page } }) => {
  const font = await readFile("src/assets/fonts/bricolage-grotesque-800.ttf");
  const [paint, ink] = colors[page.paint];
  const isHome = page.path === "/";

  const card = el({ width: 1200, height: 630, background: "#f8f8ff", flexDirection: "column", fontFamily: "Bricolage" }, [
    el({ background: paint, color: ink, height: 480, padding: "64px 72px 0", flexDirection: "column", justifyContent: "flex-end" }, [
      el({ fontSize: page.title.length > 18 ? 100 : 136, lineHeight: 1, letterSpacing: "-0.03em" }, page.title),
      el({ fontSize: 38, lineHeight: 1.25, marginTop: 28, maxWidth: 980 }, isHome ? profile.headline : page.description),
    ]),
    el({ alignItems: "center", height: 100 }, [
      el({ background: paint, width: 700, height: 100, borderRadius: "0 50px 50px 0" }),
      el({ flexGrow: 1, justifyContent: "flex-end", paddingRight: 72, paddingTop: 40, fontSize: 32, color: "#1d1e1d" }, "dillyphilly.dev"),
    ]),
  ]);

  const svg = await satori(card as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [{ name: "Bricolage", data: font, weight: 800, style: "normal" }],
  });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { "Content-Type": "image/png" } });
};
