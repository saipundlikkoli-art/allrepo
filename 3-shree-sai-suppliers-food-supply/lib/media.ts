export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  Rice: "/images/rice.jpg",
  Grains: "/images/grains.jpg",
  Pulses: "/images/pulses.jpg",
  "Edible Oil": "/images/oil.jpg",
  Spices: "/images/spices.jpg",
  Sugar: "/images/sugar.jpg",
  "Food Essentials & More": "/images/essentials.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
