/**
 * DEVELOPMENT NOTICE — READ BEFORE LAUNCH
 * ----------------------------------------------------------------------
 * The real Rumah Kitchen menu has not been supplied yet. Every item below
 * is a placeholder used to build and demonstrate the menu UI (filtering,
 * search, dietary tags, spice levels, availability). Do not present this
 * data as the restaurant's actual menu. Replace every entry in
 * `menuItems` with confirmed items, descriptions, images and (if
 * supplied) prices before the site goes live. See CONTENT_CHECKLIST.md.
 * ----------------------------------------------------------------------
 */

export type MenuCategory =
  | "Rice"
  | "Noodles"
  | "Curry"
  | "Soup"
  | "Snacks"
  | "Vegetarian"
  | "Drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  /** Omit when the price hasn't been confirmed - UI shows "Ask in store". */
  price?: number;
  image: string;
  featured?: boolean;
  vegetarian?: boolean;
  vegan?: boolean;
  glutenFree?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  available?: boolean;
  /** Marks this row as sample/demo data rather than a confirmed menu item. */
  isPlaceholder: true;
};

export const PLACEHOLDER_NOTICE =
  "Sample menu for demonstration only — not the confirmed Rumah Kitchen menu.";

export const menuCategories: MenuCategory[] = [
  "Rice",
  "Noodles",
  "Curry",
  "Soup",
  "Snacks",
  "Vegetarian",
  "Drinks",
];

export const menuItems: MenuItem[] = [
  {
    id: "nasi-goreng",
    name: "Nasi Goreng",
    description:
      "Wok-fried rice tossed with vegetables, egg and a touch of chilli.",
    category: "Rice",
    image: "/images/menu/nasi-goreng.svg",
    featured: true,
    spiceLevel: 1,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "vegetable-fried-rice",
    name: "Vegetable Fried Rice",
    description: "A lighter fried rice with seasonal vegetables and herbs.",
    category: "Vegetarian",
    image: "/images/menu/vegetable-fried-rice.svg",
    vegetarian: true,
    vegan: true,
    spiceLevel: 0,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "mee-goreng",
    name: "Mee Goreng",
    description:
      "Stir-fried noodles with vegetables in a savoury-sweet sauce.",
    category: "Noodles",
    image: "/images/menu/mee-goreng.svg",
    spiceLevel: 1,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "laksa",
    name: "Laksa",
    description: "Coconut curry noodle soup finished with fresh herbs.",
    category: "Soup",
    image: "/images/menu/laksa.svg",
    featured: true,
    spiceLevel: 2,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "curry-chicken",
    name: "Curry Chicken",
    description:
      "Chicken simmered in a fragrant South-East Asian curry sauce.",
    category: "Curry",
    image: "/images/menu/curry-chicken.svg",
    spiceLevel: 2,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "beef-rendang",
    name: "Beef Rendang",
    description: "Slow-cooked beef in a rich, spiced coconut sauce.",
    category: "Curry",
    image: "/images/menu/beef-rendang.svg",
    featured: true,
    spiceLevel: 2,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "tofu-vegetable-curry",
    name: "Tofu & Vegetable Curry",
    description: "Tofu and seasonal vegetables in a mild coconut curry.",
    category: "Vegetarian",
    image: "/images/menu/tofu-vegetable-curry.svg",
    vegetarian: true,
    vegan: true,
    glutenFree: true,
    spiceLevel: 1,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "satay-chicken",
    name: "Satay Chicken",
    description: "Grilled chicken skewers served with peanut sauce.",
    category: "Snacks",
    image: "/images/menu/satay-chicken.svg",
    spiceLevel: 1,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "vegetable-spring-rolls",
    name: "Vegetable Spring Rolls",
    description: "Crisp spring rolls served with a light dipping sauce.",
    category: "Snacks",
    image: "/images/menu/vegetable-spring-rolls.svg",
    vegetarian: true,
    vegan: true,
    spiceLevel: 0,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "banana-fritters",
    name: "Banana Fritters",
    description: "Crispy fried banana fritters, a simple sweet snack.",
    category: "Snacks",
    image: "/images/menu/banana-fritters.svg",
    vegetarian: true,
    spiceLevel: 0,
    available: false,
    isPlaceholder: true,
  },
  {
    id: "iced-lemongrass-tea",
    name: "Iced Lemongrass Tea",
    description: "Refreshing iced tea infused with lemongrass.",
    category: "Drinks",
    image: "/images/menu/iced-lemongrass-tea.svg",
    vegetarian: true,
    vegan: true,
    glutenFree: true,
    spiceLevel: 0,
    available: true,
    isPlaceholder: true,
  },
  {
    id: "iced-lychee-drink",
    name: "Iced Lychee Drink",
    description: "A chilled, lightly sweet lychee drink.",
    category: "Drinks",
    image: "/images/menu/iced-lychee-drink.svg",
    vegetarian: true,
    vegan: true,
    glutenFree: true,
    spiceLevel: 0,
    available: true,
    isPlaceholder: true,
  },
];
