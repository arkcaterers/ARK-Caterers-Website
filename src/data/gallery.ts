/**
 * Gallery: ARK's own posters and photos (files in /public/gallery).
 * Every food photo shows food served on the banana leaf, never on plates.
 * To add a picture: put a .webp in /public/gallery and add a line below.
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

const g = (file: string) => `/gallery/${file}.webp`;

export const galleryCategories: GalleryCategory[] = ["Posters", "Biriyani", "Celebrations", "Serving"];

export const gallery: GalleryItem[] = [
  { id: "poster-book-now", src: g("poster-book-now"), alt: "Book Now poster: Mutton and Chicken Biriyani packages served on the banana leaf", category: "Posters", tall: true },
  { id: "chicken-biriyani", src: g("chicken-biriyani-leaf"), alt: "Chicken Biriyani with Chicken 65, raita, brinjal gravy and bread halwa on a banana leaf", category: "Biriyani" },
  { id: "banquet-feast", src: g("banquet-feast"), alt: "Guests enjoying an ARK banana-leaf feast in a banquet hall", category: "Celebrations" },
  { id: "mutton-biriyani", src: g("mutton-biriyani-leaf"), alt: "Mutton Biriyani with egg and fried onions on a banana leaf", category: "Biriyani" },
  { id: "poster-biriyani-feast", src: g("poster-biriyani-feast"), alt: "A Royal Feast of Biriyani poster, served fresh on your banana leaf", category: "Posters", tall: true },
  { id: "serving-biriyani", src: g("serving-biriyani-hall"), alt: "Hot biriyani served from a steel basin onto guests' banana leaves", category: "Serving", tall: true },
  { id: "poster-royal-biriyani", src: g("poster-royal-biriyani"), alt: "Our Signature Royal Biriyani poster", category: "Posters", tall: true },
  { id: "banquet-hall", src: g("banquet-hall"), alt: "Long banana-leaf tables in a grand hall dressed with ARK table frills", category: "Celebrations" },
  { id: "couple", src: g("couple-on-the-leaf"), alt: "A newly married couple sharing a biriyani feast on banana leaves", category: "Celebrations", tall: true },
  { id: "poster-grand-opening", src: g("poster-grand-opening"), alt: "ARK Caterers Now Open, Grand Opening poster", category: "Posters", tall: true },
  { id: "serving-bucket", src: g("serving-from-bucket"), alt: "A gloved server ladling sides from a steel bucket onto the leaf", category: "Serving", tall: true },
  { id: "wedding-hall", src: g("wedding-hall-serving"), alt: "ARK servers in maroon serving a wedding feast", category: "Celebrations" },
  { id: "poster-on-the-leaf", src: g("poster-on-the-leaf"), alt: "On the Leaf poster: every item served fresh, right on your banana leaf", category: "Posters", tall: true },
  { id: "poster-we-are-open", src: g("poster-we-are-open"), alt: "We're Open poster: a royal kitchen for every celebration", category: "Posters", tall: true },
  { id: "poster-feasts", src: g("poster-feasts-every-occasion"), alt: "Feasts for every occasion poster: weddings, corporate, birthdays and festivals", category: "Posters", tall: true },
];
