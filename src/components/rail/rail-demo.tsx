"use client";

import ClothingRailHero from "./product-rail-gallery";
import type { RailGarment } from "./product-rail-gallery";

// The client's own designs (12 Dec 2026), cut out from their ghost-mannequin
// renders: front, back and side on the rail's 645 x 1000 canvas. The previous
// list is kept in the backup folder (rail-demo.before-client-designs.tsx).
// Fabric weights are not given yet (GSM to confirm with Amit), so the specs
// list only what can be seen.
const piece = (id: string, side = true) => ({
  image: `/rail/${id}-front.webp`,
  backImage: `/rail/${id}-back.webp`,
  ...(side ? { sideImage: `/rail/${id}-side.webp` } : {}),
});

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "polo-red",
    name: "Colour-block polo · Red",
    kind: "tee",
    color: "#C8232C",
    description: "Diagonal colour-block piqué polo with tipped collar and cuffs, zip placket and chest embroidery.",
    specs: [["Neck", "Tipped collar, zip placket"], ["Fit", "Regular"], ["Finish", "Embroidery, tipped cuffs"]],
    ...piece("polo-red"),
  },
  {
    id: "polo-sand",
    name: "Striped polo · Sand",
    kind: "tee",
    color: "#B9A68E",
    description: "Textured yarn-dyed stripe polo with a two-button placket and woven neck label.",
    specs: [["Neck", "Knit collar, two-button placket"], ["Fit", "Regular"], ["Finish", "Yarn-dyed stripe"]],
    ...piece("polo-sand"),
  },
  {
    id: "halfzip-black",
    name: "Half-zip sweatshirt · Black",
    kind: "knit",
    color: "#1E1F22",
    description: "Funnel-neck half-zip with a contrast woven yoke, side pockets and ribbed cuffs and hem.",
    specs: [["Neck", "Funnel neck, half zip"], ["Fit", "Regular"], ["Finish", "Contrast yoke, ribbed cuffs"]],
    ...piece("halfzip-black"),
  },
  {
    id: "tee-lavender",
    name: "Garment-dyed tee · Lavender",
    kind: "tee",
    color: "#B79AE8",
    description: "Boxy drop-shoulder tee with a sprayed edge dye and a small chest print.",
    specs: [["Neck", "Ribbed crew neck"], ["Fit", "Boxy, drop shoulder"], ["Finish", "Spray dye, chest print"]],
    ...piece("tee-lavender"),
  },
  {
    id: "polo-tan",
    name: "Tipped polo · Tan",
    kind: "tee",
    color: "#A9845A",
    description: "Piqué polo with a tipped collar and cuffs and a chest print.",
    specs: [["Neck", "Tipped collar, button placket"], ["Fit", "Regular"], ["Finish", "Chest print, tipped cuffs"]],
    ...piece("polo-tan"),
  },
  {
    id: "dark-maroon",
    name: "Long sleeve tee · Maroon",
    kind: "knit",
    color: "#8E1F2B",
    description: "Fine-stripe long sleeve tee with a bold chest graphic and a sleeve print.",
    specs: [["Neck", "Ribbed crew neck"], ["Fit", "Regular"], ["Finish", "Chest and sleeve print"]],
    ...piece("dark-maroon"),
  },
  {
    id: "polo-navy",
    name: "Piped polo · Navy",
    kind: "tee",
    color: "#27315A",
    description: "Polo with contrast piping on the seams, a zip placket and tipped sleeve hems.",
    specs: [["Neck", "Knit collar, zip placket"], ["Fit", "Regular"], ["Finish", "Contrast piping"]],
    ...piece("polo-navy"),
  },
  {
    id: "polo-stone",
    name: "Contrast-cuff polo · Stone",
    kind: "tee",
    color: "#D9D5CB",
    description: "Clean polo with a three-button placket and contrast black-and-white cuffs.",
    specs: [["Neck", "Knit collar, three-button placket"], ["Fit", "Regular"], ["Finish", "Contrast cuffs"]],
    ...piece("polo-stone"),
  },
  {
    id: "camp-black",
    name: "Camp-collar shirt · Black",
    kind: "shirt",
    color: "#1C1C1E",
    description: "Short sleeve knit shirt with a camp collar and a striped button placket.",
    specs: [["Neck", "Camp collar"], ["Fit", "Relaxed"], ["Finish", "Striped placket"]],
    ...piece("camp-black"),
  },
  {
    id: "shirt-black",
    name: "Knit shirt · Black",
    kind: "shirt",
    color: "#151517",
    description: "Long sleeve knit shirt with a point collar, full button placket and buttoned cuffs.",
    specs: [["Neck", "Point collar"], ["Fit", "Regular"], ["Finish", "Buttoned cuffs"]],
    ...piece("shirt-black"),
  },
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <div data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="Collections that buyers won’t miss"
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={autoplay}
        action={
          <a href="/contact/" className="rail-cta"><span className="rail-cta-fill" aria-hidden="true" /><span className="rail-cta-text">request a sample</span></a>
        }
      />
    </div>
  );
}
