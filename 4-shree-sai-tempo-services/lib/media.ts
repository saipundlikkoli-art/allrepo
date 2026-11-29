export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  "Full Load": "/images/full-load.jpg",
  "Part Load": "/images/part-load.jpg",
  "All Over South": "/images/south.jpg",
  "Covered Truck": "/images/covered.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
