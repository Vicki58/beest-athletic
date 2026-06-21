import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Beest Athletic Gemini AI initialized successfully.");
  } else {
    console.warn("GEMINI_API_KEY is not defined. AI helper features will operate in high-quality fallback mode.");
  }
} catch (error) {
  console.error("Failed to initialize Google Gen AI:", error);
}

// In-Memory Order Storage for Track-and-Trace demonstration
interface CustomJerseyConfig {
  teamId: string;
  primaryColor: string;
  accentColor: string;
  pattern: string;
  collarStyle: string;
  playerName: string;
  playerNumber: string;
  selectedBadge: string;
  sponsorText?: string;
  textPosition?: string;
}

interface OrderItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  size: string;
  customization?: CustomJerseyConfig;
}

interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryMethod: "standard" | "g4s" | "boda";
  deliveryAddress: string;
  paymentMethod: "mpesa" | "card";
  paymentPhone?: string;
  items: OrderItem[];
  total: number;
  createdAt: number;
  status: "placed" | "customizing" | "printing" | "stitching" | "quality-check" | "dispatched" | "delivered";
}

// Seed mock orders so the user already has something cool to track
const ordersDb: Record<string, Order> = {
  "BST-KE-2024": {
    id: "BST-KE-2024",
    customerName: "Otieno Omolo",
    email: "otieno@kogalo.ke",
    phone: "0711223344",
    deliveryMethod: "boda",
    deliveryAddress: "Yaya Centre sports lounge, Nairobi, Kenya",
    paymentMethod: "mpesa",
    paymentPhone: "0711223344",
    total: 3900,
    createdAt: Date.now() - 3600000 * 2, // 2 hours ago
    status: "printing",
    items: [
      {
        id: "gor-home",
        name: "Gor Mahia FC Official Home Jersey",
        category: "League Jerseys",
        price: 3900,
        quantity: 1,
        size: "L",
        customization: {
          teamId: "gor-mahia",
          primaryColor: "#15803d", // Green
          accentColor: "#ffffff", // White
          pattern: "hoops",
          collarStyle: "V-neck",
          playerName: "OMOLO",
          playerNumber: "10",
          selectedBadge: "K'Ogalo Star"
        }
      }
    ]
  },
  "BST-KE-5512": {
    id: "BST-KE-5512",
    customerName: "Wanjiku Kamau",
    email: "wanjiku@ingwe.ke",
    phone: "0722334455",
    deliveryMethod: "g4s",
    deliveryAddress: "Westlands Mall Ground Shop, Nairobi, Kenya",
    paymentMethod: "mpesa",
    paymentPhone: "0722334455",
    total: 8200,
    createdAt: Date.now() - 3600000 * 24, // 24 hours ago
    status: "dispatched",
    items: [
      {
        id: "afc-home",
        name: "AFC Leopards Official Home Jersey",
        category: "League Jerseys",
        price: 3800,
        quantity: 1,
        size: "M",
        customization: {
          teamId: "afc-leopards",
          primaryColor: "#1d4ed8", // Blue
          accentColor: "#ffffff", // White
          pattern: "stripes",
          collarStyle: "Round",
          playerName: "WANJIKU",
          playerNumber: "7",
          selectedBadge: "Ingwe Leopard Head"
        }
      },
      {
        id: "beest-hoodie",
        name: "Beest Elite Heavyweight Training Hoodie",
        category: "Training & Performance",
        price: 4400,
        quantity: 1,
        size: "M"
      }
    ]
  }
};

