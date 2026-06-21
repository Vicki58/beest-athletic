export interface CustomJerseyConfig {
  teamId: string;
  primaryColor: string;
  accentColor: string;
  pattern: "plain" | "stripes" | "hoops" | "halves" | "sash" | "tribal";
  collarStyle: "Round" | "V-neck" | "Polo Collar" | "Athletic Crew";
  playerName: string;
  playerNumber: string;
  selectedBadge: string;
  sponsorText?: string;
  textPosition?: "front" | "back" | "none";
}

export interface MerchandiseItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: "League Jerseys" | "Fan Wear" | "Training & Performance" | "Accessories";
  league?: string;
  mainImage: string;
  sizes: string[];
  rating: number;
  reviewsCount: number;
  isPopular?: boolean;
  customizationEnabled?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
  category: string;
  customization?: CustomJerseyConfig;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryMethod: "standard" | "g4s" | "boda";
  deliveryAddress: string;
  paymentMethod: "mpesa" | "card";
  paymentPhone?: string;
  items: CartItem[];
  total: number;
  createdAt: number;
  status: "placed" | "customizing" | "printing" | "stitching" | "quality-check" | "dispatched" | "delivered";
}

export interface Message {
  id: string;
  sender: "user" | "bot";
  content: string;
  timestamp: Date;
}
