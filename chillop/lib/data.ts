// ---------------------------------------------------------------
// Edit everything about the business here.
// ---------------------------------------------------------------

export const business = {
  name: "Chillop Juicery & Café",
  shortName: "Chillop",
  location: "Bekal Fort",
  tagline: "Fresh Juices · Shakes · Bites",
  badge: "Fresh & Chill at Bekal Fort",
  phoneDisplay: "+91 92922 28044",
  phoneE164: "+919292228044",
  whatsapp: "https://wa.me/919292228044?text=Hi%20Chillop!%20I%27d%20like%20to%20place%20an%20order.",
  call: "tel:+919292228044",
  instagramHandle: "@chillopcafebekal",
  instagram: "https://www.instagram.com/chillopcafebekal",
  directions:
    "https://www.google.com/maps/place/12%C2%B023'45.3%22N+75%C2%B002'04.0%22E/@12.3937056,74.9306572,12.33z/data=!4m4!3m3!8m2!3d12.3959179!4d75.0344315?hl=en",
  // No Google review link was provided, so this opens a Google Maps search
  // for the café. Replace with your "Write a review" link when you have it.
  rateUs: "https://www.google.com/maps/search/?api=1&query=Chillop+Juicery+%26+Caf%C3%A9+Bekal+Fort",
  lat: 12.3959179,
  lng: 75.0344315,
};

export type MenuItem = { name: string; price?: number };
export type MenuCategory = { title: string; emoji: string; items: MenuItem[] };
export type MenuSection = {
  id: "food" | "drinks";
  label: string;
  image: string;
  categories: MenuCategory[];
};

export const menu: MenuSection[] = [
  {
    id: "food",
    label: "Food",
    image: "/menu-food.jpg",
    categories: [
      {
        title: "Burgers",
        emoji: "🍔",
        items: [
          { name: "Chicken Patty Burger", price: 100 },
          { name: "Veg Patty Burger", price: 90 },
          { name: "Chicken Finger Burger", price: 129 },
          { name: "Jumbo Finger Burger", price: 199 },
        ],
      },
      {
        title: "Chicken Bites",
        emoji: "🍗",
        items: [
          { name: "Chicken Nuggets", price: 120 },
          { name: "Chicken Pops", price: 110 },
          { name: "Chicken Fingers", price: 129 },
        ],
      },
      {
        title: "Wraps & Rolls",
        emoji: "🌯",
        items: [
          { name: "Chicken Finger Wrap", price: 110 },
          { name: "Mini Chicken Wrap", price: 69 },
          { name: "Sausage Roll", price: 99 },
          { name: "Paneer Wrap", price: 129 },
          { name: "Mixed Vegetable Wrap", price: 100 },
        ],
      },
      {
        title: "French Fries",
        emoji: "🍟",
        items: [
          { name: "Classic Fries", price: 69 },
          { name: "Spicy Fries", price: 79 },
        ],
      },
      {
        title: "Loaded Fries",
        emoji: "🧀",
        items: [
          { name: "Full", price: 199 },
          { name: "Half", price: 129 },
        ],
      },
      {
        title: "Club Sandwiches",
        emoji: "🥪",
        items: [
          { name: "Chicken Club", price: 169 },
          { name: "Veg Club", price: 159 },
          { name: "Sausage Club", price: 149 },
        ],
      },
      {
        title: "Pasta",
        emoji: "🍝",
        items: [
          { name: "Paneer Pasta", price: 149 },
          { name: "Chicken Pasta", price: 129 },
          { name: "Mixed Veg Pasta", price: 119 },
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks & Desserts",
    image: "/menu-drinks.jpg",
    categories: [
      {
        title: "Fresh Juices",
        emoji: "🍊",
        items: [
          { name: "Orange", price: 70 },
          { name: "Lime", price: 40 },
          { name: "Mosambi", price: 60 },
          { name: "Mint Lime", price: 50 },
          { name: "Pineapple", price: 70 },
          { name: "Papaya", price: 80 },
        ],
      },
      {
        title: "Mojitos",
        emoji: "🍹",
        items: [
          { name: "Mint Lime", price: 79 },
          { name: "Blue Curacao", price: 79 },
          { name: "Green Apple", price: 89 },
          { name: "Strawberry", price: 79 },
          { name: "Passion Fruit", price: 89 },
        ],
      },
      {
        title: "Ice Cream Shakes",
        emoji: "🥤",
        items: [
          { name: "Dairy Milk", price: 100 },
          { name: "Snickers", price: 100 },
          { name: "Oreo", price: 100 },
          { name: "Vanilla", price: 100 },
          { name: "Chocolate", price: 100 },
          { name: "Strawberry", price: 100 },
          { name: "Mango", price: 100 },
          { name: "Butterscotch", price: 100 },
          { name: "Pista", price: 100 },
        ],
      },
      {
        title: "Ice Cream & Desserts",
        emoji: "🍨",
        items: [
          { name: "Single Scoop", price: 40 },
          { name: "Gadbad", price: 99 },
          { name: "Dilkhush", price: 120 },
          { name: "Fruit Salad", price: 79 },
          { name: "Falooda", price: 110 },
          { name: "Chillop Special", price: 159 },
          { name: "Chillop Classic (Choice)", price: 169 },
        ],
      },
      {
        title: "Fresh Fruit & Nut Shakes",
        emoji: "🥑",
        items: [
          { name: "Papaya Shake", price: 90 },
          { name: "Chikoo Shake", price: 90 },
          { name: "Cashew Shake", price: 100 },
          { name: "Dry Fruit Mix Shake", price: 129 },
          { name: "Avocado Shake", price: 100 },
          { name: "Apple Shake", price: 100 },
          { name: "Banana Shake", price: 90 },
          { name: "Seasonal Shake" },
        ],
      },
      {
        title: "Hot Beverages",
        emoji: "☕",
        items: [
          { name: "Tea", price: 15 },
          { name: "Coffee", price: 20 },
          { name: "Boost", price: 20 },
          { name: "Horlicks", price: 20 },
          { name: "Milk", price: 20 },
        ],
      },
      {
        title: "Cold Beverages",
        emoji: "🧋",
        items: [
          { name: "Cold Coffee", price: 80 },
          { name: "Cold Boost", price: 80 },
        ],
      },
      {
        title: "Cake Items",
        emoji: "🍰",
        items: [{ name: "Cake Slice" }, { name: "Full Cake" }],
      },
    ],
  },
];
