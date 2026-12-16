/**
 * ARK Caterers menu, taken from the 2026 catering menu.
 * Prices are intentionally NOT shown on the website: every quote is
 * prepared per event. Edit dishes here and the menu page updates.
 */

import type { ImageKey } from "./images";

export type Diet = "veg" | "nonveg" | "egg";

export type Dish = {
  name: string;
  description: string;
  diet: Diet;
  /** e.g. "Serves 8–10 per kg" — portion info, never a price */
  note?: string;
  signature?: boolean;
};

export type MenuCategory = {
  id: string;
  /** photo shown beside the category (key of `img` in data/images.ts) */
  image: ImageKey;
  title: string;
  group: MenuGroupId;
  intro: string;
  dishes: Dish[];
};

export type MenuGroupId = "nonveg" | "veg" | "sweets" | "counters";

export const menuGroups: { id: MenuGroupId; title: string; tagline: string; image: ImageKey }[] = [
  { id: "nonveg", title: "Meat, Seafood & Egg", tagline: "Chettinad masalas, slow-cooked biryani and coastal seafood", image: "biryaniSpoon" },
  { id: "veg", title: "Vegetarian", tagline: "Banana-leaf virundhu, tiffin favourites and comforting gravies", image: "tamilThali" },
  { id: "sweets", title: "Sweets & Refreshments", tagline: "Payasam, ice creams, juices and filter coffee", image: "sweets" },
  { id: "counters", title: "Counters & Extras", tagline: "Live counters and the finishing touches guests remember", image: "buffet" },
];

