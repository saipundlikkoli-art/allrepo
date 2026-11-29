export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  "Red Bricks": "/images/red.jpg",
  "Fly Ash Bricks": "/images/flyash.jpg",
  "Cement Bricks": "/images/cement.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
