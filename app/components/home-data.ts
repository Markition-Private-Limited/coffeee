// Placeholder content — swap freely, structure is what matters.

// The live site URL — every canonical link, share link, sitemap entry and
// structured-data @id reads from this one place.
export const SITE_URL = "https://coffeeplanet-karachi.com";

export type MenuItem = {
  name: string;
  note: string;
  price: string;
  tone: "espresso" | "mocha" | "latte";
  size: "feature" | "wide" | "small";
};

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Flat White",
    note: "Double ristretto, steamed milk, micro-foam.",
    price: "Rs 850",
    tone: "espresso",
    size: "feature",
  },
  {
    name: "Cortado",
    note: "Equal parts espresso and warm milk.",
    price: "Rs 750",
    tone: "mocha",
    size: "small",
  },
  {
    name: "Spanish Latte",
    note: "Condensed milk, double shot, light foam.",
    price: "Rs 900",
    tone: "latte",
    size: "small",
  },
  {
    name: "Cold Brew",
    note: "Steeped eighteen hours, served over ice.",
    price: "Rs 800",
    tone: "espresso",
    size: "wide",
  },
  {
    name: "Mocha",
    note: "House chocolate, espresso, steamed milk.",
    price: "Rs 950",
    tone: "mocha",
    size: "small",
  },
  {
    name: "Pastel de Nata",
    note: "Baked fresh every morning, served warm.",
    price: "Rs 450",
    tone: "latte",
    size: "small",
  },
];

// ---------- Full menu (the /menu page) ----------

export type MenuTag = "New" | "Bestseller" | "Iced" | "Hot";

export type MenuItemSize = { label: string; price: string };

export type FullMenuItem = {
  name: string;
  description?: string;
  // Either a flat price, or a few sizes with their own price — never both.
  price?: string;
  sizes?: MenuItemSize[];
  tags?: MenuTag[];
  // Optional. Leave unset to show the branded fallback (MenuPhotoFrame).
  photo?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  tone: "espresso" | "mocha" | "latte";
  items: FullMenuItem[];
};

