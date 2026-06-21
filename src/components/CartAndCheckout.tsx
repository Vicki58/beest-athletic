import React, { useState } from "react";
import { ShoppingCart, Trash2, X, FileText, MapPin, Truck, HelpCircle, ShieldCheck, Ticket, AlertCircle } from "lucide-react";
import { CartItem, Order } from "../types";

interface CartAndCheckoutProps {
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOrderCreated: (order: Order) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
}

export default function CartAndCheckout({
  cart,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  cartOpen,
  setCartOpen,
  setActiveTab
}: CartAndCheckoutProps) {
  // Checkout Accordion step state
  const [step, setStep] = useState<"cart" | "shipping" | "payment">("cart");

  // Form states
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "g4s" | "boda">("standard");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "card">("mpesa");
  const [paymentPhone, setPaymentPhone] = useState("");
  
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // overall percentage
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const [loading, setLoading] = useState(false);

  if (!cartOpen) return null;

  // Calculators
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Delivery costs
  const deliveryCosts = {
    standard: 250,
    g4s: 500,
    boda: 350
  };
  const shippingFee = subtotal > 15000 ? 0 : deliveryCosts[deliveryMethod];

  const discountAmount = Math.floor(subtotal * (appliedDiscount / 100));
  const totalAmount = subtotal - discountAmount + (subtotal > 0 ? shippingFee : 0);

  // Apply Coupon code
  const handleApplyCoupon = () => {
    setCouponError("");
    setCouponSuccess("");
    const code = coupon.trim().toUpperCase();
    if (code === "BEESTSTADIUM" || code === "KOGALO" || code === "INGWE") {
      setAppliedDiscount(15);
      setCouponSuccess("Pride of Kenya coupon applied! 15% discount registered.");
    } else if (code === "WELCOMEBEEST") {
      setAppliedDiscount(10);
      setCouponSuccess("Welcome bonus applied! 10% discount registered.");
    } else {
      setCouponError("Unknown coupon code. Try WELCOMEBEEST or BEESTSTADIUM.");
    }
  };

  // Submit checkout logic
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !email || !phone || !deliveryAddress) {
      alert("Mambo! Please complete all delivery card fields before finishing.");
      return;
    }

    if (paymentMethod === "mpesa" && !paymentPhone) {
      alert("Please designate state of Safaricom M-Pesa line for push prompt.");
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        customerName,
        email,
        phone,
        deliveryMethod,
        deliveryAddress,
        paymentMethod,
        paymentPhone: paymentMethod === "mpesa" ? paymentPhone : undefined,
        items: cart,
        total: totalAmount
      };

      const res = await fetch("/api/order/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (data.success && data.order) {
        onOrderCreated(data.order);
        onClearCart();
        setCartOpen(false);
        setActiveTab("tracker");
      }
    } catch (err) {
      console.error(err);
      // Fallback checkout offline
      const mockOrderPayload: Order = {
        id: `BST-KE-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName,
        email,
        phone,
        deliveryMethod,
        deliveryAddress,
        paymentMethod,
        paymentPhone: paymentMethod === "mpesa" ? paymentPhone : undefined,
        items: cart,
        total: totalAmount,
        createdAt: Date.now(),
        status: "placed"
      };
      onOrderCreated(mockOrderPayload);
      onClearCart();
      setCartOpen(false);
      setActiveTab("tracker");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="cart-drawer-overlay">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-xs cursor-pointer"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-lg bg-[#0a0a0a] border-l border-white/10 h-full shadow-2xl flex flex-col justify-between animate-fadeIn" id="cart-drawer-container">
        
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-yellow-400" />
            <h3 className="text-sm uppercase font-sans font-black tracking-wider text-white">Your Basket</h3>
            <span className="text-[10px] font-mono font-bold bg-white/10 text-white px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          </div>

          <button
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded bg-black border border-white/10 text-gray-400 hover:text-white transition cursor-pointer"
            id="close-cart-btn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic Workflow Area */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center" id="empty-cart-message">
            <ShoppingCart className="h-16 w-16 text-neutral-800 mb-4 animate-bounce" />
            <p className="text-gray-300 text-sm font-semibold">Your Beest shopping cart is empty.</p>
            <p className="text-gray-500 text-xs max-w-xs mt-1">
              Select premium athletic jerseys and build customizable names/numbers to start.
            </p>
            <button
              onClick={() => { setCartOpen(false); setActiveTab("store"); }}
              className="mt-6 px-4 py-2 bg-yellow-400 text-black font-bold text-xs uppercase tracking-wider rounded shadow-md hover:bg-yellow-500 transition cursor-pointer"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
            
            {/* Step indicators */}
            <div className="grid grid-cols-3 gap-1 grid-flow-row" id="checkout-step-stepper">
              <button
                onClick={() => setStep("cart")}
                className={`py-1.5 text-[10px] font-mono uppercase font-black text-center border-b-2 transition cursor-pointer ${
                  step === "cart" ? "border-yellow-400 text-yellow-400" : "border-white/10 text-gray-500"
                }`}
              >
                01. review Cart
              </button>
              <button
                onClick={() => setStep("shipping")}
                className={`py-1.5 text-[10px] font-mono uppercase font-black text-center border-b-2 transition cursor-pointer ${
                  step === "shipping" ? "border-yellow-400 text-yellow-400" : "border-white/10 text-gray-500"
                }`}
              >
                02. Shipping
              </button>
              <button
                onClick={() => setStep("payment")}
                className={`py-1.5 text-[10px] font-mono uppercase font-black text-center border-b-2 transition cursor-pointer ${
                  step === "payment" ? "border-yellow-400 text-yellow-400" : "border-white/10 text-gray-500"
                }`}
              >
                03. Payment
              </button>
            </div>

            {/* STEP 1: REVIEW CART LIST */}
            {step === "cart" && (
              <div className="space-y-4" id="review-cart-step">
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-start justify-between space-x-3 hover:border-white/10 transition"
                    >
                      {/* Product Thumbnail */}
                      <div className="h-14 w-14 bg-black rounded-lg overflow-hidden shrink-0 border border-white/10">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </div>

                      {/* Specs */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-mono font-bold text-gray-500 block leading-tight">{item.category}</span>
                        <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                        
                        {/* If customized, print custom name and details */}
                        {item.customization ? (
                          <div className="mt-1 flex flex-wrap gap-1">
                            <span className="bg-black text-emerald-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-white/10">
                              No. {item.customization.playerNumber}
                            </span>
                            <span className="bg-black text-yellow-500 text-[8px] font-mono px-1.5 py-0.5 rounded border border-white/10">
                              Name: {item.customization.playerName}
                            </span>
                            <span className="bg-black text-gray-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-white/10">
                              Collar: {item.customization.collarStyle}
                            </span>
                          </div>
                        ) : (
                          <p className="text-[10px] font-mono text-gray-400 mt-0.5">Size: {item.size}</p>
                        )}
                        
                        <p className="text-[11px] font-mono font-bold text-yellow-400 mt-1">
                          {item.quantity} × KES {item.price.toLocaleString()}
                        </p>
                      </div>

                      {/* Remove action */}
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-gray-500 hover:text-red-400 rounded transition cursor-pointer"
                        title="Remove product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Promo Code section */}
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10">
                  <label className="text-[10px] uppercase font-mono font-bold text-gray-450 block mb-1.5 flex items-center gap-1">
                    <Ticket className="h-3.5 w-3.5 text-yellow-400" />
                    <span>Promo Coupon code</span>
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="e.g. WELCOMEBEEST"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="flex-1 bg-black border border-white/10 px-3 py-1.5 text-xs text-white uppercase tracking-widest rounded focus:outline-none focus:border-yellow-400"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="bg-neutral-900 hover:bg-neutral-800 text-white text-xs px-3.5 py-1.5 rounded font-black uppercase transition cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[10px] text-red-400 font-mono mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {couponError}</p>}
                  {couponSuccess && <p className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> {couponSuccess}</p>}
                </div>

                {/* Next button */}
                <button
                  onClick={() => setStep("shipping")}
                  className="w-full mt-2 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold uppercase tracking-wider text-xs rounded transition cursor-pointer"
                >
                  Proceed to Shipping Address
                </button>
              </div>
            )}

            {/* STEP 2: SHIPPING / COURIER DETAILS */}
            {step === "shipping" && (
              <div className="space-y-4" id="shipping-address-step">
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-1.5">Recipient Details</h4>
                  
                  {/* Name field */}
                  <div>
                    <label className="text-[10px] font-mono text-gray-500 block mb-1 font-bold uppercase">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Kipchoge Keino"
                      className="w-full bg-black border border-white/10 rounded px-2.5 py-2 text-xs text-white placeholder-gray-700 focus:outline-none focus:border-yellow-400"
                    />
                  </div>

                  {/* Contact phone */}
                  <div>
                    <label className="text-[10px] font-mono text-gray-500 block mb-1 font-bold uppercase">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0712 345 678"
                      className="w-full bg-black border border-white/10 rounded px-2.5 py-2 text-xs text-white placeholder-gray-700 focus:outline-none focus:border-yellow-400"
                    />
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="text-[10px] font-mono text-gray-500 block mb-1 font-bold uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. kip@beest.co.ke"
                      className="w-full bg-black border border-white/10 rounded px-2.5 py-2 text-xs text-white placeholder-gray-700 focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                </div>

                {/* Delivery Logistics */}
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-1.5">Delivery Service Method</h4>
                  
                  <div className="grid grid-cols-1 gap-2">
                    {/* Standard */}
                    <label className={`p-2.5 border rounded-lg flex items-center justify-between cursor-pointer transition ${
                      deliveryMethod === "standard" ? "bg-white/[0.05] border-yellow-400 text-white" : "border-white/10 text-gray-400 hover:border-white/20"
                    }`}>
                      <div className="flex items-center space-x-2">
                        <input type="radio" value="standard" checked={deliveryMethod === "standard"} onChange={() => setDeliveryMethod("standard")} className="accent-yellow-400 text-xs" />
                        <div className="text-left">
                          <p className="text-xs font-bold leading-none">Standard Delivery</p>
                          <p className="text-[9px] mt-0.5 text-gray-500">2-4 business days countrywide</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold">KES 250</span>
                    </label>

                    {/* G4S Courier */}
                    <label className={`p-2.5 border rounded-lg flex items-center justify-between cursor-pointer transition ${
                      deliveryMethod === "g4s" ? "bg-white/[0.05] border-yellow-400 text-white" : "border-white/10 text-gray-400 hover:border-white/20"
                    }`}>
                      <div className="flex items-center space-x-2">
                        <input type="radio" value="g4s" checked={deliveryMethod === "g4s"} onChange={() => setDeliveryMethod("g4s")} className="accent-yellow-400 text-xs" />
                        <div className="text-left">
                          <p className="text-xs font-bold leading-none">G4S Courier Parcel</p>
                          <p className="text-[9px] mt-0.5 text-gray-500">1-2 days outside Nairobi agent hubs</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold">KES 500</span>
                    </label>

                    {/* Rider Boda Express */}
                    <label className={`p-2.5 border rounded-lg flex items-center justify-between cursor-pointer transition ${
                      deliveryMethod === "boda" ? "bg-white/[0.05] border-yellow-400 text-white" : "border-white/10 text-gray-400 hover:border-white/20"
                    }`}>
                      <div className="flex items-center space-x-2">
                        <input type="radio" value="boda" checked={deliveryMethod === "boda"} onChange={() => setDeliveryMethod("boda")} className="accent-yellow-400 text-xs" />
                        <div className="text-left">
                          <p className="text-xs font-bold leading-none">Boda-Boda Same Day</p>
                          <p className="text-[9px] mt-0.5 text-gray-500">Nairobi, Kiambu suburbs (within 4 hours)</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold">KES 350</span>
                    </label>
                  </div>

                  {/* Delivery Location Address */}
                  <div>
                    <label className="text-[10px] font-mono text-gray-500 block mb-1 font-bold uppercase">Shipping / Agent Pickup Location Address</label>
                    <textarea
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Specify gate name, office floor, or G4S agent branch town. E.g. Westlands Office Park, G4S House town terminal, Mombasa."
                      rows={2}
                      className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white placeholder-gray-700 focus:outline-none focus:border-yellow-400 resize-none font-sans"
                    />
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setStep("cart")}
                    className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-gray-300 font-bold uppercase tracking-wider text-xs rounded transition cursor-pointer"
                  >
                    Back to Review
                  </button>
                  <button
                    onClick={() => setStep("payment")}
                    className="flex-1 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold uppercase tracking-wider text-xs rounded transition cursor-pointer"
                  >
                    Set Payment Mode
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: HIGH-SECURITY PAYMENT LOGISTICS */}
            {step === "payment" && (
              <div className="space-y-4" id="select-payment-step">
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-1.5">Select Payment System</h4>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {/* Safaricom M-Pesa */}
                    <button
                      onClick={() => setPaymentMethod("mpesa")}
                      className={`p-3.5 border rounded-lg flex flex-col items-center justify-center transition cursor-pointer ${
                        paymentMethod === "mpesa" ? "bg-white/[0.05] border-yellow-400 text-white" : "border-white/10 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      <span className="text-emerald-500 font-extrabold font-display leading-none text-md">M-PESA</span>
                      <span className="text-[9px] mt-1 uppercase tracking-widest text-gray-500">Instant STK Push</span>
                    </button>

                    {/* Visa / Master Credit Card */}
                    <button
                      onClick={() => setPaymentMethod("card")}
                      className={`p-3.5 border rounded-lg flex flex-col items-center justify-center transition cursor-pointer ${
                        paymentMethod === "card" ? "bg-white/[0.05] border-yellow-400 text-white" : "border-white/10 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      <span className="text-blue-400 font-bold leading-none text-xs">Visa/Mastercard</span>
                      <span className="text-[9px] mt-1.5 uppercase tracking-widest text-gray-500">Secure Checkout</span>
                    </button>
                  </div>

                  {paymentMethod === "mpesa" ? (
                    <div className="space-y-1.5 animate-fadeIn" id="mpesa-credentials">
                      <label className="text-[10px] font-mono text-gray-500 block font-bold uppercase">Safaricom Sim phone line for Direct payment request</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-gray-400">+254</span>
                        <input
                          type="tel"
                          value={paymentPhone}
                          onChange={(e) => setPaymentPhone(e.target.value)}
                          placeholder="e.g. 712 345 678"
                          className="w-full bg-black border border-white/10 rounded pl-14 pr-2.5 py-2.5 text-xs text-white placeholder-gray-750 focus:outline-none focus:border-yellow-400 font-mono"
                        />
                      </div>
                      <p className="text-[9px] text-gray-500 font-sans mt-1">
                        * You will receive an instant PIN pop-up on your Safaricom mobile phone screen requesting authorize of payment.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 animate-fadeIn p-2 border border-white/10 rounded bg-black" id="card-credentials">
                      <div>
                        <label className="text-[10px] font-mono text-gray-500 block mb-1">CARD NUMBER</label>
                        <input type="text" placeholder="•••• •••• •••• ••••" className="w-full bg-neutral-900 border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-gray-350 outline-none focus:border-yellow-400" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] font-mono text-gray-500 block mb-1">EXPIRY</label>
                          <input type="text" placeholder="MM/YY" className="w-full bg-neutral-900 border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-gray-350 outline-none focus:border-yellow-400" />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-500 block mb-1">CVV</label>
                          <input type="password" placeholder="•••" className="w-full bg-neutral-900 border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-gray-350 outline-none focus:border-yellow-400" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Privacy & made locally declarations */}
                <div className="bg-white/[0.02] p-3.5 rounded-xl border border-white/10 text-[10px] text-gray-400 leading-relaxed flex items-start space-x-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 inline shrink-0 mt-0.5" />
                  <p>
                    Beest SECURE: Payments processed through authenticated local endpoints. 
                    All high-density jersey stitch designs and custom orders are certified for authenticity on completion.
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setStep("shipping")}
                    className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-gray-300 font-bold uppercase tracking-wider text-xs rounded transition cursor-pointer"
                  >
                    Back to shipping
                  </button>
                  <button
                    onClick={handleCheckoutSubmit}
                    disabled={loading}
                    className="flex-1 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold uppercase tracking-wider text-xs rounded transition disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? "Lodging order..." : `pay KES ${totalAmount.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Bottom Cart Total summary overlay */}
        {cart.length > 0 && (
          <div className="bg-black px-6 py-5 border-t border-white/10">
            <div className="space-y-1.5 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-mono text-gray-200">KES {subtotal.toLocaleString()}</span>
              </div>
              
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount ({appliedDiscount}%)</span>
                  <span className="font-mono">- KES {discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping ({deliveryMethod.toUpperCase()})</span>
                {shippingFee === 0 ? (
                  <span className="text-emerald-500 uppercase tracking-widest font-mono font-bold text-[10px]">Free shipping (&gt; 15K KES)</span>
                ) : (
                  <span className="font-mono text-gray-250">KES {shippingFee.toLocaleString()}</span>
                )}
              </div>
              
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="font-mono text-yellow-400">KES {totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
