/**
 * Stock photography (Unsplash, free to use) used as placeholders.
 * Replace `src` with your own event photos — put files in /public/photos
 * and use paths like "/photos/wedding-01.jpg".
 */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;

export const img = {
  bananaLeaf: { src: u("photo-1625398407796-82650a8c135f"), alt: "A traditional South Indian meal served on a banana leaf" },
  tamilThali: { src: u("photo-1742281257687-092746ad6021"), alt: "A traditional vegetarian Tamil lunch with rice, sambar and sides" },
  tamilThaliTall: { src: u("photo-1742281258189-3b933879867a"), alt: "Vegetarian Tamil lunch served on a platter" },
  sadhya: { src: u("photo-1788619378696-c77352c43a88"), alt: "Guests enjoying a feast served on banana leaves" },
  tiffinSpread: { src: u("photo-1787024231387-edccb8c44700"), alt: "Idli, vada, dosa and chutney on a banana leaf" },
  idliSambar: { src: u("photo-1741376509166-cbd74b608f5a"), alt: "Idli and sambar with filter coffee" },
  idliChutney: { src: u("photo-1741376509253-221ac18fac0f"), alt: "Idli with sambar, chutney and coffee" },
  dosa: { src: u("photo-1589301760014-d929f3979dbc"), alt: "Crisp dosa served with chutneys" },
  appamThali: { src: u("photo-1789993494863-437bee68f8e6"), alt: "Appam served with assorted curries" },
  appamSpread: { src: u("photo-1789993494828-735441249a30"), alt: "A traditional South Indian spread with many curries" },
  biryaniPlate: { src: u("photo-1589302168068-964664d93dc0"), alt: "A plate of fragrant biryani" },
  biryaniBowl: { src: u("photo-1631515243349-e0cb75fb8d3a"), alt: "Biryani served in a bowl" },
  biryaniDark: { src: u("photo-1563379091339-03b21ab4a4f8"), alt: "Two plates of biryani on a dark table" },
  biryaniServe: { src: u("photo-1782541370275-6761522e39d1"), alt: "Chicken biryani being served with lemon" },
  biryaniSpoon: { src: u("photo-1705174299330-939dd03cc864"), alt: "Biryani being spooned from a pot" },
  buffet: { src: u("photo-1555244162-803834f70033"), alt: "A buffet table with silver chafing dishes" },
  buffetSpread: { src: u("photo-1643146001775-92cab5e7a88a"), alt: "A buffet spread with a variety of dishes" },
  chafingDishes: { src: u("photo-1561881660-d1964f853130"), alt: "Steel catering containers ready for service" },
  tandoori: { src: u("photo-1727280376746-b89107a5b0df"), alt: "Tandoori chicken with a dipping sauce" },
  grill: { src: u("photo-1599487488170-d11ec9c172f0"), alt: "Chicken grilling over charcoal" },
  gulabJamun: { src: u("photo-1617013451942-441bbba35a5e"), alt: "Gulab jamun in syrup" },
  sweets: { src: u("photo-1758910536889-43ce7b3199fd"), alt: "An assortment of colourful Indian sweets" },
  fishFry: { src: u("photo-1765265432611-17d3f2da2d5d"), alt: "Masala fish fry with lime and coriander" },
  falooda: { src: u("photo-1630823186728-b17c9f82a32d"), alt: "A glass of rose falooda" },
  filterCoffee: { src: u("photo-1758387941825-a6ecaec9c14d"), alt: "South Indian filter coffee in a brass davara tumbler" },
  paneerTikka: { src: u("photo-1666001120694-3ebe8fd207be"), alt: "Grilled paneer tikka" },
  paneerButter: { src: u("photo-1631452180519-c014fe946bc7"), alt: "Paneer butter masala with rice" },
} as const;

export type ImageKey = keyof typeof img;

export type GalleryCategory = "Weddings" | "Feasts" | "Biryani" | "Tiffin" | "Grills" | "Sweets";

export const gallery: { key: keyof typeof img; category: GalleryCategory; tall?: boolean }[] = [
  { key: "bananaLeaf", category: "Feasts", tall: true },
  { key: "buffet", category: "Weddings" },
  { key: "biryaniServe", category: "Biryani" },
  { key: "tiffinSpread", category: "Tiffin", tall: true },
  { key: "tamilThali", category: "Feasts" },
  { key: "tandoori", category: "Grills", tall: true },
  { key: "sadhya", category: "Weddings" },
  { key: "biryaniDark", category: "Biryani" },
  { key: "sweets", category: "Sweets", tall: true },
  { key: "appamThali", category: "Feasts", tall: true },
  { key: "buffetSpread", category: "Weddings" },
  { key: "idliSambar", category: "Tiffin" },
  { key: "biryaniSpoon", category: "Biryani", tall: true },
  { key: "grill", category: "Grills" },
  { key: "gulabJamun", category: "Sweets", tall: true },
  { key: "chafingDishes", category: "Weddings", tall: true },
  { key: "dosa", category: "Tiffin" },
  { key: "biryaniBowl", category: "Biryani" },
  { key: "appamSpread", category: "Feasts" },
  { key: "idliChutney", category: "Tiffin" },
];
