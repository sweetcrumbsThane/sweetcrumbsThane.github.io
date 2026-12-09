export type Cake = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  image: string;
  featured: boolean;
  flavours: string[];
  occasions: string[];
  note: string;
};

export const cakes: Cake[] = [
  {
    slug: "royal-chocolate",
    name: "The Royal Chocolate",
    category: "Chocolate Cakes",
    categorySlug: "chocolate",
    description: "A rich chocolate-inspired creation, presented with understated elegance.",
    image: "https://images.stockcake.com/public/8/d/4/8d435526-bee6-49df-9b90-9e71862b7935_large/gothic-chocolate-decadence-stockcake.jpg",
    featured: true,
    flavours: ["Chocolate", "Chocolate truffle"],
    occasions: ["Birthdays", "Anniversaries", "Celebrations"],
    note: "Design, size and flavour can be discussed when enquiring."
  },
  {
    slug: "ivory-bloom",
    name: "The Ivory Bloom",
    category: "Wedding Cakes",
    categorySlug: "wedding",
    description: "A graceful celebration cake with a soft, floral-inspired look.",
    image: "https://images.stockcake.com/public/f/d/2/fd27f5b6-dad8-4b9f-b1fe-d774cbae8572_large/elegant-wedding-cake-stockcake.jpg",
    featured: true,
    flavours: ["Discuss available flavours"],
    occasions: ["Weddings", "Engagements"],
    note: "Custom floral details and tiers are subject to discussion."
  },
  {
    slug: "celebration-confetti",
    name: "Celebration Confetti",
    category: "Birthday Cakes",
    categorySlug: "birthday",
    description: "A joyful centrepiece for a birthday worth remembering.",
    image: "https://images.stockcake.com/public/5/9/e/59e3e39e-eb11-4bf9-aca1-f62b4d75f507_large/elegant-birthday-cake-stockcake.jpg",
    featured: true,
    flavours: ["Discuss available flavours"],
    occasions: ["Birthdays", "Milestones"],
    note: "Personalised colours and decorations can be requested."
  },
  {
    slug: "golden-hour",
    name: "The Golden Hour",
    category: "Designer Cakes",
    categorySlug: "designer",
    description: "A statement design for a celebration with a little extra sparkle.",
    image: "https://images.stockcake.com/public/7/9/0/790713ed-4b0b-46d3-ab4c-841f40b60a9d_large/elegant-golden-cake-stockcake.jpg",
    featured: true,
    flavours: ["Discuss available flavours"],
    occasions: ["Special celebrations"],
    note: "Final design depends on the occasion and requested details."
  },
  {
    slug: "blush-anniversary",
    name: "Blush Anniversary",
    category: "Anniversary Cakes",
    categorySlug: "anniversary",
    description: "A romantic design for a meaningful milestone together.",
    image: "https://images.stockcake.com/public/1/3/a/13aed9a8-42be-424d-9e94-df4b5768231b_large/elegant-floral-cake-stockcake.jpg",
    featured: false,
    flavours: ["Discuss available flavours"],
    occasions: ["Anniversaries"],
    note: "Colours and message can be personalised."
  },
  {
    slug: "bespoke-dream",
    name: "A Bespoke Dream",
    category: "Custom Cakes",
    categorySlug: "custom",
    description: "A cake shaped around your idea, inspiration and celebration.",
    image: "https://images.stockcake.com/public/1/1/1/11172f2f-ed5c-4e13-8761-0323d7865db5_medium/golden-celebration-cake-stockcake.jpg",
    featured: false,
    flavours: ["Discuss available flavours"],
    occasions: ["Any occasion"],
    note: "Share a reference image or describe your idea."
  },
  {
    slug: "little-indulgences",
    name: "Little Indulgences",
    category: "Cupcakes & Desserts",
    categorySlug: "desserts",
    description: "Small handcrafted treats for gifting, gatherings and sweet moments.",
    image: "https://images.stockcake.com/public/1/5/b/15b66fbb-ad62-42e3-ab49-527f14d88269_large/elegant-dessert-collection-stockcake.jpg",
    featured: false,
    flavours: ["Discuss available flavours"],
    occasions: ["Gifting", "Gatherings"],
    note: "Availability and minimum quantities can be confirmed by enquiry."
  }
];