// Help helper to update order status dynamically based on elapsed time to feel real-time!
function getDynamicOrderStatus(order: Order): Order["status"] {
  const elapsedMs = Date.now() - order.createdAt;
  const elapsedMinutes = elapsedMs / 60000;

  // For orders created during this session, progress status based on minutes
  if (order.id !== "BST-KE-2024" && order.id !== "BST-KE-5512") {
    if (elapsedMinutes < 0.8) return "placed";
    if (elapsedMinutes < 1.8) return "customizing";
    if (elapsedMinutes < 3.2) return "printing";
    if (elapsedMinutes < 4.8) return "stitching";
    if (elapsedMinutes < 6.8) return "quality-check";
    if (elapsedMinutes < 9.0) return "dispatched";
    return "delivered";
  }

  return order.status;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Gemini AI Chat Assistant for Custom Jersey & Kenyan League Style recommendations
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, contextCustomization } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }

  // Generate context info for the model
  const activeCustomizationMsg = contextCustomization 
    ? `The user is currently configuring a jersey for team: "${contextCustomization.teamId || "Custom"}". 
       Primary color: ${contextCustomization.primaryColor}, Accent: ${contextCustomization.accentColor}, Collar: ${contextCustomization.collarStyle}. 
       Design Pattern: ${contextCustomization.pattern}. Name: "${contextCustomization.playerName}", Number: "${contextCustomization.playerNumber}".`
    : "The user is browsing the Beest Athletic store.";

  const systemInstruction = `You are "Beest AI Sports Stylist & League Consultant", the expert technical director at Beest Athletic, Kenya's leading developer of ultra-premium athletic shirts and custom sub-league sportswear.
- Your personality is highly athletic, confident, energetic, and professional (inspired by Nike, Adidas, and Puma styling lines). You use standard English but occasionally incorporate friendly Kenyan football/rugby slang appropriately (like "mambo vipi", "Ona hapa", "kabisa", "K'Ogalo" for Gor Mahia, "Ingwe" for AFC Leopards, "Shujaa" for rugby sevens, "boda boda" for delivery, etc.).
- Your goal is to guide players and passionate fans in designing jerseys, recommending fitting selections, styling tips, matching accessories, and matching socks/shorts.
- Suggest designs referencing Kenyan team legacies (e.g. Gor Mahia's rich green tribal accents, AFC Leopards' blue-and-white hoops, Kenya Harlequins/Shujaa national red-black-green heritage, Kabras Sugar rugby yellow-green high strength lines).
- Be helpful, brief, and highly aesthetic. Refrain from long preachy text. Focus heavily on athletic performance fabric (like Beest ThermoFlow mesh, anti-microbial stitching, lightweight heat-pressed badges).
- current user status: ${activeCustomizationMsg}`;

  // Fallback if Gemini isn't initialized
  if (!ai) {
    const lastUserMsg = messages[messages.length - 1]?.content || "Hello!";
    return res.json({
      reply: `[Beest AI Consultant - Offline/Demo Mode]
Mambo! That's a powerful configuration. For a sportswear brand like Beest Athletic, matching high-intensity performance patterns with team identity is crucial. 
I'd suggest going with a structured layout, a neat custom collar, and our high-density chest badge. Go ahead and add this awesome kit to your checkout! Let me know if you want other advice on sizes or Kenyan football fabrics.`
    });
  }

  try {
    // Format conversation history for Gemini API
    const contents = messages.map(msg => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Inject system instruction in config
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      }
    });

    const reply = response.text || "I am processing your team request. Beest Athletic is ready to deliver!";
    res.json({ reply });
  } catch (err: any) {
    console.error("Gemini service error:", err);
    res.status(500).json({ error: "Gemini server error: " + err.message });
  }
});

// Submit customization order
app.post("/api/order/submit", (req, res) => {
  const { customerName, email, phone, deliveryMethod, deliveryAddress, paymentMethod, paymentPhone, items, total } = req.body;
  
  if (!customerName || !email || !items || !items.length) {
    return res.status(400).json({ error: "Incomplete order specifications." });
  }

  // Generate a premium Kenyan-inspired tracking reference
  const trackingNumber = `BST-KE-${Math.floor(1000 + Math.random() * 9000)}`;
  
  const newOrder: Order = {
    id: trackingNumber,
    customerName,
    email,
    phone,
    deliveryMethod,
    deliveryAddress,
    paymentMethod,
    paymentPhone,
    items,
    total,
    createdAt: Date.now(),
    status: "placed"
  };

  ordersDb[trackingNumber] = newOrder;

  res.json({
    success: true,
    orderId: trackingNumber,
    message: "Thank you! Your Beest Athletic order is lodged in the system.",
    order: newOrder
  });
});

// Track an order back-end query
app.get("/api/order/track/:id", (req, res) => {
  const orderId = req.params.id?.toUpperCase();
  const order = ordersDb[orderId];

  if (!order) {
    return res.status(404).json({ error: "Order tracking identifier not found in the Kenyan league system." });
  }

  // Update dynamic progress status based on elapsed time
  const dynamicStatus = getDynamicOrderStatus(order);
  const updatedOrder = { ...order, status: dynamicStatus };

  res.json({ order: updatedOrder });
});

// Create Vite server middleware or serve production assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Beest Athletic Express Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
