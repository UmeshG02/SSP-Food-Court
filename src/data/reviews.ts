export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Alexander Mercer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    date: "2 days ago",
    text: "SSP Food Court is the best fine-dining multi-cuisine experience in town! The Butter Chicken and Garlic Naan were cooked to absolute perfection. The ambient light and premium atmosphere make it feel extremely modern."
  },
  {
    id: 2,
    name: "Sophia Sterling",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    date: "1 week ago",
    text: "Amazing South Indian food and excellent service! The Ghee Roast Masala Dosa had a rich, crispy texture and the Madras Filter Coffee is out of this world. I've ordered online twice, and the food arrived hot and beautifully packaged."
  },
  {
    id: 3,
    name: "Marcus Vance",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    date: "2 weeks ago",
    text: "Loved the cozy ambiance and the quick online ordering system. Table reservation was incredibly seamless to fill out and confirm. This is my absolute favorite place to hang out with family on weekends."
  },
  {
    id: 4,
    name: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    date: "3 weeks ago",
    text: "The Paneer Tikka Angare and Shahi Awadhi Biryani are absolute masterpieces. Every bite is a luxury experience. Exceptional staff hospitality and clean, elegant interiors! Highly recommend the Kesar Pista Rasmalai for dessert."
  },
  {
    id: 5,
    name: "Daniel Kim",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    date: "1 month ago",
    text: "Outstanding digital menu. Being able to browse, adjust quantities in my cart, and reserve my favorite window table in under a minute is incredible. The food selection is vast, authentic, and delicious. 10/10 dining."
  }
];
