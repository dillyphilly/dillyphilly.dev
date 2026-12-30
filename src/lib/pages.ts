import type { Paint } from "../data/nav";
import { profile } from "../data/profile";
import { getProjects, projectHref } from "./projects";

export interface PageMeta {
  path: string;
  /** Shown in the browser tab and on the share image. */
  title: string;
  description: string;
  paint: Paint;
}

const fixed: PageMeta[] = [
  {
    path: "/",
    title: profile.name,
    description: `${profile.headline} ${profile.role} at ${profile.company}.`,
    paint: "ash",
  },
  {
    path: "/projects",
    title: "Projects",
    description: "AI tools, mobile apps and data models built by Dylan Phillips.",
    paint: "chartreuse",
  },
  {
    path: "/experience",
    title: "Experience",
    description: "Where Dylan Phillips has worked, from Wingbrace to Burrito Engineering.",
    paint: "tangerine",
  },
  {
    path: "/about",
    title: "About",
    description: "Dylan Phillips is a software engineer who works across data, apps and design.",
    paint: "royal",
  },
  {
    path: "/contact",
    title: "Contact",
    description: "Get in touch with Dylan Phillips by email or LinkedIn.",
    paint: "ghost",
  },
  {
    path: "/resume",
    title: "Résumé",
    description: "Dylan Phillips’s résumé: software engineering, data and AI products.",
    paint: "umber",
  },
];

/** One list drives page titles, descriptions and share images. */
export async function getPages(): Promise<PageMeta[]> {
  const projects = (await getProjects()).map((p): PageMeta => ({
    path: projectHref(p),
    title: p.data.page ? "How it’s made" : p.data.title,
    description: p.data.summary,
    paint: "chartreuse",
  }));
  return [...fixed, ...projects];
}

export async function getPage(path: string): Promise<PageMeta> {
  const page = (await getPages()).find((p) => p.path === path);
  if (!page) throw new Error(`No page metadata for ${path}. Add it to src/lib/pages.ts.`);
  return page;
}

export const ogImage = (path: string) => `/og/${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`;
