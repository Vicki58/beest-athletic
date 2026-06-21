import React, { useState, useEffect } from "react";
import { Paintbrush, Hammer, Check, Sparkles, ShoppingCart, HelpCircle, RefreshCw, AlertCircle } from "lucide-react";
import { CustomJerseyConfig, MerchandiseItem, CartItem, Message } from "../types";
import { KENYAN_TEAMS } from "../data/merchandise";

interface JerseyCustomizerProps {
  initialItem?: MerchandiseItem | null;
  onAddToCart: (item: CartItem) => void;
  setActiveTab: (tab: string) => void;
}

export default function JerseyCustomizer({ initialItem, onAddToCart, setActiveTab }: JerseyCustomizerProps) {
  // Config state
  const [config, setConfig] = useState<CustomJerseyConfig>({
    teamId: "gor-mahia",
    primaryColor: "#15803d",
    accentColor: "#ffffff",
    pattern: "tribal",
    collarStyle: "V-neck",
    playerName: "KIPRUTO",
    playerNumber: "10",
    selectedBadge: "K'Ogalo Star Shield",
    sponsorText: "BEEST POWER",
    textPosition: "front"
  });

  // Size State
  const [selectedSize, setSelectedSize] = useState("M");

  // AI Guidance state
  const [aiReviewText, setAiReviewText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Sync state if an initial item was sent
  useEffect(() => {
    if (initialItem) {
      const matchTeam = KENYAN_TEAMS.find(t => initialItem.id.toLowerCase().includes(t.id));
      if (matchTeam) {
        setConfig({
          teamId: matchTeam.id,
          primaryColor: matchTeam.primaryColor,
          accentColor: matchTeam.accentColor,
          pattern: matchTeam.id === "gor-mahia" ? "tribal" : (matchTeam.id === "afc-leopards" ? "hoops" : "stripes"),
          collarStyle: "Round",
          playerName: "FAN",
          playerNumber: "12",
          selectedBadge: matchTeam.badgeName,
          sponsorText: "BEEST PERFORMANCE",
          textPosition: "front"
        });
      }
    }
  }, [initialItem]);

  const handleTeamChange = (teamId: string) => {
    const team = KENYAN_TEAMS.find((t) => t.id === teamId);
    if (team) {
      setConfig((prev) => ({
        ...prev,
        teamId: team.id,
        primaryColor: team.primaryColor,
        accentColor: team.accentColor,
        selectedBadge: team.badgeName
      }));
    }
  };

  // Standard predefined patterns
  const patterns: { id: CustomJerseyConfig["pattern"]; label: string }[] = [
    { id: "plain", label: "Solid Color" },
    { id: "stripes", label: "Vertical Stripes" },
    { id: "hoops", label: "Horizontal Hoops" },
    { id: "halves", label: "Half & Half" },
    { id: "sash", label: "Athletic Sash" },
    { id: "tribal", label: "Kenyan Tribal shadow" },
  ];

  // Standard pre-defined collars
  const collarStyles: CustomJerseyConfig["collarStyle"][] = [
    "Round",
    "V-neck",
    "Polo Collar",
    "Athletic Crew"
  ];

  // Get Style Assessment recommendation from server-side Gemini 2.5/3.5
  const getAiDressedAdvice = async (customPrompt?: string) => {
    setAiLoading(true);
    setAiReviewText("");
    try {
      const currentPrompt = customPrompt || `Review my custom jersey configuration:
      Primary Color: ${config.primaryColor}, Accent: ${config.accentColor}.
      Collar: ${config.collarStyle}, Pattern: ${config.pattern}.
      Player Name: ${config.playerName}, Number: ${config.playerNumber}.
      Selected Badge: ${config.selectedBadge}.
      Sponsor Text: ${config.sponsorText}.
      Suggest 2 styling tips or accessory matches from Beest Athletic store. Keep it professional, motivating, and in 3 short, snappy bullet points. Use athletic terminology like Nike/Adidas designers.`;

      const messages: Message[] = [
        {
          id: "sys-0",
          sender: "user",
          content: currentPrompt,
          timestamp: new Date()
        }
      ];

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages,
          contextCustomization: config
        })
      });

      const data = await res.json();
      if (data.reply) {
        setAiReviewText(data.reply);
      } else {
        setAiReviewText("Failed to extract style guidance. Please try refreshing.");
      }
    } catch (err) {
      console.error(err);
      setAiReviewText("Beest AI Consultant is currently optimizing configurations. Solid choices! Your colors match great.");
    } finally {
      setAiLoading(false);
    }
  };

  // Add customized item to shopping cart
  const handleAddCustomToCart = () => {
    const basePrice = initialItem ? initialItem.price : 4000;
    const premiumTotal = basePrice + 500; // 500 KES extra personalization print fee
    const teamName = KENYAN_TEAMS.find(t => t.id === config.teamId)?.name || "Custom Beest Club";

    onAddToCart({
      id: `CUSTOM-${config.teamId}-${config.playerName}-${config.playerNumber}-${Date.now()}`,
      name: `Customized ${teamName} Jersey`,
      price: premiumTotal,
      quantity: 1,
      size: selectedSize,
      image: initialItem?.mainImage || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=400&auto=format&fit=crop",
      category: "League Jerseys",
      customization: config
    });

    // Take to checkout straight
    setActiveTab("store");
    
    // Smooth scroll down to cart state or show cart banner
    const cartButton = document.getElementById("cart-nav-btn");
    if (cartButton) cartButton.click();
  };

  return (
    <div className="bg-[#050505] py-12 px-4 sm:px-6 lg:px-8 mt-16" id="jersey-customizer-dashboard">
      <div className="max-w-7xl mx-auto">
        
        {/* Hub Header */}
        <div className="border-b border-white/10 pb-6 mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-display font-black text-white italic uppercase tracking-tight">
            BEEST <span className="text-yellow-400">Customization Studio</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1 max-w-xl">
            Design your club's battle armor. Select team foundations, stitch patterns, custom name, and squad number with high-density premium fonts.
          </p>
        </div>

        {/* Studio Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Live WebGL-like Vector 2D Rendering Canvas */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Visualizer Frame */}
            <div className="relative w-full aspect-square max-w-sm sm:max-w-md bg-white/[0.03] rounded-3xl p-6 border border-white/10 flex flex-col items-center justify-center shadow-2xl overflow-hidden athletic-scan select-none">
              
              {/* Grid Background accent */}
              <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
              <div className="absolute top-2 left-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold">
                Live Rendering Engine v2.6 // KES
              </div>

              {/* Dynamic Mockup Construction */}
              <div className="relative w-72 h-80 flex items-center justify-center" id="jersey-live-mockup">
                
                <svg
                  viewBox="0 0 200 240"
                  className="w-full h-full drop-shadow-2xl transition duration-500"
                >
                  <defs>
                    {/* Stripes Pattern */}
                    <pattern id="pat-stripes" width="40" height="240" patternUnits="userSpaceOnUse">
                      <rect x="0" y="0" width="20" height="240" fill={config.primaryColor} />
                      <rect x="20" y="0" width="20" height="240" fill={config.accentColor} />
                    </pattern>

                    {/* Hoops Pattern */}
                    <pattern id="pat-hoops" width="200" height="40" patternUnits="userSpaceOnUse">
                      <rect x="0" y="0" width="200" height="20" fill={config.primaryColor} />
                      <rect x="0" y="20" width="200" height="20" fill={config.accentColor} />
                    </pattern>

                    {/* Tribal Shadow motif pattern overlay */}
                    <pattern id="pat-tribal" width="50" height="50" patternUnits="userSpaceOnUse">
                      {/* Sublimated traditional chevron style shadow */}
                      <path d="M 0 0 L 25 15 L 50 0 L 50 15 L 25 30 L 0 15 Z" fill={config.accentColor} opacity="0.12" />
                      <rect x="0" y="0" width="50" height="50" fill="none" />
                    </pattern>
                  </defs>

                  {/* Left Sleeve */}
                  <path
                    d="M 50 50 L 20 75 L 35 110 L 60 85 Z"
                    fill={config.primaryColor}
                    stroke="#000"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                  {/* Left Sleeve Trim */}
                  <path
                    d="M 20 75 L 24 81 L 39 104 L 35 110 Z"
                    fill={config.accentColor}
                    className="transition-all duration-300"
                  />

                  {/* Right Sleeve */}
                  <path
                    d="M 150 50 L 180 75 L 165 110 L 140 85 Z"
                    fill={config.primaryColor}
                    stroke="#000"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                  {/* Right Sleeve Trim */}
                  <path
                    d="M 180 75 L 176 81 L 161 104 L 165 110 Z"
                    fill={config.accentColor}
                    className="transition-all duration-300"
                  />

                  {/* Body Torso Silhouette */}
                  <path
                    d="M 55 50 Q 100 60 145 50 L 152 205 Q 100 215 48 205 Z"
                    fill={
                      config.pattern === "stripes" ? "url(#pat-stripes)" :
                      config.pattern === "hoops" ? "url(#pat-hoops)" :
                      config.primaryColor
                    }
                    stroke="#000"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />

                  {/* Additional patterns: Half & Half, Sash, Tribal overlays */}
                  {config.pattern === "halves" && (
                    <path
                      d="M 100 55 L 145 50 L 152 205 Q 126 210 100 208 Z"
                      fill={config.accentColor}
                      className="transition-all duration-300"
                    />
                  )}

                  {config.pattern === "sash" && (
                    <path
                      d="M 55 50 L 70 50 L 152 190 L 152 205 L 142 205 Z"
                      fill={config.accentColor}
                      className="transition-all duration-300"
                    />
                  )}

                  {config.pattern === "tribal" && (
                    <path
                      d="M 55 50 Q 100 60 145 50 L 152 205 Q 100 215 48 205 Z"
                      fill="url(#pat-tribal)"
                      className="transition-all duration-300"
                    />
                  )}

                  {/* Collar Style Layer */}
                  {config.collarStyle === "Round" && (
                    <path d="M 75 51 Q 100 70 125 51 Q 125 45 120 42 Q 100 50 80 42 Z" fill="#1c1917" stroke={config.accentColor} strokeWidth="1" />
                  )}
                  {config.collarStyle === "V-neck" && (
                    <path d="M 75 51 L 100 80 L 125 51 Q 125 45 120 42 L 100 64 L 80 42 Z" fill="#1c1917" stroke={config.accentColor} strokeWidth="1.5" />
                  )}
                  {config.collarStyle === "Polo Collar" && (
                    <g>
                      <path d="M 75 51 L 100 85 L 125 51 Z" fill="#1c1917" />
                      <path d="M 70 42 L 100 60 L 100 74 L 75 51 Z" fill="#0c0a09" stroke="#333" />
                      <path d="M 130 42 L 100 60 L 100 74 L 125 51 Z" fill="#0c0a09" stroke="#333" />
                    </g>
                  )}
                  {config.collarStyle === "Athletic Crew" && (
                    <path d="M 72 52 Q 100 74 128 52 Z" fill="none" stroke={config.accentColor} strokeWidth="4" />
                  )}

                  {/* Front Sponsorship Text / Custom text position */}
                  {config.textPosition === "front" && config.sponsorText && (
                    <text
                      x="100"
                      y="110"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontWeight="bold"
                      fontSize="9"
                      letterSpacing="3"
                      fontFamily="Space Grotesk, Arial"
                      className="shadow-md"
                    >
                      {config.sponsorText.toUpperCase()}
                    </text>
                  )}

                  {/* Front Badge / Crest */}
                  {config.selectedBadge !== "none" && (
                    <g transform="translate(70, 85)">
                      <circle cx="0" cy="0" r="5" fill="#eab308" />
                      <text x="0" y="2" textAnchor="middle" fill="#000" fontSize="5" fontWeight="bold">★</text>
                    </g>
                  )}

                  {/* Front Micro Beest logo */}
                  <text x="128" y="86" textAnchor="middle" fill={config.accentColor} fontSize="4" fontWeight="black" fontFamily="monospace">
                     BEEST
                  </text>

                  {/* PLAYER NUMBER and NAME elements on back / FRONT */}
                  <text
                    x="100"
                    y="160"
                    textAnchor="middle"
                    fill={config.accentColor}
                    fontFamily="JetBrains Mono"
                    fontWeight="900"
                    fontSize="44"
                    fontStyle="italic"
                    className="select-none"
                  >
                    {config.playerNumber}
                  </text>

                  <text
                    x="100"
                    y="182"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Inter"
                    fontWeight="bold"
                    letterSpacing="1"
                    fontSize="7.5"
                    className="select-none"
                  >
                    {config.playerName.toUpperCase()}
                  </text>
                </svg>

              </div>

              {/* Status footer for preview */}
              <div className="w-full flex justify-between items-center bg-black border border-white/10 p-2.5 rounded-xl z-10 mt-3">
                <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-wider">
                  Badge: <span className="text-yellow-400 font-extrabold">{config.selectedBadge}</span>
                </span>
                <span className="text-[10px] text-emerald-500 font-mono font-bold flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Stitch Ready
                </span>
              </div>
            </div>

            {/* Quick Sizing Picker for customized buy */}
            <div className="w-full max-w-sm sm:max-w-md mt-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 block mb-2">Configure Jersey Dimensions</span>
              <div className="grid grid-cols-5 gap-2" id="custom-size-tabs">
                {["S", "M", "L", "XL", "XXL"].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-xs font-mono font-extrabold rounded border text-center transition cursor-pointer ${
                      selectedSize === sz
                        ? "bg-yellow-400 text-black border-yellow-400 shadow-md font-black"
                        : "bg-transparent text-gray-300 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Studio Control Deck */}
          <div className="lg:col-span-7 space-y-6 bg-white/[0.03] p-6 rounded-2xl border border-white/10" id="customizer-controls">
            
            {/* Control Strip Section 1: Foundations */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/10 pb-2 mb-4">
                <span className="text-yellow-400">01</span> Club Legacies
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" id="custom-team-foundation-selectors">
                {KENYAN_TEAMS.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => handleTeamChange(team.id)}
                    className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                      config.teamId === team.id
                        ? "bg-neutral-900 border-yellow-400 text-white shadow-xl"
                        : "bg-black/60 border-white/10 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{team.name}</p>
                    <div className="flex items-center space-x-1 mt-1.5">
                      <div className="h-3.5 w-3.5 rounded-full border border-black/40" style={{ backgroundColor: team.primaryColor }} />
                      <div className="h-3.5 w-3.5 rounded-full border border-black/40" style={{ backgroundColor: team.accentColor }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Control Strip Section 2: Colors and Aesthetic elements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-450 block mb-2">Base Jersey Color</label>
                <div className="flex items-center space-x-1.5" id="primary-color-picker">
                  {["#15803d", "#1d4ed8", "#dc2626", "#eab308", "#000000", "#ffffff"].map((color) => (
                    <button
                      key={color}
                      onClick={() => setConfig((prev) => ({ ...prev, primaryColor: color }))}
                      className={`h-8 w-8 rounded-full border relative transition-transform duration-250 cursor-pointer ${
                        config.primaryColor === color ? "scale-110 border-yellow-400 ring-2 ring-black" : "border-white/10"
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {config.primaryColor === color && <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-50" />}
                    </button>
                  ))}
                  {/* Custom color manual input text */}
                  <input
                    type="color"
                    value={config.primaryColor}
                    onChange={(e) => setConfig((prev) => ({ ...prev, primaryColor: e.target.value }))}
                    className="h-8 w-8 rounded-full border border-white/10 bg-transparent cursor-pointer"
                    title="Choose custom base color"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-450 block mb-2">Stitch Trim Color</label>
                <div className="flex items-center space-x-1.5" id="accent-color-picker">
                  {["#ffffff", "#000000", "#eab308", "#dc2626", "#1d4ed8", "#16a34a"].map((color) => (
                    <button
                      key={color}
                      onClick={() => setConfig((prev) => ({ ...prev, accentColor: color }))}
                      className={`h-8 w-8 rounded-full border relative transition-transform duration-250 cursor-pointer ${
                        config.accentColor === color ? "scale-110 border-yellow-400 ring-2 ring-black" : "border-white/10"
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {config.accentColor === color && <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 text-black filter invert" />}
                    </button>
                  ))}
                  <input
                    type="color"
                    value={config.accentColor}
                    onChange={(e) => setConfig((prev) => ({ ...prev, accentColor: e.target.value }))}
                    className="h-8 w-8 rounded-full border border-white/10 bg-transparent cursor-pointer"
                    title="Choose custom accent color"
                  />
                </div>
              </div>
            </div>

            {/* Collars & Patterns config */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 block mb-2">Vents & Patterns</label>
                <select
                  id="pattern-selector"
                  value={config.pattern}
                  onChange={(e) => setConfig((prev) => ({ ...prev, pattern: e.target.value as CustomJerseyConfig["pattern"] }))}
                  className="w-full bg-black border border-white/10 text-white text-xs py-2 px-3 rounded focus:outline-none focus:ring-1 focus:ring-yellow-400 cursor-pointer"
                >
                  {patterns.map((p) => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 block mb-2">Collar Style</label>
                <select
                  id="collar-selector"
                  value={config.collarStyle}
                  onChange={(e) => setConfig((prev) => ({ ...prev, collarStyle: e.target.value as CustomJerseyConfig["collarStyle"] }))}
                  className="w-full bg-black border border-white/10 text-white text-xs py-2 px-3 rounded focus:outline-none focus:ring-1 focus:ring-yellow-400 cursor-pointer"
                >
                  {collarStyles.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Section 02: Personalization (Squad name and number) */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/10 pb-2 mb-4">
                <span className="text-yellow-400">02</span> Heat-Press Print Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Name */}
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Player Name</label>
                  <input
                    id="custom-name-field"
                    type="text"
                    maxLength={14}
                    value={config.playerName}
                    onChange={(e) => setConfig((prev) => ({ ...prev, playerName: e.target.value.toUpperCase().replace(/[^A-Za-z\s]/g, "") }))}
                    className="w-full bg-black border border-white/10 rounded text-white text-xs p-2.5 outline-none focus:border-yellow-400"
                    placeholder="E.g. OMEYA"
                  />
                </div>

                {/* Number */}
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Squad Number</label>
                  <input
                    id="custom-number-field"
                    type="text"
                    maxLength={2}
                    value={config.playerNumber}
                    onChange={(e) => setConfig((prev) => ({ ...prev, playerNumber: e.target.value.replace(/[^0-9]/g, "") }))}
                    className="w-full bg-black border border-white/10 rounded text-white text-xs p-2.5 outline-none focus:border-yellow-400 text-center font-mono font-bold"
                    placeholder="10"
                  />
                </div>

                {/* Chest Sponsor text */}
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Sponsor branding text</label>
                  <input
                    id="custom-sponsor-field"
                    type="text"
                    maxLength={16}
                    value={config.sponsorText || ""}
                    onChange={(e) => setConfig((prev) => ({ ...prev, sponsorText: e.target.value }))}
                    className="w-full bg-black border border-white/10 rounded text-white text-xs p-2.5 outline-none focus:border-yellow-400"
                    placeholder="BEEST POWER"
                  />
                </div>
              </div>

              {/* Sponsor text position check */}
              <div className="mt-3 flex items-center space-x-4">
                <span className="text-[10px] font-mono uppercase text-gray-500 font-bold">Text Position:</span>
                {["front", "back", "none"].map((pos) => (
                  <label key={pos} className="inline-flex items-center space-x-1.5 text-xs text-gray-300 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="spon-position"
                      value={pos}
                      checked={config.textPosition === pos}
                      onChange={() => setConfig((prev) => ({ ...prev, textPosition: pos as any }))}
                      className="accent-yellow-400 cursor-pointer"
                    />
                    <span>{pos}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* AI Review Widget Card */}
            <div className="bg-gradient-to-br from-yellow-500/5 to-cyan-500/5 border border-white/10 rounded-xl p-4 space-y-3 relative overflow-hidden" id="ai-style-advisor">
              <div className="absolute right-3 top-3 opacity-30 select-none">
                <Sparkles className="h-10 w-10 text-yellow-500 animate-spin" style={{ animationDuration: "12s" }} />
              </div>

              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Beest AI Style Advisor
                </h4>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                Connect directly to our deep Gemini neural styling director. Let AI evaluate your legibility, contrast, and suggest matching Beest footwear or shorts.
              </p>

              {aiReviewText && (
                <div className="bg-black border border-white/10 p-3 rounded text-xs font-sans text-gray-300 leading-relaxed whitespace-pre-line animate-fadeIn" id="ai-advisor-response">
                  {aiReviewText}
                </div>
              )}

              <div className="flex space-x-2">
                <button
                  id="ai-btn-analyze"
                  onClick={() => getAiDressedAdvice()}
                  disabled={aiLoading}
                  className="flex-1 py-2 bg-black border border-white/15 hover:bg-neutral-900 text-yellow-400 hover:text-white font-semibold text-xs rounded flex items-center justify-center space-x-1.5 transition disabled:opacity-50 cursor-pointer"
                >
                  {aiLoading ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin text-yellow-400" />
                      <span>Sizing Contrast Analysis...</span>
                    </>
                  ) : (
                    <>
                      <Hammer className="h-3 w-3 text-yellow-400" />
                      <span>Analyze My Kit legacy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Checkout Pricing overview & Primary Basket trigger */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest leading-none">Custom Studio Price</p>
                <div className="flex items-baseline space-x-2 mt-1">
                  <p className="text-2xl font-mono font-black text-white">
                    KES {((initialItem?.price || 3900) + 500).toLocaleString()}
                  </p>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">(+ KES 500 customization fee included)</span>
                </div>
              </div>

              <button
                id="customizer-btn-add-cart"
                onClick={handleAddCustomToCart}
                className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-black font-black uppercase tracking-wider text-xs rounded flex items-center space-x-2 transition shadow-xl cursor-pointer font-sans"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Confirm Design & Buy</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
