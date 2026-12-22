import { img } from "./images";

export const services = [
  {
    slug: "weddings",
    title: "Weddings & Receptions",
    short: "Grand banana-leaf virundhu or elegant buffets for the biggest day of your family.",
    description:
      "From the muhurtham breakfast to the reception dinner, we plan every meal of the wedding. Choose a traditional banana-leaf feast served at the table, a buffet with live counters, or both across the days of your celebration.",
    points: [
      "Muhurtham tiffin, lunch virundhu and reception dinner",
      "Non-veg, mixed or pure-veg menus, cooked in separate setups on request",
      "Welcome drinks, live counters and a dessert course",
      "Trained serving staff for leaf service or buffet",
    ],
    image: img.sadhya,
    icon: "rings",
  },
  {
    slug: "family-functions",
    title: "Birthdays & Family Functions",
    short: "Seemantham, naming ceremonies, birthdays, housewarmings and anniversaries.",
    description:
      "Intimate gatherings deserve the same care as big ones. We cater family functions at home, in halls and terraces, with menus that suit both the elders and the children at the table.",
    points: [
      "Gruhapravesam, seemantham, ear-piercing and naming ceremonies",
      "Birthday menus with kid-friendly starters and live counters",
      "Flexible guest counts, from small gatherings to large halls",
      "Doorstep delivery or full service with staff",
    ],
    image: img.tamilThali,
    icon: "cake",
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    short: "Conferences, product launches, team celebrations and festive office lunches.",
    description:
      "Reliable, on-time catering for offices across Chennai. We handle setup and service so your team can focus on the event, with clear menus, tidy buffets and food that arrives hot.",
    points: [
      "Breakfast, lunch, high-tea and dinner buffets",
      "Pongal, Diwali and year-end celebration menus",
      "Packed meal boxes for training days and off-sites",
      "Proper invoices for your accounts team",
    ],
    image: img.buffet,
    icon: "briefcase",
  },
  {
    slug: "daily-meals",
    title: "Corporate & Daily Meals",
    short: "Fresh, home-style lunches delivered daily to offices, factories and teams.",
    description:
      "Wholesome South Indian meals delivered every working day. A rotating weekly menu keeps it interesting, and we can scale portions up or down as your headcount changes.",
    points: [
      "Daily veg and non-veg meal plans",
      "Rotating weekly menus with rice, sambar, poriyal and more",
      "Bulk supply for offices, factories and site teams",
      "Monthly billing for regular clients",
    ],
    image: img.tamilThaliTall,
    icon: "calendar",
  },
  {
    slug: "biryani-orders",
    title: "Bulk Biryani Orders",
    short: "Firewood mutton and chicken biryani by the kilo, with all the traditional sides.",
    description:
      "Our firewood biryani, cooked our own style, is the dish guests ask about. Order it by the kilo for parties, festivals and get-togethers, with raitha, brinjal gravy, chicken 65 and a sweet to round off the meal.",
    points: [
      "Mutton, chicken and vegetable biryani",
      "Raitha, brinjal pachadi, chicken 65 and bread halwa",
      "Festive specials such as Christmas bucket biryani",
      "Banana leaves and water bottles on request",
    ],
    image: img.biryaniServe,
    icon: "pot",
  },
  {
    slug: "live-counters",
    title: "Live Counters & Desserts",
    short: "Chocolate fountains, ice cream scooping, popcorn and candy counters.",
    description:
      "Add theatre to your event. Our live counters are staffed and prepared in front of your guests, a favourite with children and adults alike.",
    points: [
      "Chocolate fountain with dippers",
      "Ice cream scooping counter with toppings",
      "Popcorn and sugar candy stall",
      "Beeda and finishing touches after the meal",
    ],
    image: img.sweets,
    icon: "sparkles",
  },
] as const;

export const processSteps = [
  {
    title: "Tell us about your event",
    text: "Share the date, venue, guest count and the kind of food you love, by phone, WhatsApp or our enquiry form.",
  },
  {
    title: "Plan the menu together",
    text: "We suggest a menu for your occasion and budget. Pick dishes from our menu, swap items, or ask for a family favourite.",
  },
  {
    title: "Confirm your date",
    text: "Once the menu and quote are agreed, a small advance confirms your booking. We share a clear written menu.",
  },
  {
    title: "We cook, serve & clean up",
    text: "Our team cooks fresh on the day, sets up, serves your guests and leaves the place tidy, so you can celebrate.",
  },
];

export const promises = [
  {
    title: "Cooked fresh, the same day",
    text: "Every dish is prepared on the day of your event from fresh ingredients. Nothing is reheated from yesterday.",
  },
  {
    title: "Our own style of cooking",
    text: "Firewood biryani, mutton and chicken dishes made to our own recipes and served hot on the banana leaf.",
  },
  {
    title: "Hygiene you can see",
    text: "Clean kitchens, uniformed staff with gloves and caps, covered transport and food-grade containers.",
  },
  {
    title: "On time, every time",
    text: "We plan backwards from your muhurtham or event time, so food is hot and ready when your guests are.",
  },
  {
    title: "Menus made for you",
    text: "Start with a biryani package or customize every dish. We build the menu around your guests, traditions and budget.",
  },
  {
    title: "Clear, honest quotes",
    text: "A written menu and quote before you book, with everything included spelled out. No surprises on the day.",
  },
];

