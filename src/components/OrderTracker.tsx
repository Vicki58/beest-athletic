import React, { useState, useEffect } from "react";
import { Search, MapPin, Truck, Phone, CheckCircle2, ChevronRight, RotateCw, AlertTriangle, ShieldAlert } from "lucide-react";
import { Order } from "../types";

interface OrderTrackerProps {
  initialSearchOrder?: string;
  orders: Order[]; // list of orders created during this session
}

export default function OrderTracker({ initialSearchOrder, orders }: OrderTrackerProps) {
  const [trackingId, setTrackingId] = useState(initialSearchOrder || "");
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [errorText, setErrorText] = useState("");
  const [loading, setLoading] = useState(false);

  // Quick look-up prefilled list
  const sampleTrackingIds = ["BST-KE-2024", "BST-KE-5512"];

  // Run search
  const checkTrackingStatus = async (targetId?: string) => {
    const searchId = (targetId || trackingId).trim().toUpperCase();
    if (!searchId) return;

    setLoading(true);
    setErrorText("");
    setFoundOrder(null);

    try {
      const res = await fetch(`/api/order/track/${searchId}`);
      const data = await res.json();
      
      if (res.ok && data.order) {
        setFoundOrder(data.order);
      } else {
        setErrorText(data.error || "We couldn't locate this order ID in the Kenyan league system.");
      }
    } catch (err) {
      console.error(err);
      // Fallback find in local states if server can't be reached
      const matchedLocal = orders.find(o => o.id === searchId);
      if (matchedLocal) {
        setFoundOrder(matchedLocal);
      } else {
        setErrorText("Network interruption. Please verify your typing or try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Sync if an initial search comes from outside
  useEffect(() => {
    if (initialSearchOrder) {
      setTrackingId(initialSearchOrder);
      checkTrackingStatus(initialSearchOrder);
    }
  }, [initialSearchOrder]);

  // Status milestones details
  const milestones = [
    { key: "placed", title: "Order Lodged", desc: "Your customization requirements are saved." },
    { key: "customizing", title: "Customizer Setup", desc: "Laying out squad templates & selected badge files." },
    { key: "printing", title: "Sublimated Color Press", desc: "Precision stamping of name, squad numbers & graphics." },
    { key: "stitching", title: "Embellishment Stitching", desc: "Tailoring the ventilation patterns and neck hems." },
    { key: "quality-check", title: "Aesthetic QA Inspector", desc: "Ensuring 100% legibility and structural durability." },
    { key: "dispatched", title: "Dispatched Courier", desc: "Out transit via Rider Boda-Boda or G4S Hub." },
    { key: "delivered", title: "Delivered & Proudly Worn", desc: "Armor successfully handed over to the stadium champion!" }
  ];

  const getMilestoneIndex = (status: Order["status"]) => {
    return milestones.findIndex(m => m.key === status);
  };

  // Courier representative details for high fidelity
  const getCourierRiderDetails = (order: Order) => {
    if (order.deliveryMethod === "boda") {
      return {
        name: "Juma Kipchirchir",
        phone: "+254 722 999 888",
        vehicle: "Honda Boxer Captain - KMEB 742R",
        desc: "Dispatched with instant high-priority rider express."
      };
    } else if (order.deliveryMethod === "g4s") {
      return {
        name: "G4S Regional Post Hub",
        phone: "+254 711 024 000",
        vehicle: "G4S Secure Cargo Van",
        desc: "En route to selected town storage terminal collection point."
      };
    } else {
      return {
        name: "Standard Rider Nairobi",
        phone: "+254 733 444 555",
        vehicle: "Delivery Bike",
        desc: "Regular ground post processing."
      };
    }
  };

  return (
    <div className="bg-stone-950 py-12 px-4 sm:px-6 lg:px-8 mt-16 min-h-[70vh]" id="order-tracker-portal">
      <div className="max-w-4xl mx-auto">
        
        {/* Tracker Title */}
        <div className="border-b border-stone-900 pb-6 mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-display font-black text-white italic uppercase tracking-tight">
            BEEST <span className="text-yellow-400">Order Track & Trace</span>
          </h2>
          <p className="text-stone-400 text-sm mt-1">
            Observe the real-time manufacturing and stitching progress of your customized athletic jersey.
          </p>
        </div>

        {/* Input Bar */}
        <div className="bg-stone-900 border border-stone-850 p-5 rounded-2xl shadow-xl mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                id="tracker-search-input"
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Paste order index (e.g. BST-KE-2024)"
                className="w-full pl-10 pr-4 py-3 bg-stone-950 border border-stone-800 rounded-lg text-stone-105 placeholder-stone-605 text-sm font-mono focus:outline-none focus:border-yellow-400"
              />
            </div>
            <button
              id="tracker-submit-btn"
              onClick={() => checkTrackingStatus()}
              disabled={loading}
              className="py-3 px-6 bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold uppercase tracking-wider text-xs rounded-lg transition shadow disabled:opacity-50 flex items-center justify-center space-x-1"
            >
              {loading ? (
                <>
                  <RotateCw className="h-3.5 w-3.5 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <span>Track Status</span>
              )}
            </button>
          </div>

          {/* Quick-select seed ids */}
          <div className="flex flex-wrap items-center gap-2 pt-2" id="quick-track-pills">
            <span className="text-[10px] font-mono uppercase text-stone-500 font-bold">Try Tracking Demo IDs:</span>
            {sampleTrackingIds.map((id) => (
              <button
                key={id}
                onClick={() => {
                  setTrackingId(id);
                  checkTrackingStatus(id);
                }}
                className="px-2.5 py-1 bg-stone-950 border border-stone-800 hover:border-stone-750 font-mono text-[10px] font-bold text-stone-300 rounded hover:text-yellow-400 transition"
              >
                {id}
              </button>
            ))}
            
            {orders.length > 0 && (
              <>
                <span className="text-[10px] font-mono uppercase text-yellow-500 font-bold ml-1">Your Order:</span>
                {orders.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => {
                      setTrackingId(o.id);
                      checkTrackingStatus(o.id);
                    }}
                    className="px-2.5 py-1 bg-yellow-400/10 border border-yellow-500/20 hover:border-yellow-500/40 font-mono text-[10px] font-black text-yellow-400 rounded transition"
                  >
                    {o.id}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Tracking Feedback Content */}
        {errorText && (
          <div className="bg-stone-900 border border-red-900/30 p-4 rounded-xl text-center space-y-2 mb-8 animate-fadeIn" id="tracker-error-view">
            <div className="flex items-center justify-center text-red-500 space-x-2">
              <ShieldAlert className="h-5 w-5" />
              <p className="text-sm font-semibold">Track & Trace Inquiry Failed</p>
            </div>
            <p className="text-stone-400 text-xs max-w-md mx-auto leading-relaxed">
              {errorText}
            </p>
          </div>
        )}

        {foundOrder && (
          <div className="space-y-6 animate-fadeIn" id="tracker-success-view">
            
            {/* Header Details */}
            <div className="bg-stone-900 border border-stone-850 p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="bg-emerald-600/10 text-emerald-500 border border-emerald-500/20 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider block w-fit mb-1.5">
                  ACTIVE TRACE
                </span>
                <p className="text-xs text-stone-400 font-mono">Invoice reference</p>
                <h3 className="text-xl font-mono font-black text-yellow-400 leading-tight">
                  {foundOrder.id}
                </h3>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-stone-400 font-mono">Target Client</p>
                <p className="text-sm font-bold text-white">{foundOrder.customerName}</p>
                <p className="text-xs text-stone-400 font-sans mt-0.5">{foundOrder.email}  •  {foundOrder.phone}</p>
              </div>

              <div className="text-left sm:text-right border-t sm:border-t-0 border-stone-800 pt-3 sm:pt-0 w-full sm:w-auto">
                <p className="text-xs text-stone-400 font-mono">Total Transaction</p>
                <p className="text-md font-mono font-bold text-white">KES {foundOrder.total.toLocaleString()}</p>
              </div>
            </div>

            {/* Main Milestone Timeline */}
            <div className="bg-stone-900 border border-stone-850 p-6 rounded-2xl shadow-xl">
              <h4 className="text-xs font-bold text-stone-300 uppercase tracking-widest mb-6 block border-b border-stone-850 pb-2">
                Jersey Stitch Manufacturing Milestones
              </h4>

              <div className="relative pl-6 sm:pl-8 space-y-6 border-l-2 border-stone-800">
                {milestones.map((m, index) => {
                  const currentActiveIndex = getMilestoneIndex(foundOrder.status);
                  const isCompleted = index < currentActiveIndex;
                  const isActive = index === currentActiveIndex;
                  
                  return (
                    <div key={m.key} className="relative z-10">
                      {/* Node circle indicators */}
                      <span className={`absolute -left-[31px] sm:-left-[39px] h-6 w-6 rounded-full border flex items-center justify-center shadow transition-all duration-300 ${
                        isCompleted 
                          ? "bg-emerald-500 border-emerald-500 text-stone-950"
                          : isActive
                            ? "bg-yellow-400 border-yellow-400 text-stone-950 animate-pulse scale-110"
                            : "bg-stone-950 border-stone-800 text-stone-600"
                      }`}>
                        {isCompleted ? (
                          <span className="text-[10px] font-black leading-none">✓</span>
                        ) : (
                          <span className="text-[9px] font-mono font-bold leading-none">{index + 1}</span>
                        )}
                      </span>

                      {/* Milestone details description */}
                      <div className="pl-3">
                        <div className="flex items-baseline space-x-2">
                          <h5 className={`text-sm tracking-wide font-semibold ${
                            isActive ? "text-yellow-400 font-bold" : isCompleted ? "text-stone-200" : "text-stone-500"
                          }`}>
                            {m.title}
                          </h5>
                          {isActive && (
                            <span className="bg-yellow-500/10 text-yellow-400 text-[8px] font-mono uppercase font-black px-1.5 py-0.5 rounded border border-yellow-400/20 tracking-wider">
                              In Progress
                            </span>
                          )}
                        </div>
                        <p className={`text-xs mt-0.5 ${isActive || isCompleted ? "text-stone-400" : "text-stone-600"}`}>
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Real-time progression disclaimer */}
              {foundOrder.id !== "BST-KE-2024" && foundOrder.id !== "BST-KE-5512" &&foundOrder.status !== "delivered" && (
                <div className="mt-6 pt-4 border-t border-stone-850/60 flex items-center justify-start space-x-2 text-stone-500 text-[10px] font-mono">
                  <RotateCw className="h-3 w-3 animate-spin text-yellow-500" />
                  <span>Interactive simulation: Jersey is progressing automatically every few minutes! Refresh to track.</span>
                </div>
              )}
            </div>

            {/* Courier Dispatch card details if dispatched or delivered */}
            {(foundOrder.status === "dispatched" || foundOrder.status === "delivered") && (
              <div className="bg-stone-900 border border-stone-850 p-6 rounded-2xl shadow-xl space-y-4">
                <h4 className="text-xs font-bold text-stone-300 uppercase tracking-widest block border-b border-stone-850 pb-2 flex items-center gap-2">
                  <Truck className="h-4 w-4 text-yellow-400" />
                  <span>Courier Delivery Agent Information</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-2 text-xs">
                    <div>
                      <p className="text-stone-500 font-mono">Logistics Company</p>
                      <p className="font-bold text-white uppercase">{getCourierRiderDetails(foundOrder).name}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 font-mono">Consignment / Vehicle Plate</p>
                      <p className="font-bold text-stone-300 font-mono">{getCourierRiderDetails(foundOrder).vehicle}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 font-mono">Dispatch Mode</p>
                      <p className="text-stone-300 font-sans">{getCourierRiderDetails(foundOrder).desc}</p>
                    </div>
                  </div>

                  {/* Contact button */}
                  <div className="p-4 bg-stone-950 border border-stone-850 rounded-xl space-y-3">
                    <p className="text-xs text-stone-400 leading-tight">
                      Need direct contact concerning the parcel delivery coordination within Nairobi or country towns?
                    </p>
                    <a
                      href={`tel:${getCourierRiderDetails(foundOrder).phone}`}
                      className="w-full py-2 bg-stone-900 hover:bg-stone-850 border border-stone-800 text-stone-200 text-xs font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1.5 transition"
                    >
                      <Phone className="h-3.5 w-3.5 text-yellow-400" />
                      <span>Dial: {getCourierRiderDetails(foundOrder).phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Products within the Order card summary */}
            <div className="bg-stone-900 border border-stone-850 p-6 rounded-2xl shadow-xl">
              <h4 className="text-xs font-bold text-stone-300 uppercase tracking-widest block border-b border-stone-850 pb-2 mb-4">
                Consignments Details ({foundOrder.items.length} products)
              </h4>

              <div className="space-y-3">
                {foundOrder.items.map((it) => (
                  <div key={it.id} className="flex justify-between items-center bg-stone-950/40 p-3 rounded-xl border border-stone-850/60 text-xs">
                    <div>
                      <p className="font-bold text-white">{it.name}</p>
                      <p className="text-stone-500 font-mono text-[10px]">
                        Size: {it.size} | Quantity: {it.quantity} 
                        {it.customization && (
                          <span className="text-yellow-400 ml-1">
                            (Personalized Name: "{it.customization.playerName}" • Number: {it.customization.playerNumber})
                          </span>
                        )}
                      </p>
                    </div>

                    <p className="font-mono font-bold text-yellow-400">KES {(it.price * it.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
