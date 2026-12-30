/** Every page owns one color from the palette. */
export type Paint = "ash" | "royal" | "chartreuse" | "tangerine" | "umber" | "ghost";

export interface NavItem {
  href: string;
  label: string;
  paint: Paint;
  /** Shown on the home page's brush strokes. */
  hint: string;
}

export const nav: NavItem[] = [
  { href: "/", label: "Home", paint: "ash", hint: "" },
  { href: "/projects", label: "Projects", paint: "chartreuse", hint: "things I’ve built" },
  { href: "/experience", label: "Experience", paint: "tangerine", hint: "where I’ve worked" },
  { href: "/about", label: "About", paint: "royal", hint: "who I am" },
  { href: "/contact", label: "Contact", paint: "ghost", hint: "say hello" },
];

export const resume: NavItem = {
  href: "/resume",
  label: "Résumé",
  paint: "umber",
  hint: "one page, printable",
};
