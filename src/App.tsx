import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductFiltering from "./components/ProductFiltering";
import JerseyCustomizer from "./components/JerseyCustomizer";
import CartAndCheckout from "./components/CartAndCheckout";
import OrderTracker from "./components/OrderTracker";
import AIChatbot from "./components/AIChatbot";
import SocialShareModal from "./components/SocialShareModal";
import { CartItem, Order, CustomJerseyConfig, MerchandiseItem } from "./types";
import { MessageSquare, ShieldCheck, Mail, Phone, MapPin, Award } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("store");
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("beest-cart-items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [cartOpen, setCartOpen] = useState(false);
  const [customizerInitialItem, setCustomizerInitialItem] = useState<MerchandiseItem | null>(null);
  
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem("beest-orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeTrackerId, setActiveTrackerId] = useState<string>("");

  // Social sharing modal controls
  const [isSharing, setIsSharing] = useState(false);
  const [shareOrder, setShareOrder] = useState<Order | null>(null);
  const [shareCustomJersey, setShareCustomJersey] = useState<CustomJerseyConfig | null>(null);

  // Sync state to local storage for refreshing convenience
  useEffect(() => {
    localStorage.setItem("beest-cart-items", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("beest-orders", JSON.stringify(orders));
  }, [orders]);

  // Cart operations
  const handleAddToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, item];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Triggering customization
  const handleCustomizeLink = (item: MerchandiseItem) => {
    setCustomizerInitialItem(item);
    setActiveTab("customizer");
  };

  // Checkout Success Callback
  const handleOrderCreated = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackerId(newOrder.id);
    
    // Set share context & trigger share modal
    setShareOrder(newOrder);
    setShareCustomJersey(null);
    setIsSharing(true);
  };

  return (
    <div className="bg-[#050505] text-white font-sans min-h-screen flex flex-col justify-between" id="beest-main-scope">
      
      {/* Top Promo Banner */}
      <div className="bg-yellow-400 text-black text-[10px] font-bold tracking-widest uppercase py-1 text-center shrink-0">
        Free Shipping on All Club Merchandise Over 15,000 KES &bull; Local Manufacturing, Elite Performance
      </div>

      {/* Dynamic Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        setCartOpen={setCartOpen}
      />

      {/* Main Switchboard */}
      <main className="flex-1">
        {activeTab === "store" && (
          <div className="animate-fadeIn" id="storefront-content">
            {/* Elegant athletic hero */}
            <Hero
              onBrowse={() => {
                const element = document.getElementById("product-workspace");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              onCustomize={() => {
                setCustomizerInitialItem(null);
                setActiveTab("customizer");
              }}
            />
            {/* Mobile-responsive grid list catalog and filtering */}
            <ProductFiltering
              onAddToCart={handleAddToCart}
              onCustomizeItem={handleCustomizeLink}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {/* Customized Jersey Builder workshop view */}
        {activeTab === "customizer" && (
          <div className="animate-fadeIn" id="customizer-content">
            <JerseyCustomizer
              initialItem={customizerInitialItem}
              onAddToCart={handleAddToCart}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {/* Live Order Milestones Progress view */}
        {activeTab === "tracker" && (
          <div className="animate-fadeIn" id="tracker-content">
            <OrderTracker
              initialSearchOrder={activeTrackerId}
              orders={orders}
            />
          </div>
        )}
      </main>

      {/* Floating shopping basket slide-drawer */}
      <CartAndCheckout
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onOrderCreated={handleOrderCreated}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        setActiveTab={setActiveTab}
      />

      {/* Floating brand assistant using secure Gemini proxy */}
      <AIChatbot />

      {/* Social post sharing simulator */}
      <SocialShareModal
        isOpen={isSharing}
        onClose={() => setIsSharing(false)}
        order={shareOrder}
        customJersey={shareCustomJersey}
      />

      {/* Beest Footer Dashboard */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-8" id="beest-footer-deck">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="h-7 w-7 bg-yellow-400 text-black flex items-center justify-center font-display font-extrabold rounded">B</div>
                <h4 className="font-display text-md font-black tracking-tight text-white uppercase italic">
                  BEEST <span className="text-yellow-400">ATHLETIC</span>
                </h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Engineered in Nairobi, Kenya. We manufacture precision high-density league jerseys, training compression kits, and accessories for premium East African clubs.
              </p>
              <div className="flex items-center space-x-1.5 text-gray-505 text-[10px] font-mono font-bold uppercase">
                <ShieldCheck className="h-4.5 w-4.5 text-green-500" />
                <span>Production Online &bull; Nairobi HQ</span>
              </div>
            </div>

            {/* Column 2: Leagues Supported */}
            <div className="space-y-3">
              <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">Supported Foundations</h5>
              <ul className="text-xs text-gray-400 space-y-2 font-medium">
                <li><span className="hover:text-yellow-400 transition-colors cursor-pointer">Gor Mahia FC (K'Ogalo)</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">AFC Leopards SC (Ingwe)</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">Kenya Shujaa Sevens National</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">Kabras Sugar Rugby Hub</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">University & Collegiate Leagues</span></li>
              </ul>
            </div>

            {/* Column 3: Customizer features */}
            <div className="space-y-3">
              <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">Stitch customizer Technologies</h5>
              <ul className="text-xs text-gray-400 space-y-2 font-medium">
                <li><span className="hover:text-yellow-400 transition-colors cursor-pointer">ThermoFlow Mesh Vents</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">High-Density Badge Pressing</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">Custom Sponsor Branding</span></li>
                <li><span className="hover:text-yellow-450 transition-colors cursor-pointer">Dual-Lock Non-Slip Silicone</span></li>
              </ul>
            </div>

            {/* Column 4: Contact links */}
            <div className="space-y-3">
              <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">Nairobi Central Hub</h5>
              <div className="space-y-2 text-xs text-gray-400 font-sans">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-600 shrink-0" />
                  <span>Beest Arena, Ngong Road, Nairobi, KE</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-600 shrink-0" />
                  <span>+254 (0) 799 444 222</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-600 shrink-0" />
                  <span>kits@beestathletic.ke</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 mt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p className="text-[10px] font-mono text-gray-500">
              © {new Date().getFullYear()} Beest Athletic Sports Equipment Kenya. All Rights Reserved. All brand logos are property of their respective clubs.
            </p>
            <div className="flex space-x-4 text-[10px] font-mono text-gray-500 uppercase tracking-wider">
              <span className="hover:text-yellow-400 transition-colors cursor-pointer">TERMS OF SALE</span>
              <span>•</span>
              <span className="hover:text-yellow-400 transition-colors cursor-pointer">PRIVACY POLICY</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

