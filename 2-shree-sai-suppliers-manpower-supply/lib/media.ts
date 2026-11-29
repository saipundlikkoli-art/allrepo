export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  "Skilled Workers": "/images/skilled.jpg",
  "Unskilled Workers": "/images/unskilled.jpg",
  Helpers: "/images/helpers.jpg",
  Drivers: "/images/drivers.jpg",
  "Site Labour": "/images/labour.jpg",
  Industrial: "/images/industrial.jpg",
  Commercial: "/images/commercial.jpg",
  Construction: "/images/construction.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