export const menu: MenuCategory[] = [
  {
    id: "mutton",
    image: "grill",
    title: "Mutton Preparations",
    group: "nonveg",
    intro: "Slow-cooked masalas, fries and curries.",
    dishes: [
      {
        name: "Mutton Masala / Fry",
        description:
          "Tender mutton cooked with onion, curry leaves and roasted ground spices. Choose a thick, clinging masala or a dry, peppery fry.",
        diet: "nonveg",
        note: "Serves 8–10 per kg",
        signature: true,
      },
      {
        name: "Mutton Kola Urundai",
        description:
          "A Chettinad classic. Minced mutton ground with roasted gram, coconut and spices, shaped into small balls and fried crisp outside, soft inside.",
        diet: "nonveg",
        note: "Serves 8–10 per kg",
        signature: true,
      },
      {
        name: "Mutton Nalli Masala",
        description:
          "Marrow-filled shank bones simmered slowly in a deep red onion and tomato masala enriched by the marrow.",
        diet: "nonveg",
        note: "Serves 8–10 per kg",
      },
      {
        name: "Mutton Keema Balls",
        description:
          "Seasoned minced mutton with onion, green chilli and herbs, rolled and fried golden. Served as a starter with chutney.",
        diet: "nonveg",
        note: "Serves 8–10 per kg",
      },
      {
        name: "Mutton Head Curry (Thalakari)",
        description:
          "Meat from the head slow-cooked in a pepper-forward gravy until soft, giving a rich, full-bodied curry.",
        diet: "nonveg",
      },
      {
        name: "Mutton Brain Curry",
        description:
          "A delicate, creamy dish cooked gently with onion, pepper and turmeric, finished with ginger and coriander.",
        diet: "nonveg",
      },
      {
        name: "Mutton Liver Curry",
        description:
          "Cubes of liver cooked briefly with onion, pepper and warm spices so they stay soft, coated in a thick, dark gravy.",
        diet: "nonveg",
      },
      {
        name: "Mutton Kudal Curry",
        description:
          "A traditional Tamil curry of goat intestine simmered until tender in a spiced coconut and tomato gravy. Good with idli, dosa or rice.",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "mutton-biryani",
    image: "biryaniDark",
    title: "Mutton Biryani",
    group: "nonveg",
    intro: "Our most-requested dish, served with traditional sides.",
    dishes: [
      {
        name: "Mutton Biryani",
        description:
          "Fragrant rice layered and slow-cooked with tender mutton, fried onions, mint, coriander and whole spices, so every grain carries the flavour of the meat.",
        diet: "nonveg",
        note: "Serves 7–8 per kg",
        signature: true,
      },
      {
        name: "Biryani Sides: Raitha & Brinjal",
        description:
          "Onion in cool yoghurt and a tangy, spiced brinjal gravy, the classic partners to biryani.",
        diet: "veg",
      },
      {
        name: "Chicken 65 (with biryani)",
        description:
          "Crisp, spicy fried chicken marinated in red chilli, ginger and garlic, served alongside the biryani.",
        diet: "nonveg",
      },
      {
        name: "Bread Halwa (with biryani)",
        description:
          "A sweet to round off the biryani meal, rich with ghee and finished with cashews.",
        diet: "veg",
      },
    ],
  },
  {
    id: "chicken",
    image: "tandoori",
    title: "Chicken Preparations",
    group: "nonveg",
    intro: "Starters and grills for a crowd.",
    dishes: [
      {
        name: "Dragon Chicken",
        description:
          "Crisp-fried chicken strips tossed in a sticky, sweet and spicy Indo-Chinese chilli sauce with sesame and spring onion.",
        diet: "nonveg",
        note: "Serves 8–10 per kg",
      },
      {
        name: "Chicken Lollipop",
        description:
          "Chicken wings marinated in chilli and garlic and fried until crisp. Easy to eat by hand.",
        diet: "nonveg",
      },
      {
        name: "Chicken Tikka",
        description:
          "Boneless chicken in spiced yoghurt, skewered with peppers and onion and grilled until lightly charred. Served with mint chutney.",
        diet: "nonveg",
        signature: true,
      },
      {
        name: "Chicken Malai Kabab",
        description:
          "A mild, creamy kabab marinated in cream, yoghurt, cardamom and white pepper, grilled so it stays soft and juicy.",
        diet: "nonveg",
      },
      {
        name: "Chicken Kola Urundai",
        description:
          "The chicken version of the Chettinad meatball: minced chicken with roasted gram, coconut and spices, fried crunchy and golden.",
        diet: "nonveg",
      },
      {
        name: "Chicken Leg 65",
        description:
          "Whole drumsticks scored and marinated in 65 masala, then deep-fried until the skin is crisp.",
        diet: "nonveg",
      },
      {
        name: "Chicken 65 / Masala",
        description:
          "Bite-sized chicken in a red chilli, ginger and garlic marinade with curry leaves. Crisp and dry, or tossed in a spiced masala.",
        diet: "nonveg",
      },
      {
        name: "Dum Tandoori",
        description:
          "Large pieces of chicken in a smoky red tandoori marinade, cooked covered so they stay moist.",
        diet: "nonveg",
      },
      {
        name: "Tandoor Chicken",
        description:
          "Chicken on the bone in yoghurt, chilli and garam masala, roasted at high heat for charred edges and a smoky flavour.",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "chicken-biryani",
    image: "biryaniServe",
    title: "Chicken Biryani",
    group: "nonveg",
    intro: "Aromatic and lighter, with the same traditional sides.",
    dishes: [
      {
        name: "Chicken Biryani",
        description:
          "Aromatic rice cooked with marinated chicken on the bone, fried onions, mint, coriander and whole spices.",
        diet: "nonveg",
        note: "Serves 7–8 per kg",
        signature: true,
      },
    ],
  },
  {
    id: "seafood",
    image: "fishFry",
    title: "Sea Food",
    group: "nonveg",
    intro: "Cooked to order, coastal Tamil style.",
    dishes: [
      {
        name: "Fish Fingers",
        description:
          "Strips of boneless fish coated in seasoned crumbs and fried golden. A mild, child-friendly starter.",
        diet: "nonveg",
      },
      {
        name: "Crab Lollipop",
        description:
          "Seasoned crab meat shaped around the claw, crumbed and fried crisp so it can be eaten by hand.",
        diet: "nonveg",
      },
      {
        name: "Prawn Masala / Fry",
        description:
          "Prawns cooked quickly so they stay juicy, in a curry-leaf masala or fried dry with chilli and pepper.",
        diet: "nonveg",
      },
      {
        name: "Fish Fry",
        description:
          "Fish in a red chilli, turmeric and lemon masala, fried crisp outside and moist inside. Served with onion rings and lemon.",
        diet: "nonveg",
        signature: true,
      },
      {
        name: "Sura Puttu",
        description:
          "A coastal Tamil speciality. Shark steamed, flaked and scrambled with onion, garlic, green chilli and curry leaves.",
        diet: "nonveg",
      },
      {
        name: "Fish Curry",
        description:
          "Fish simmered in a tangy tamarind gravy with red chilli, shallots and curry leaves. Best with steamed rice.",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "egg",
    image: "appamSpread",
    title: "Egg Items",
    group: "nonveg",
    intro: "Simple additions to biryani, rice and tiffin.",
    dishes: [
      {
        name: "Boiled Egg",
        description: "A plain hard-boiled egg, an easy protein addition to any plate.",
        diet: "egg",
      },
      {
        name: "Egg Masala",
        description:
          "Boiled eggs in a thick onion and tomato gravy with South Indian spices.",
        diet: "egg",
      },
      {
        name: "Chapati / Idiyappam / Paratha with Egg Masala",
        description:
          "Soft chapati, steamed idiyappam or flaky paratha with eggs in a spiced onion-tomato masala.",
        diet: "egg",
      },
      {
        name: "Chapati / Idiyappam / Paratha with Chicken Masala",
        description:
          "Your choice of bread or idiyappam with chicken cooked in a thick, spiced onion masala.",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "veg-starters",
    image: "paneerTikka",
    title: "Veg Starters",
    group: "veg",
    intro: "Crisp, spiced small plates to begin the meal.",
    dishes: [
      {
        name: "Gobi 65",
        description:
          "Cauliflower in a red chilli, ginger and garlic batter, fried crunchy with curry leaves.",
        diet: "veg",
      },
      {
        name: "Gobi Manchurian",
        description:
          "Fried cauliflower tossed in a glossy soy, garlic, ginger and chilli sauce with spring onion.",
        diet: "veg",
      },
      {
        name: "Paneer Tikka",
        description:
          "Paneer marinated in spiced yoghurt and grilled on skewers with peppers until smoky. Served with mint chutney.",
        diet: "veg",
        signature: true,
      },
      {
        name: "Veg Spring Roll",
        description:
          "Thin, crisp rolls filled with stir-fried vegetables, served hot with a sweet chilli dip.",
        diet: "veg",
      },
      {
        name: "Mushroom 65",
        description:
          "Button mushrooms in the fiery 65 coating, crisp outside and juicy within.",
        diet: "veg",
      },
      {
        name: "Baby Corn 65",
        description:
          "Tender baby corn in spiced batter, fried crisp. Mildly sweet inside with a chilli kick outside.",
        diet: "veg",
      },
    ],
  },
  {
    id: "tiffin",
    image: "tiffinSpread",
    title: "South Indian Tiffin",
    group: "veg",
    intro: "Paniyaram, idiyappam and other tiffin favourites.",
    dishes: [
      {
        name: "Sweet Kuzhi Paniyaram",
        description:
          "Fermented rice and lentil dumplings sweetened with jaggery and cardamom, cooked in a dimpled pan.",
        diet: "veg",
      },
      {
        name: "Kara Kuzhi Paniyaram",
        description:
          "The savoury version with onion, green chilli and curry leaves. Crisp outside, fluffy inside.",
        diet: "veg",
      },
      {
        name: "Mysore Bonda",
        description:
          "Light, airy fritters with a thin crisp crust, served hot with coconut chutney and sambar.",
        diet: "veg",
      },
      {
        name: "Idiyappam",
        description:
          "Fine strings of rice dough pressed into nests and steamed. Good with stew, kurma or sweet coconut milk.",
        diet: "veg",
      },
      {
        name: "Curd Rice & Pickle",
        description:
          "Soft rice folded through cool yoghurt with a mustard and curry leaf tempering, topped with spicy pickle.",
        diet: "veg",
      },
      {
        name: "Chapati / Phulka",
        description:
          "Soft whole-wheat flatbreads, griddle-cooked or flame-puffed. Served with kurma or curry.",
        diet: "veg",
      },
    ],
  },
  {
    id: "veg-mains",
    image: "paneerButter",
    title: "Veg Main Course",
    group: "veg",
    intro: "Rice dishes and gravies for a full vegetarian meal.",
    dishes: [
      {
        name: "Vegetable Biryani",
        description:
          "Long-grain rice cooked with mixed vegetables, mint and whole spices. Served with raitha.",
        diet: "veg",
        signature: true,
      },
      {
        name: "Veg Pulao",
        description:
          "A mild, aromatic rice of vegetables and whole spices, topped with crisp fried onions.",
        diet: "veg",
      },
      {
        name: "Paneer Butter Masala",
        description:
          "Soft paneer in a smooth, gently sweet tomato, butter and cashew gravy with a swirl of cream.",
        diet: "veg",
      },
      {
        name: "Veg Kurma",
        description:
          "Mixed vegetables in a mild coconut gravy scented with fennel and cardamom.",
        diet: "veg",
      },
      {
        name: "Bisi Bele Bath",
        description:
          "Rice, lentils and vegetables cooked with tamarind, ghee and a roasted spice blend until soft and comforting.",
        diet: "veg",
      },
      {
        name: "Idiyappam with Veg Paya",
        description:
          "Steamed string hoppers with a thin, peppery coconut-milk stew of mixed vegetables.",
        diet: "veg",
      },
    ],
  },
  {
    id: "rice",
    image: "bananaLeaf",
    title: "Rice & Accompaniments",
    group: "veg",
    intro: "The heart of a banana-leaf virundhu.",
    dishes: [
      {
        name: "White Rice",
        description: "Plain steamed rice, soft and separate. The base of a traditional meal.",
        diet: "veg",
      },
      {
        name: "Sambar",
        description:
          "Lentil and vegetable stew with tamarind and roasted sambar powder, finished with a mustard and curry leaf tempering.",
        diet: "veg",
        signature: true,
      },
      {
        name: "Rasam",
        description:
          "A thin, peppery broth of tamarind, tomato, cumin and garlic. Over rice or sipped on its own.",
        diet: "veg",
      },
      {
        name: "Vatha Kulambu",
        description:
          "A thick, dark tamarind gravy with sun-dried berries, shallots and garlic. Tangy and spicy.",
        diet: "veg",
      },
      {
        name: "Kootu & Poriyal",
        description:
          "Two vegetable sides: kootu with lentils and coconut, and poriyal, a dry stir-fry with grated coconut.",
        diet: "veg",
      },
      {
        name: "Onion Raitha",
        description:
          "Sliced onion in cool, lightly salted yoghurt with green chilli and coriander.",
        diet: "veg",
      },
      {
        name: "Brinjal Pachadi",
        description: "Small brinjals cooked soft in a tangy, spiced gravy.",
        diet: "veg",
      },
    ],
  },
  {
    id: "chutneys",
    image: "idliChutney",
    title: "Chutneys & Sides",
    group: "veg",
    intro: "Fresh accompaniments for tiffin and rice.",
    dishes: [
      {
        name: "Coconut Chutney",
        description:
          "Fresh coconut ground with roasted gram and green chilli, tempered with mustard, red chilli and curry leaves.",
        diet: "veg",
      },
      {
        name: "Kara Chutney",
        description:
          "A spicy red chutney of onion, tomato, garlic and dried chilli. For idli, dosa and paniyaram.",
        diet: "veg",
      },
      {
        name: "Appalam & Pickle",
        description: "Crisp lentil wafers with spicy, tangy pickles for crunch and bite.",
        diet: "veg",
      },
    ],
  },
  {
    id: "desserts",
    image: "gulabJamun",
    title: "Desserts & Traditional Sweets",
    group: "sweets",
    intro: "A sweet course for every celebration.",
    dishes: [
      {
        name: "Elaneer Payasam",
        description:
          "Chilled tender-coconut payasam in sweetened, cardamom-scented milk. Delicate and cooling.",
        diet: "veg",
        signature: true,
      },
      {
        name: "Gulab Jamun",
        description:
          "Soft milk dumplings fried deep golden and soaked in warm cardamom syrup.",
        diet: "veg",
      },
      {
        name: "Falooda",
        description:
          "Rose syrup, chilled milk, vermicelli and basil seeds, crowned with ice cream and nuts.",
        diet: "veg",
      },
      {
        name: "Phirni",
        description:
          "Creamy ground-rice pudding slow-cooked in milk with cardamom, served chilled with pistachio.",
        diet: "veg",
      },
      {
        name: "Bread Halwa",
        description:
          "Bread roasted in ghee and cooked down with sugar and milk until glossy, with fried cashews.",
        diet: "veg",
      },
      {
        name: "Pineapple Kesari",
        description:
          "Roasted semolina with pineapple, sugar and ghee, soft, golden and garnished with nuts.",
        diet: "veg",
      },
    ],
  },
  {
    id: "ice-creams",
    image: "falooda",
    title: "Ice Creams & Frozen",
    group: "sweets",
    intro: "Cups, slices and scoops to finish with.",
    dishes: [
      {
        name: "Ice Cream Cup",
        description: "Vanilla or chocolate cups finished with nuts and a wafer roll.",
        diet: "veg",
      },
      {
        name: "Orange Ice Cream",
        description: "Smooth, citrus-bright ice cream with a tangy finish.",
        diet: "veg",
      },
      {
        name: "Cassata",
        description:
          "Layered ice cream in several flavours over a thin cake base, edged with crushed nuts.",
        diet: "veg",
      },
      {
        name: "Abukatta Ice Cream",
        description: "A generous scoop topped with chopped nuts and rose petals.",
        diet: "veg",
      },
    ],
  },
  {
    id: "drinks",
    image: "filterCoffee",
    title: "Drinks & Refreshments",
    group: "sweets",
    intro: "For the welcome, and for after the meal.",
    dishes: [
      {
        name: "Fresh Juice",
        description: "Seasonal fruit juice such as orange, watermelon or pineapple.",
        diet: "veg",
      },
      {
        name: "Butter Milk",
        description: "Chilled spiced yoghurt drink with ginger, green chilli and curry leaves.",
        diet: "veg",
      },
      {
        name: "Mocktails",
        description: "Colourful alcohol-free drinks of fruit juice, syrups and soda over ice.",
        diet: "veg",
      },
      {
        name: "Filter Coffee / Tea",
        description: "Frothy South Indian filter coffee or hot milk tea, freshly made.",
        diet: "veg",
      },
      {
        name: "Cut Fruit / Fruit Salad",
        description: "Fresh seasonal fruit, cut bite-sized and served chilled.",
        diet: "veg",
      },
    ],
  },
  {
    id: "live-counters",
    image: "sweets",
    title: "Live Counters",
    group: "counters",
    intro: "Prepared in front of your guests.",
    dishes: [
      {
        name: "Chocolate Fountain",
        description:
          "A tiered fountain of flowing chocolate with wafers, marshmallows and fruit for dipping.",
        diet: "veg",
        signature: true,
      },
      {
        name: "Popcorn & Sugar Candy Counter",
        description: "A staffed stall serving hot popcorn and spun candy, made on the spot.",
        diet: "veg",
      },
      {
        name: "Ice Cream Scooping Counter",
        description:
          "Ice cream scooped to order for each guest, with sprinkles, sauces and wafers.",
        diet: "veg",
      },
    ],
  },
  {
    id: "finishing",
    image: "sadhya",
    title: "Finishing Touches & Add-ons",
    group: "counters",
    intro: "Small things guests remember.",
    dishes: [
      {
        name: "Beeda",
        description:
          "Betel leaf folded around gulkand, coconut and fennel, pinned with a cherry. A traditional mouth freshener.",
        diet: "veg",
      },
      {
        name: "Rice & Rasam",
        description: "Steamed rice with hot, peppery rasam. Simple, light and soothing.",
        diet: "veg",
      },
      {
        name: "Packaged Drinking Water",
        description: "Chilled bottled water supplied for your guests.",
        diet: "veg",
      },
      {
        name: "Banana Leaf Service",
        description: "Fresh banana leaves so the meal can be laid out in the traditional style.",
        diet: "veg",
      },
    ],
  },
];

export const dishCount = menu.reduce((n, c) => n + c.dishes.length, 0);

export function dishId(categoryId: string, dish: Dish) {
  return `${categoryId}:${dish.name}`;
}
