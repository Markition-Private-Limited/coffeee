// Placeholder content — swap freely, structure is what matters.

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

export const STORY_FACTS = [
  { value: "2005", label: "Founded in Dubai" },
  { value: "100%", label: "Arabica, always" },
  { value: "2012", label: "Arrived in Pakistan" },
];

export const STORY_QUOTE =
  "We roast our own beans, pull every shot to order, and treat a counter regular like someone we actually know.";

export type GalleryItem = {
  kind: "image" | "video";
  orientation: "portrait" | "landscape";
  src?: string;
  alt: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { kind: "image", orientation: "landscape", src: "/assets/cup.webp", alt: "Coffee Planet cup on the counter" },
  { kind: "image", orientation: "portrait", src: "/assets/pastry.png", alt: "Pastel de nata, fresh from the oven" },
  { kind: "video", orientation: "landscape", src: "/assets/cup.webp", alt: "Espresso pulling at the bar" },
  { kind: "image", orientation: "portrait", src: "/assets/bean.png", alt: "Roasted Arabica bean, close up" },
  { kind: "image", orientation: "landscape", src: "/assets/pastry.png", alt: "The counter on a quiet morning" },
  { kind: "video", orientation: "portrait", src: "/assets/bean.png", alt: "Milk steaming for a flat white" },
];

export const CAFE = {
  area: "Clifton, Karachi",
  hours: "7:00 AM – 11:00 PM",
  directionsHref: "/contact",
};

export const FOOTER = {
  area: "Clifton, Karachi",
  hours: "Open daily, 7:00 AM – 11:00 PM",
  phone: "+92 300 000 0000",
  instagram: "https://instagram.com/coffeeplanet",
  facebook: "https://facebook.com/coffeeplanet",
  links: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Contact", href: "/contact" },
  ],
};
