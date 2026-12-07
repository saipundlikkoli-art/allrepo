export const heroImg = "/images/hero.jpg";
export const aboutImg = "/images/about.jpg";

const byTitle: Record<string, string> = {
  Cement: "/images/cement.jpg",
  Bricks: "/images/bricks.jpg",
  "TMT Steel": "/images/steel.jpg",
  "Sand & Aggregate": "/images/sand.jpg",
  Tiles: "/images/tiles.jpg",
  "Pipes & Fittings": "/images/pipes.jpg",
  "Hardware & More": "/images/hardware.jpg",
  Coal: "/images/coal.jpg",
  "Fly Ash": "/images/fly-ash.jpg",
};

export function imageFor(title: string) {
  return byTitle[title] || aboutImg;
}
