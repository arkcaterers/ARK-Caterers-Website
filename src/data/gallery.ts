/**
 * Gallery: ARK's own posters and photos (files in /public/gallery).
 * Every food photo shows food served on the banana leaf, never on plates.
 * Empty for now: the pages show a "coming soon" note until a picture is added.
 * To add a picture: put a .webp in /public/gallery and add a line below, e.g.
 * { id: "banquet-hall", src: "/gallery/banquet-hall.webp", alt: "...", category: "Celebrations" }
 * `tall` makes the tile two rows high (use it for portrait posters/photos).
 */
export type GalleryCategory = "Posters" | "Biriyani" | "Celebrations" | "Serving";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  tall?: boolean;
};

export const galleryCategories: GalleryCategory[] = ["Posters", "Biriyani", "Celebrations", "Serving"];

export const gallery: GalleryItem[] = [];
