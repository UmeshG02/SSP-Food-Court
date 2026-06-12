import { MenuItem } from "@/store/cartStore";

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: "Hara Bhara Kebab",
    description: "Pan-seared spinach, green peas, and cottage cheese patties flavored with royal spices, served with mint chutney.",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600",
    category: "Starters"
  },
  {
    id: 2,
    name: "Paneer Tikka Angare",
    description: "Chargrilled cottage cheese cubes marinated in yogurt, mustard oil, and Kashmiri red chili.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600",
    category: "Starters"
  },
  {
    id: 3,
    name: "Crispy Samosa Chaat",
    description: "Crushed potato samosas topped with spicy chickpea curry, sweetened yogurt, tamarind, and mint chutneys.",
    price: 9.49,
    image: "https://images.unsplash.com/photo-1589301773859-bb024d3ad558?auto=format&fit=crop&q=80&w=600",
    category: "Starters"
  },

  // Mughlai Mains
  {
    id: 4,
    name: "Murgh Makhani (Butter Chicken)",
    description: "Tandoori chicken pulled and simmered in a velvety tomato, cream, and cashew gravy with fenugreek leaves.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600",
    category: "Mughlai Mains"
  },
  {
    id: 5,
    name: "Paneer Butter Masala",
    description: "Cubes of cottage cheese cooked in a rich, mildly spiced tomato onion cream gravy.",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600",
    category: "Mughlai Mains"
  },
  {
    id: 6,
    name: "Shahi Awadhi Biryani",
    description: "Fragrant long-grain basmati rice layered with saffron, rose water, and slow-cooked spiced vegetables or meat.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600",
    category: "Mughlai Mains"
  },

  // Tandoori & Kebabs
  {
    id: 7,
    name: "Murgh Malai Kebab",
    description: "Succulent chicken breast chunks marinated in cheese, cream, cardamom, and cooked in the clay tandoor.",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=600",
    category: "Tandoori & Kebabs"
  },
  {
    id: 8,
    name: "Tandoori Garlic Naan",
    description: "Leavened clay-oven baked flatbread topped with minced garlic, fresh coriander, and melted butter.",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&q=80&w=600",
    category: "Tandoori & Kebabs"
  },

  // South Indian Classics
  {
    id: 9,
    name: "Ghee Roast Masala Dosa",
    description: "Thin crispy rice and lentil crepe smeared with pure aromatic ghee, stuffed with tempered potato mash.",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=600",
    category: "South Indian"
  },
  {
    id: 10,
    name: "Steamed Idli & Medu Vada Duo",
    description: "Soft fluffy rice cakes and crispy savory lentil donuts, served with coconut chutney and hot sambar.",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600",
    category: "South Indian"
  },

  // Chai & Drinks
  {
    id: 11,
    name: "Kesar Mango Lassi",
    description: "Creamy yogurt drink blended with sweet Alfonso mango pulp, infused with saffron and cardamoms.",
    price: 5.99,
    image: "/mango-lassi.png",
    category: "Chai & Drinks"
  },
  {
    id: 12,
    name: "Artisan Masala Chai",
    description: "Brewed black tea leaves simmered with milk, fresh ginger, green cardamom, cloves, and cinnamon.",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600",
    category: "Chai & Drinks"
  },
  {
    id: 13,
    name: "Madras Filter Coffee",
    description: "Traditional chicory-infused coffee drip brewed with frothed hot milk, served in a brass tumbler.",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600",
    category: "Chai & Drinks"
  },

  // Desserts & Sweets
  {
    id: 14,
    name: "Gulab Jamun with Rabri",
    description: "Warm golden-fried milk dumplings soaked in cardamom sugar syrup, topped with thick condensed milk rabri.",
    price: 8.99,
    image: "/gulab-jamun.png",
    category: "Desserts & Sweets"
  },
  {
    id: 15,
    name: "Kesar Pista Rasmalai",
    description: "Delicate flattened cottage cheese discs poached in sweetened milk infused with saffron, pistachios, and almonds.",
    price: 9.99,
    image: "/rasmalai.png",
    category: "Desserts & Sweets"
  }
];
