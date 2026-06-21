import { MerchandiseItem } from "../types";

export const TEAM_LEAGUES = [
  "All Clubs",
  "FKF Premier League",
  "Kenya Rugby Union",
  "National Team",
  "Beest Originals"
];

export const CATEGORIES = [
  "All Products",
  "League Jerseys",
  "Fan Wear",
  "Training & Performance",
  "Accessories"
];

export const KENYAN_TEAMS = [
  {
    id: "gor-mahia",
    name: "Gor Mahia FC (K'Ogalo)",
    league: "FKF Premier League",
    primaryColor: "#15803d", // emerald green
    accentColor: "#ffffff",
    badgeName: "K'Ogalo Star Shield",
    nickname: "Sirkal",
    founded: "1968"
  },
  {
    id: "afc-leopards",
    name: "AFC Leopards (Ingwe)",
    league: "FKF Premier League",
    primaryColor: "#1d4ed8", // royal blue
    accentColor: "#ffffff",
    badgeName: "Ingwe Leopard Crest",
    nickname: "Ingwe",
    founded: "1964"
  },
  {
    id: "shujaa",
    name: "Kenya Shujaa 7s",
    league: "National Team",
    primaryColor: "#dc2626", // national crimson
    accentColor: "#16a34a", // national green
    badgeName: "Harambee Shield & Spears",
    nickname: "The Shujaas",
    founded: "1996"
  },
  {
    id: "kabras-sugar",
    name: "Kabras Sugar Rugby",
    league: "Kenya Rugby Union",
    primaryColor: "#eab308", // gold yellow
    accentColor: "#15803d", // green
    badgeName: "Sugar Cane Cane & Bull",
    nickname: "The Sugarmen",
    founded: "2013"
  },
  {
    id: "tusker",
    name: "Tusker FC",
    league: "FKF Premier League",
    primaryColor: "#000000",
    accentColor: "#eab308", // gold yellow
    badgeName: "Tusker Brewer Elephant",
    nickname: "The Brewers",
    founded: "1969"
  }
];

