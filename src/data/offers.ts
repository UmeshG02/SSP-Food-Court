export interface SpecialOffer {
  id: number;
  title: string;
  tagline: string;
  discount: string;
  description: string;
  code: string;
  gradient: string;
  tag: string;
}

export const specialOffers: SpecialOffer[] = [
  {
    id: 1,
    title: "Tandoori Feast Night",
    tagline: "Start the weekend with smokey delicacies",
    discount: "20% OFF",
    description: "Enjoy 20% off all clay-oven tandoori platters and chef's special kebabs every Friday. Baked fresh in traditional clay pots.",
    code: "TANDOORI20",
    gradient: "from-orange-600 to-red-600",
    tag: "Every Friday"
  },
  {
    id: 2,
    title: "Chai & Snack Happy Hour",
    tagline: "Elevate your mid-day refreshment",
    discount: "FREE CHAI",
    description: "Get a complimentary frothed Madras Filter Coffee or Artisan Masala Chai with any signature starter platter. Valid daily 3 PM - 6 PM.",
    code: "CHAIHOUR",
    gradient: "from-amber-600 to-orange-500",
    tag: "Daily 3-6 PM"
  },
  {
    id: 3,
    title: "Shahi Family Feast",
    tagline: "Memorable dining, exquisite heritage tastes",
    discount: "SAVE 25%",
    description: "Order our grand multi-course family dining package including 2 Royal Starters, 3 Mughlai Mains, and a choice of premium desserts.",
    code: "SHAHIFEAST",
    gradient: "from-yellow-500 to-amber-600",
    tag: "Weekend Specials"
  }
];
