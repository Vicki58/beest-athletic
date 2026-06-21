import React, { useState } from "react";
import { MessageSquare, ShoppingBag, Paintbrush, Truck, Menu, X, Flame } from "lucide-react";
import { CartItem } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  setCartOpen: (open: boolean) => void;
}

export default function Navbar({ activeTab, setActiveTab, cart, setCartOpen }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: "store", label: "Store", icon: Flame },
    { id: "customizer", label: "Jersey customizer", icon: Paintbrush },
    { id: "tracker", label: "Track order", icon: Truck },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-black/90 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => { setActiveTab("store"); setMobileMenuOpen(false); }}
            id="nav-logo"
          >
            <div className="h-9 w-9 bg-yellow-400 text-black flex items-center justify-center font-display font-black tracking-wider rounded transform group-hover:scale-105 transition-all duration-200">
              B
            </div>
            <div className="flex flex-col select-none">
              <span className="font-display text-lg sm:text-xl font-black tracking-tighter leading-none text-white uppercase italic">
                BEEST<span className="text-yellow-400">.</span>ATHLETIC
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-gray-500 font-bold leading-none mt-1">
                Elite Performance
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-250 ${
                    isActive 
                      ? "text-yellow-400 border-b-2 border-yellow-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3">
            {/* Ask AI Sports Stylist Floating Trigger */}
            <button
              id="ai-consultant-nav-trigger"
              onClick={() => {
                const chatWidget = document.getElementById("beest-chat-widget-btn");
                if (chatWidget) chatWidget.click();
              }}
              className="relative flex items-center space-x-1.5 px-3 py-1.5 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 text-[10px] font-bold tracking-wider uppercase cursor-pointer hover:bg-yellow-400/20 transition-all duration-300"
            >
              <MessageSquare className="h-3 w-3 animate-pulse text-yellow-400" />
              <span className="hidden sm:inline">Ask AI Director</span>
            </button>

            {/* Shopping Bag */}
            <button
              id="cart-nav-btn"
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-white hover:text-yellow-400 bg-white/5 rounded border border-white/10 hover:border-white/20 transition cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-black text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white bg-white/5 rounded border border-white/15 transition cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-b border-white/10 animate-fadeIn" id="mobile-drawer">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-mobile-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full text-left px-4 py-3 text-xs uppercase tracking-widest font-bold ${
                    isActive 
                      ? "text-yellow-400 bg-white/5 border-l-2 border-yellow-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