/**
 * ⚠️ SAMPLE REVIEWS — replace with real customer feedback before launch.
 * Copy genuine reviews from Google, WhatsApp or JustDial (with permission).
 * Set `published: true` only on real reviews; unpublished ones are hidden
 * on the live site (they only show during local development).
 */
export const testimonials: {
  name: string;
  event: string;
  location: string;
  quote: string;
  rating: number;
  published: boolean;
}[] = [
  {
    name: "Priya & Karthik",
    event: "Wedding reception",
    location: "Tambaram",
    quote:
      "The mutton biryani was the talk of the reception. Guests kept asking who the caterer was. The team served 600 people without a single delay.",
    rating: 5,
    published: false,
  },
  {
    name: "Lakshmi R.",
    event: "Gruhapravesam",
    location: "Velachery",
    quote:
      "Pure vegetarian banana-leaf lunch exactly like my grandmother's cooking. The elaneer payasam and vatha kulambu were perfect.",
    rating: 5,
    published: false,
  },
  {
    name: "Suresh M.",
    event: "Office Pongal celebration",
    location: "OMR",
    quote:
      "On time, neatly set up and the food was hot. Our team loved the live counter. We have booked ARK for our year-end party too.",
    rating: 5,
    published: false,
  },
  {
    name: "Ayesha F.",
    event: "Daughter's birthday",
    location: "Anna Nagar",
    quote:
      "The chocolate fountain was a hit with the kids, and the chicken 65 disappeared in minutes. Very friendly team.",
    rating: 5,
    published: false,
  },
  {
    name: "Ramesh K.",
    event: "Daily office meals",
    location: "Guindy",
    quote:
      "We have been taking daily lunches for our staff for months. Fresh, homely and consistent, with a different menu every day.",
    rating: 5,
    published: false,
  },
  {
    name: "Deepa S.",
    event: "Seemantham",
    location: "Porur",
    quote:
      "They helped us plan the full menu and kept to our budget. The serving staff were polite and cleaned up everything afterwards.",
    rating: 5,
    published: false,
  },
];

export const visibleTestimonials = testimonials.filter(
  (t) => t.published || process.env.NODE_ENV !== "production",
);

export const faqs = [
  {
    q: "How far in advance should I book?",
    a: "For weddings and large events, we recommend booking 4–8 weeks ahead, especially during muhurtham season. For smaller functions and biryani orders, a few days' notice is usually enough. Call or WhatsApp us to check your date.",
  },
  {
    q: "What is the minimum number of guests?",
    a: "We cater gatherings of all sizes, from small family functions to weddings with over a thousand guests. Our biryani packages are for 100 guests and above. For bulk biryani, orders are taken by the kilo.",
  },
  {
    q: "Do you offer pure vegetarian catering?",
    a: "Yes. We prepare traditional South Indian vegetarian feasts and can arrange a separate vegetarian setup for your event on request.",
  },
  {
    q: "Why are prices not shown on the website?",
    a: "Every event is different: guest count, menu, service style and venue all change the cost. Tell us about your event and we will send a clear, written quote, usually within a few hours.",
  },
  {
    q: "Do you provide serving staff, buffet setup and banana leaves?",
    a: "Yes. We can provide uniformed serving staff, banana-leaf service, and buffet setup. Buffet setup, table frills and leaf cleaning are quoted separately so you only pay for what you need.",
  },
  {
    q: "Can I customise the menu?",
    a: "Absolutely. Choose a chicken or mutton package, or tap Customize menu to pick your own dishes, mix vegetarian and non-vegetarian items, or ask for a family recipe. Then send your list to us from the Menu page.",
  },
  {
    q: "How do I confirm a booking?",
    a: "Once the menu and quote are agreed, a small advance confirms your date. The balance is settled before and after the function as per the terms in your quote.",
  },
  {
    q: "Which areas do you serve?",
    a: "We cater across Chennai and nearby areas including Tambaram, OMR, ECR, Chengalpattu, Kanchipuram and Tiruvallur. For events further away, just ask.",
  },
  {
    q: "Can you handle allergies and dietary needs?",
    a: "Please tell us about allergies, Jain requirements or other dietary needs when you book, and we will plan the menu accordingly.",
  },
  {
    q: "Is a welcome drink included?",
    a: "A welcome drink is included with our wedding menus. For other events it can be added from our drinks menu.",
  },
];

export const eventTypes = [
  "Wedding / Reception",
  "Engagement",
  "Birthday",
  "Housewarming (Gruhapravesam)",
  "Seemantham / Baby shower",
  "Religious function",
  "Corporate event",
  "Daily office meals",
  "Bulk biryani order",
  "Other",
];
