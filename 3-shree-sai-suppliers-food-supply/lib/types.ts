export type Item = { icon: string; title: string; desc: string };
export type Point = { title: string; desc: string };
export type Section = { title: string; slug: string; sub: string; items: Item[] };
export type Phone = { label: string; number: string };
export type Pattern = "grid" | "stripes" | "dots" | "road" | "bricks";
export type Site = {
  short: string; mark: string; banner: string; intro: string; about: string[]; area: string;
  highlights: Point[]; steps: Point[];
  theme: { primary: string; accent: string; soft: string; head: string };
  pattern: Pattern; hero: "split" | "center";
  domain: string; seo: { title: string; description: string; keywords: string[] }; faqs: { q: string; a: string }[];
  list: Section; extra?: Section;
  contact: { name: string; address: string; permanent: string; phones: Phone[]; whatsapp: string; email: string };
};