export const MERCHANDISE_DATA: MerchandiseItem[] = [
  {
    id: "gor-home",
    name: "Gor Mahia Official Home Jersey (2026/27 Edition)",
    description: "The official home shirt for Kenya's most successful club. Features Beest ThermoFlow mesh ventilation, 3D high-density club star badge, and sublimated tribal shadow patterns representing the spirit of K'Ogalo. 100% recycled high-performance polyester.",
    price: 3900,
    originalPrice: 4500,
    category: "League Jerseys",
    league: "FKF Premier League",
    mainImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop", // Soccer field background / athletic vibe
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 4.9,
    reviewsCount: 142,
    isPopular: true,
    customizationEnabled: true
  },
  {
    id: "afc-home",
    name: "AFC Leopards Official Home Jersey",
    description: "Honoring the legendary blue-and-white stripes of Ingwe. Built with double-knit Beest DryTech fabric to keep players comfortable under high intensity. Heat-sealed official leopard crest. Perfect for match days at Nyayo Stadium.",
    price: 3800,
    category: "League Jerseys",
    league: "FKF Premier League",
    mainImage: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop", // Running soccer players speed photo
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 4.8,
    reviewsCount: 98,
    isPopular: true,
    customizationEnabled: true
  },
  {
    id: "shujaa-sevens",
    name: "Kenya Shujaa 7s Official Sevens Jersey",
    description: "The pride of Kenyan rugby. High-tensile, tear-resistant rugby knit built to withstand top-tier tackles. Adorned with Kenya national colors and traditional Maasai shield designs sublimated into the armor fabric.",
    price: 4500,
    originalPrice: 5000,
    category: "League Jerseys",
    league: "National Team",
    mainImage: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=600&auto=format&fit=crop", // Rugby dynamic athlete
    sizes: ["M", "L", "XL", "XXL"],
    rating: 4.95,
    reviewsCount: 215,
    isPopular: true,
    customizationEnabled: true
  },
  {
    id: "kabras-home",
    name: "Kabras Sugar Rugby Official Jersey",
    description: "The official battle armor of the current Kenya Cup powerhouse. Ultra-reinforced stitch lines, textured grip zones on the chest for superior ball security, and the beautiful Yellow & Green color gradient.",
    price: 4200,
    category: "League Jerseys",
    league: "Kenya Rugby Union",
    mainImage: "https://images.unsplash.com/photo-1511108690759-009324a90311?q=80&w=600&auto=format&fit=crop", // Rugby athlete mud
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 4.75,
    reviewsCount: 76,
    customizationEnabled: true
  },
  {
    id: "tusker-home",
    name: "Tusker FC Official 'Brewers' Kit",
    description: "Celebrate Kenyan football history with the Brewers' iconic Black and Gold jersey. Features moisture-wicking technology and high-flexibility knit collars for maximum endurance on the pitch.",
    price: 3700,
    originalPrice: 4000,
    category: "League Jerseys",
    league: "FKF Premier League",
    mainImage: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop", // Soccer shoes field dust motion
    sizes: ["S", "M", "L", "XL"],
    rating: 4.6,
    reviewsCount: 54,
    customizationEnabled: true
  },
  {
    id: "beest-hoodie",
    name: "Beest Elite Heavyweight Premium Hoodie",
    description: "Engineered for early morning training sessions in cold altitude environments like Eldoret. 450GSM ultra-dense organic cotton fleece, custom athletic tailoring, kangaroo pocket with sleek security zips, and minimalist Beest metallic micro-branding.",
    price: 4400,
    category: "Fan Wear",
    league: "Beest Originals",
    mainImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop", // Gym training athlete hoodie
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    rating: 4.9,
    reviewsCount: 89,
    isPopular: true
  },
  {
    id: "beest-joggers",
    name: "Beest Pro-Strike Fitted Joggers",
    description: "Puma & Nike inspired high-taper training pants. Features quad-stretch technical fabric, deep secure phone compartments, and a sleek neon zipper highlight. Perfect for pre-warmups and stylish street representation.",
    price: 3200,
    category: "Training & Performance",
    league: "Beest Originals",
    mainImage: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop", // Athlete stretching outdoor
    sizes: ["S", "M", "L", "XL"],
    rating: 4.7,
    reviewsCount: 112
  },
  {
    id: "beest-bib-neon",
    name: "Beest ThermoFlow Speed-Training Bib",
    description: "Micro-mesh training bib in electric neon highlights. Essential for club trials and team practices. Ultra-breathable, quick-drying fibers so you can concentrate purely on the training drills.",
    price: 1800,
    category: "Training & Performance",
    league: "Beest Originals",
    mainImage: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop", // Soccer training drills
    sizes: ["S/M", "L/XL"],
    rating: 4.5,
    reviewsCount: 31
  },
  {
    id: "beest-ball",
    name: "Beest 'SpeedCraft' Aerodynamic Matchball",
    description: "FKF League spec standard match-grade soccer ball. Thermo-bonded seamless construction, micro-textured casing for clean flight trajectories, and gold tribal graphic markings celebrating Kenyan cultural unity.",
    price: 3200,
    originalPrice: 3800,
    category: "Accessories",
    league: "Beest Originals",
    mainImage: "https://images.unsplash.com/photo-1516211697506-8360bd7951db?q=80&w=600&auto=format&fit=crop", // Matchball details
    sizes: ["Size 5"],
    rating: 4.85,
    reviewsCount: 64,
    isPopular: true
  },
  {
    id: "beest-socks",
    name: "Beest Speed-Grip Double-Lock Socks",
    description: "Say goodbye to sliding inside your boots. Custom silicone non-slip arrays embedded inside and outside of the sole base, coupled with ribbed compression bands at the calves for locked-in explosive acceleration.",
    price: 950,
    category: "Accessories",
    league: "Beest Originals",
    mainImage: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=600&auto=format&fit=crop", // Runner shoes and high socks close up
    sizes: ["One Size Fit All"],
    rating: 4.9,
    reviewsCount: 203
  }
];
