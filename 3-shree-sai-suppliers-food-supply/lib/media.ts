export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  Banana: "/images/banana.jpg",
  Mango: "/images/mango.jpg",
  Apple: "/images/apple.jpg",
  Orange: "/images/orange.jpg",
  Grapes: "/images/grapes.jpg",
  Pomegranate: "/images/pomegranate.jpg",
  "Seasonal Fruits": "/images/seasonal.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