export const FULL_MENU: MenuCategory[] = [
  {
    id: "hot-coffee",
    label: "Hot Coffee",
    tone: "espresso",
    items: [
      {
        name: "Espresso",
        description: "Double shot, pulled to order.",
        price: "Rs 450",
        tags: ["Bestseller"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Americano",
        description: "Espresso and hot water, your call on strength.",
        price: "Rs 500",
      },
      {
        name: "Cappuccino",
        description: "Equal parts espresso, milk and foam.",
        sizes: [
          { label: "S", price: "Rs 550" },
          { label: "M", price: "Rs 650" },
          { label: "L", price: "Rs 750" },
        ],
      },
      {
        name: "Flat White",
        description: "Double ristretto, steamed milk, micro-foam.",
        price: "Rs 850",
        tags: ["Bestseller"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Mocha",
        description: "House chocolate, espresso, steamed milk.",
        sizes: [
          { label: "S", price: "Rs 800" },
          { label: "M", price: "Rs 900" },
          { label: "L", price: "Rs 1,000" },
        ],
      },
      {
        name: "Spanish Latte",
        description: "Condensed milk, double shot, light foam.",
        price: "Rs 900",
        tags: ["Bestseller"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Turkish Coffee",
        description: "Finely ground, unfiltered, grounds settled.",
        price: "Rs 600",
        tags: ["New"],
      },
      {
        name: "Hazelnut Latte",
        description: "Hazelnut syrup, double shot, steamed milk.",
        price: "Rs 850",
      },
    ],
  },
  {
    id: "iced-coffee",
    label: "Iced Coffee",
    tone: "mocha",
    items: [
      {
        name: "Iced Latte",
        description: "Espresso over milk and ice.",
        sizes: [
          { label: "M", price: "Rs 650" },
          { label: "L", price: "Rs 750" },
        ],
        tags: ["Iced"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Iced Americano",
        description: "Espresso, cold water, lots of ice.",
        sizes: [
          { label: "M", price: "Rs 550" },
          { label: "L", price: "Rs 650" },
        ],
        tags: ["Iced"],
      },
      {
        name: "Cold Brew",
        description: "Steeped eighteen hours, served over ice.",
        price: "Rs 800",
        tags: ["Bestseller", "Iced"],
        photo: "/assets/bean.webp",
      },
      {
        name: "Iced Mocha",
        description: "Chocolate, espresso, cold milk, ice.",
        sizes: [
          { label: "M", price: "Rs 750" },
          { label: "L", price: "Rs 850" },
        ],
        tags: ["Iced"],
      },
      {
        name: "Iced Spanish Latte",
        description: "Condensed milk over ice, double shot.",
        price: "Rs 950",
        tags: ["Iced"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Nitro Cold Brew",
        description: "Cold brew on tap, nitrogen-charged for a creamy pour.",
        price: "Rs 950",
        tags: ["New", "Iced"],
      },
      {
        name: "Iced Caramel Macchiato",
        description: "Vanilla, milk, espresso poured over ice, caramel drizzle.",
        sizes: [
          { label: "M", price: "Rs 800" },
          { label: "L", price: "Rs 900" },
        ],
        tags: ["Iced"],
      },
    ],
  },
  {
    id: "frappes",
    label: "Frappes",
    tone: "latte",
    items: [
      {
        name: "Coffee Frappe",
        description: "Blended cold brew, ice, milk.",
        sizes: [
          { label: "M", price: "Rs 850" },
          { label: "L", price: "Rs 950" },
        ],
        tags: ["Iced"],
        photo: "/assets/cup.webp",
      },
      {
        name: "Caramel Frappe",
        description: "Caramel and espresso, blended with ice.",
        sizes: [
          { label: "M", price: "Rs 900" },
          { label: "L", price: "Rs 1,000" },
        ],
      },
      {
        name: "Mocha Frappe",
        description: "Chocolate and espresso, blended, whipped cream.",
        sizes: [
          { label: "M", price: "Rs 900" },
          { label: "L", price: "Rs 1,000" },
        ],
        tags: ["Bestseller"],
        photo: "/assets/bean.webp",
      },
      {
        name: "Vanilla Bean Frappe",
        description: "Vanilla bean and milk, blended with ice.",
        sizes: [
          { label: "M", price: "Rs 850" },
          { label: "L", price: "Rs 950" },
        ],
      },
    ],
  },
  {
    id: "tea",
    label: "Tea",
    tone: "mocha",
    items: [
      {
        name: "Karachi Chai",
        description: "Strong black tea, full-cream milk, cardamom.",
        price: "Rs 350",
        tags: ["Bestseller", "Hot"],
      },
      {
        name: "Masala Chai",
        description: "Black tea, whole spices, steamed milk.",
        price: "Rs 400",
        tags: ["Hot"],
      },
      {
        name: "Green Tea",
        description: "Loose leaf, steeped light.",
        price: "Rs 400",
      },
      {
        name: "Peppermint Tea",
        description: "Fresh mint, steeped hot.",
        price: "Rs 400",
        tags: ["Hot"],
      },
      {
        name: "Iced Tea",
        description: "Black tea, lemon, served cold.",
        price: "Rs 450",
        tags: ["Iced"],
      },
      {
        name: "Earl Grey",
        description: "Bergamot-scented black tea, steeped loose leaf.",
        price: "Rs 400",
        tags: ["Hot"],
      },
      {
        name: "Lemon Ginger Tea",
        description: "Fresh ginger, lemon, steeped hot.",
        price: "Rs 400",
        tags: ["Hot"],
      },
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast",
    tone: "espresso",
    items: [
      {
        name: "Cheese Omelette",
        description: "Fluffy omelette filled with melted cheese.",
        price: "Rs 750",
        tags: ["Bestseller"],
      },
      {
        name: "Mexican Cheese Omelette",
        description: "Grilled chicken, jalapenos, mixed bell peppers, cheese.",
        price: "Rs 850",
        tags: ["Hot"],
      },
      {
        name: "Classic Pancakes",
        description: "Stacked, served with maple syrup.",
        price: "Rs 700",
      },
      {
        name: "Nutella Pancake",
        description: "Stacked pancakes with Nutella drizzle.",
        price: "Rs 850",
        tags: ["Bestseller"],
      },
      {
        name: "French Toast",
        description: "Brioche, cinnamon, served with butter and syrup.",
        price: "Rs 750",
        photo: "/assets/pastry.webp",
      },
      {
        name: "Granola & Yogurt",
        description: "House granola, seasonal fruit, honey.",
        price: "Rs 650",
      },
      {
        name: "Avocado Toast",
        description: "Sourdough, smashed avocado, chilli flakes, lemon.",
        price: "Rs 800",
        tags: ["New"],
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches & Wraps",
    tone: "mocha",
    items: [
      {
        name: "Club Sandwich",
        description: "Chicken, egg, lettuce, tomato, triple-stacked.",
        price: "Rs 950",
        tags: ["Bestseller"],
      },
      {
        name: "Grilled Chicken Wrap",
        description: "Grilled chicken, lettuce, garlic mayo, flour wrap.",
        price: "Rs 900",
      },
      {
        name: "Halloumi Wrap",
        description: "Grilled halloumi, roasted peppers, mint yogurt.",
        price: "Rs 850",
        tags: ["New"],
      },
      {
        name: "Tuna Melt",
        description: "Tuna, melted cheddar, grilled sourdough.",
        price: "Rs 950",
        tags: ["Hot"],
      },
      {
        name: "Veggie Panini",
        description: "Grilled vegetables, pesto, mozzarella.",
        price: "Rs 800",
      },
      {
        name: "Turkey Pesto Sandwich",
        description: "Sliced turkey, basil pesto, sun-dried tomato.",
        price: "Rs 900",
      },
    ],
  },
  {
    id: "bakery",
    label: "Bakery & Pastries",
    tone: "latte",
    items: [
      {
        name: "Pastel de Nata",
        description: "Baked fresh every morning, served warm.",
        price: "Rs 450",
        tags: ["Bestseller"],
        photo: "/assets/pastry.webp",
      },
      {
        name: "Butter Croissant",
        description: "Laminated daily, baked to order.",
        price: "Rs 400",
      },
      {
        name: "Almond Croissant",
        description: "Butter croissant, almond cream, toasted flakes.",
        price: "Rs 500",
        tags: ["New"],
      },
      {
        name: "Banana Bread Slice",
        description: "Baked in-house, walnuts folded through.",
        price: "Rs 380",
      },
      {
        name: "Cheese Toastie",
        description: "Grilled sourdough, three cheeses.",
        price: "Rs 650",
        tags: ["Hot"],
      },
      {
        name: "Chocolate Chip Cookie",
        description: "Baked fresh, soft centre.",
        price: "Rs 280",
      },
      {
        name: "Cinnamon Roll",
        description: "Soft-baked, cream cheese icing.",
        price: "Rs 450",
        tags: ["New"],
      },
      {
        name: "Blueberry Muffin",
        description: "Baked fresh, whole blueberries folded through.",
        price: "Rs 400",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    tone: "espresso",
    items: [
      {
        name: "Nutella Crepe",
        description: "Nutella-filled crepe, chocolate drizzle.",
        price: "Rs 750",
        tags: ["Bestseller"],
      },
      {
        name: "Molten Lava Cake",
        description: "Warm chocolate cake, liquid centre, vanilla ice cream.",
        price: "Rs 850",
        tags: ["Hot"],
      },
      {
        name: "Affogato",
        description: "Vanilla ice cream, double shot poured over.",
        price: "Rs 650",
        tags: ["Bestseller"],
      },
      {
        name: "Brownie Sundae",
        description: "Warm brownie, ice cream, chocolate sauce, nuts.",
        price: "Rs 850",
      },
    ],
  },
  {
    id: "shakes",
    label: "Shakes & Smoothies",
    tone: "mocha",
    items: [
      {
        name: "Oreo Milkshake",
        description: "Crushed Oreo, vanilla ice cream, milk.",
        price: "Rs 900",
        tags: ["Bestseller", "Iced"],
      },
      {
        name: "Nutella Milkshake",
        description: "Nutella, milk, vanilla ice cream, blended.",
        price: "Rs 950",
        tags: ["Iced"],
      },
      {
        name: "Mango Smoothie",
        description: "Fresh mango, yogurt, honey.",
        price: "Rs 800",
        tags: ["Iced"],
      },
      {
        name: "Berry Blast Smoothie",
        description: "Mixed berries, yogurt, honey.",
        price: "Rs 850",
        tags: ["New", "Iced"],
      },
      {
        name: "Peanut Butter Shake",
        description: "Peanut butter, banana, milk, blended.",
        price: "Rs 900",
      },
      {
        name: "Banana Shake",
        description: "Fresh banana, milk, a little honey.",
        price: "Rs 700",
      },
    ],
  },
];

export const STORY_FACTS = [
  { value: "2005", label: "Founded in Dubai" },
  { value: "100%", label: "Arabica, always" },
  { value: "2012", label: "Arrived in Pakistan" },
];

export const STORY_QUOTE =
  "We roast our own beans, pull every shot to order, and treat a counter regular like someone we actually know.";

// Full gallery (homepage teaser + the /gallery page share this one list —
// add a photo by adding one entry here). Placeholder media: the site only
// has three product shots and one banner clip to work with so far, reused
// across entries; swap each `src`/`poster` for real café photography when
// it's shot, the layout adapts on its own.
export type GalleryMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  orientation: "vertical" | "horizontal";
  caption?: string;
  alt: string;
};

export const GALLERY_MEDIA: GalleryMedia[] = [
  {
    type: "video",
    src: "/assets/banner/menu-banner.mp4",
    poster: "/assets/banner/menu-banner-poster.jpg",
    orientation: "horizontal",
    caption: "Beans, roasting",
    alt: "Coffee beans roasting, close up",
  },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", caption: "Flat white, morning light", alt: "Flat white on the counter in morning light" },
  { type: "image", src: "/assets/pastry.webp", orientation: "horizontal", alt: "Pastel de nata, fresh from the oven" },
  { type: "image", src: "/assets/bean.webp", orientation: "horizontal", caption: "Single-origin, Ethiopia", alt: "Roasted Arabica beans, close up" },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", alt: "Cortado on a wooden tray" },
  {
    type: "video",
    src: "/assets/banner/menu-banner.mp4",
    poster: "/assets/banner/menu-banner-poster.jpg",
    orientation: "horizontal",
    caption: "Espresso, pulled to order",
    alt: "Espresso shot pulling at the bar",
  },
  { type: "image", src: "/assets/pastry.webp", orientation: "horizontal", alt: "The counter on a quiet morning" },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", caption: "Cortado, counter seat", alt: "Cortado held at the counter" },
  { type: "image", src: "/assets/bean.webp", orientation: "horizontal", alt: "Green beans before roasting" },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", alt: "Latte art, close up" },
  {
    type: "video",
    src: "/assets/banner/menu-banner.mp4",
    poster: "/assets/banner/menu-banner-poster.jpg",
    orientation: "horizontal",
    alt: "Milk steaming for a flat white",
  },
  { type: "image", src: "/assets/bean.webp", orientation: "horizontal", caption: "The roastery", alt: "Bags of roasted beans on the shelf" },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", caption: "Cold brew, iced", alt: "Cold brew in a tall glass" },
  { type: "image", src: "/assets/pastry.webp", orientation: "horizontal", caption: "Pastel de nata, fresh", alt: "Pastries on the display stand" },
  { type: "image", src: "/assets/cup.webp", orientation: "vertical", alt: "Mocha on the bar" },
  {
    type: "video",
    src: "/assets/banner/menu-banner.mp4",
    poster: "/assets/banner/menu-banner-poster.jpg",
    orientation: "horizontal",
    caption: "Steaming milk",
    alt: "Steaming milk for a latte",
  },
  { type: "image", src: "/assets/bean.webp", orientation: "horizontal", alt: "The grinder at the bar" },
  { type: "image", src: "/assets/pastry.webp", orientation: "horizontal", caption: "Closing up, evening", alt: "The counter at closing time" },
];

export const CAFE = {
  area: "DHA Phase 8, Karachi",
  hours: "8:00 AM – 1:00 AM",
  directionsHref: "/location",
};

// ---------- Location page ----------
// Address, map links, hours, phone, WhatsApp and Instagram all live here —
// changing them updates the /location page, the footer and the homepage
// café teaser together.

export const LOCATION = {
  line1: "22-C, Zulfiqar Commercial, Street 5",
  line2: "DHA Phase 8, Karachi",
  note: "Next to Creek Walk",
  copyText: "22-C, Zulfiqar Commercial, Street 5, DHA Phase 8, Karachi",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=22-C+Zulfiqar+Commercial+Street+5+DHA+Phase+8+Karachi",
  mapEmbedSrc:
    "https://www.google.com/maps?q=22-C+Zulfiqar+Commercial+Street+5+DHA+Phase+8+Karachi&output=embed",
};

// Index 0 = Sunday … 6 = Saturday, matching Date#getDay() in the Asia/Karachi
// timezone. "close" before/equal to "open" means it rolls past midnight.
export type DayHours = { open: string; close: string };

export const WEEKDAY_LABELS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const HOURS: DayHours[] = WEEKDAY_LABELS.map(() => ({ open: "08:00", close: "01:00" }));

export const SPACE_PHOTOS = [
  { src: "/assets/bean.webp", alt: "The counter at Coffee Planet, DHA Phase 8" },
  { src: "/assets/pastry.webp", alt: "Pastry case by the window" },
  { src: "/assets/cup.webp", alt: "A table by the entrance" },
];

export const FOOTER = {
  area: "DHA Phase 8, Karachi",
  hours: "Open daily, 8:00 AM – 1:00 AM",
  phone: "+92 300 000 0000",
  instagram: "https://instagram.com/coffeeplanet",
  facebook: "https://facebook.com/coffeeplanet",
  links: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Location", href: "/location" },
  ],
};

// ---------- Local business info (for structured data / SEO) ----------
// Built from the fields above, so updating address, hours or phone there
// updates the search-engine data too.

function parsePrice(price: string): number {
  return Number(price.replace(/[^0-9.]/g, ""));
}

const ALL_MENU_PRICES = FULL_MENU.flatMap((category) =>
  category.items.flatMap((item) =>
    item.sizes ? item.sizes.map((size) => parsePrice(size.price)) : item.price ? [parsePrice(item.price)] : [],
  ),
).filter((price) => price > 0);

export const BUSINESS = {
  name: "Coffee Planet Karachi",
  telephone: FOOTER.phone,
  address: {
    streetAddress: LOCATION.line1,
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  instagram: FOOTER.instagram,
  menuUrl: `${SITE_URL}/menu`,
  priceRangeMin: Math.min(...ALL_MENU_PRICES),
  priceRangeMax: Math.max(...ALL_MENU_PRICES),
  openingHours: WEEKDAY_LABELS.map((label, i) => ({
    day: label,
    opens: HOURS[i].open,
    closes: HOURS[i].close,
  })),
};
