import React, { useState } from "react";
import { Search, SlidersHorizontal, Eye, ShoppingCart, Star, Paintbrush, ShieldCheck } from "lucide-react";
import { MerchandiseItem, CartItem } from "../types";
import { MERCHANDISE_DATA, TEAM_LEAGUES, CATEGORIES } from "../data/merchandise";

interface ProductFilteringProps {
  onAddToCart: (item: CartItem) => void;
  onCustomizeItem: (item: MerchandiseItem) => void;
  setActiveTab: (tab: string) => void;
}

export default function ProductFiltering({ onAddToCart, onCustomizeItem, setActiveTab }: ProductFilteringProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [selectedLeague, setSelectedLeague] = useState("All Clubs");
  const [sortBy, setSortBy] = useState("default");
  const [sizeSelectors, setSizeSelectors] = useState<Record<string, string>>({});
  const [detailedProduct, setDetailedProduct] = useState<MerchandiseItem | null>(null);

  // Filter products based on search term, category, and league selectors
  const filteredProducts = MERCHANDISE_DATA.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory;
    const matchesLeague = selectedLeague === "All Clubs" || product.league === selectedLeague;

    return matchesSearch && matchesCategory && matchesLeague;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "reviews") return b.reviewsCount - a.reviewsCount;
    return 0; // Default
  });

  // Set selected size helper
  const handleSizeSelect = (productId: string, size: string) => {
    setSizeSelectors((prev) => ({ ...prev, [productId]: size }));
  };

  // Add merchandise item to cart directly
  const handleDirectAdd = (product: MerchandiseItem) => {
    const chosenSize = sizeSelectors[product.id] || product.sizes[0];
    onAddToCart({
      id: `${product.id}-${chosenSize}`,
      name: product.name,
      price: product.price,
      quantity: 1,
      size: chosenSize,
      image: product.mainImage,
      category: product.category
    });
  };

  return (
    <div className="bg-[#050505] py-12 px-4 sm:px-6 lg:px-8" id="product-workspace">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-white/10 pb-6">
          <div id="storefront-heading">
            <h2 className="text-3xl font-display font-black text-white italic uppercase tracking-tight">
              Browse the <span className="text-yellow-400">Beest Armor</span>
            </h2>
            <p className="text-gray-400 mt-1 text-sm">
              Equip yourself with the exact engineered performance apparel worn across East Africa.
            </p>
          </div>
          
          {/* Sorting controls */}
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <SlidersHorizontal className="h-4 w-4 text-gray-500" />
            <span className="text-xs font-mono uppercase text-gray-400 mr-1">Sort:</span>
            <select
              id="sort-selector"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-black text-gray-200 border border-white/10 text-xs font-semibold rounded px-3 py-1.5 outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 cursor-pointer"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Filters and search block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          {/* Search Box */}
          <div className="lg:col-span-12 flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                id="product-search-input"
                type="text"
                placeholder="Search jerseys, hoodies, training kits, socks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-black border border-white/10 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-1 focus:ring-yellow-400 focus:border-yellow-400"
              />
            </div>
            
            {/* League Filters as horizontal buttons for Quick Access */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-mono uppercase text-gray-500 mr-1 hidden sm:inline">League:</span>
              {TEAM_LEAGUES.map((league) => (
                <button
                  key={league}
                  id={`filter-league-${league.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedLeague(league)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                    selectedLeague === league
                      ? "bg-yellow-400 text-black shadow-md"
                      : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5"
                  }`}
                >
                  {league}
                </button>
              ))}
            </div>
          </div>

          {/* Category Sidebar Navigation for Large Screens / Top Navigation */}
          <div className="lg:col-span-12">
            <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-none border-b border-white/10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  id={`filter-cat-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 hover:text-white transition cursor-pointer ${
                    selectedCategory === cat
                      ? "border-yellow-400 text-yellow-400"
                      : "border-transparent text-gray-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white/5 rounded border border-white/10" id="no-products-view">
            <p className="text-gray-400 text-sm">Mambo! We couldn't find any Beest gear matching your preferences.</p>
            <button
              onClick={() => { setSearchTerm(""); setSelectedCategory("All Products"); setSelectedLeague("All Clubs"); }}
              className="mt-4 px-4 py-2 bg-yellow-400 text-black font-semibold text-xs rounded shadow uppercase tracking-wider hover:bg-yellow-500 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="product-grid">
            {sortedProducts.map((product) => {
              const selectedSize = sizeSelectors[product.id] || product.sizes[0];
              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-black/40 border border-white/10 hover:border-white/20 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-col group relative"
                >
                  {/* Badge overlays */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    {product.isPopular && (
                      <span className="bg-yellow-500 text-black text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow">
                        POPULAR
                      </span>
                    )}
                    {product.customizationEnabled && (
                      <span className="bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-emerald-500 shadow flex items-center gap-1">
                        <Paintbrush className="h-2.5 w-2.5" />
                        CUSTOMISABLE
                      </span>
                    )}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 z-10 bg-black/80 backdrop-blur-sm text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-white/10 flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Picture container */}
                  <div className="relative aspect-4/3 overflow-hidden bg-black">
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 space-x-2">
                      <button
                        onClick={() => setDetailedProduct(product)}
                        className="px-3 py-1.5 bg-black hover:bg-neutral-900 text-white border border-white/10 text-xs font-semibold rounded flex items-center space-x-1 shadow transition cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Quick View</span>
                      </button>
                      
                      {product.customizationEnabled && (
                        <button
                          onClick={() => onCustomizeItem(product)}
                          className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-bold rounded flex items-center space-x-1 shadow transition cursor-pointer"
                        >
                          <Paintbrush className="h-3.5 w-3.5 text-black" />
                          <span>Build Kit</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Description Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Product League SubHeader */}
                      <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 font-bold">
                        {product.league || "BEEST ORIGINAL"}
                      </span>
                      
                      {/* Heading */}
                      <h3 className="text-sm font-bold text-white tracking-tight mt-0.5 hover:text-yellow-400 transition cursor-pointer" onClick={() => setDetailedProduct(product)}>
                        {product.name}
                      </h3>
                      
                      {/* Short Description */}
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Interactive Sizing selector & Action button row */}
                    <div className="mt-4 pt-3 border-t border-white/10">
                      {/* Sizing tags */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold block">Size:</span>
                        <div className="flex space-x-1">
                          {product.sizes.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleSizeSelect(product.id, sz)}
                              className={`h-6 min-w-6 text-[10px] font-mono font-bold rounded border flex items-center justify-center transition cursor-pointer ${
                                selectedSize === sz
                                  ? "bg-yellow-400 text-black border-yellow-400 shadow"
                                  : "bg-transparent text-gray-350 border-white/10 hover:border-white/20"
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Pricing and Action row */}
                      <div className="flex items-center justify-between mt-2">
                        {/* Pricing */}
                        <div>
                          <p className="text-xs font-mono font-bold text-white">
                            KES {product.price.toLocaleString()}
                          </p>
                          {product.originalPrice && (
                            <p className="text-[10px] font-mono text-gray-500 line-through -mt-1">
                              KES {product.originalPrice.toLocaleString()}
                            </p>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="flex space-x-1.5">
                          {product.customizationEnabled ? (
                            <button
                              onClick={() => onCustomizeItem(product)}
                              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded flex items-center space-x-1 transition shadow cursor-pointer border border-white/5"
                              title="Customize Jersey name/number/patches"
                            >
                              <Paintbrush className="h-3.5 w-3.5 text-yellow-400" />
                              <span className="hidden sm:inline">Customize</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleDirectAdd(product)}
                              className="px-3 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs rounded flex items-center space-x-1.5 transition shadow cursor-pointer"
                              title="Add product to shopping basket"
                            >
                              <ShoppingCart className="h-3.5 w-3.5" />
                              <span className="hidden sm:inline">Buy</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Detailed Product Modal (Quick View) */}
        {detailedProduct && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-md animate-fadeIn" id="product-detail-modal">
            <div className="bg-neutral-950 border border-white/10 rounded-2xl max-w-2xl w-full p-6 relative overflow-hidden shadow-2xl">
              <button
                onClick={() => setDetailedProduct(null)}
                className="absolute top-4 right-4 p-1 rounded-full bg-black text-gray-400 hover:text-white border border-white/10 cursor-pointer text-xs px-2.5 py-1 font-mono uppercase"
                id="close-product-detail"
              >
                Close
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Image */}
                <div className="aspect-square bg-black rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={detailedProduct.mainImage}
                    alt={detailedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Specs Info */}
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-yellow-400 font-bold block mb-1">
                      {detailedProduct.league || "Beest Premium Gear"}
                    </span>
                    <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tight leading-tight">
                      {detailedProduct.name}
                    </h3>
                    
                    {/* Reviews info */}
                    <div className="flex items-center space-x-1 mt-1.5">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 fill-current ${i < Math.floor(detailedProduct.rating) ? 'opacity-100' : 'opacity-30'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-mono text-gray-400 font-bold">{detailedProduct.rating} ({detailedProduct.reviewsCount} Fan Reviews)</span>
                    </div>

                    <p className="text-gray-300 text-xs leading-relaxed mt-3 bg-black/50 p-3 rounded border border-white/5">
                      {detailedProduct.description}
                    </p>

                    {/* Sizing available list */}
                    <div className="mt-4">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Select Jersey Size:</span>
                      <div className="flex space-x-1.5">
                        {detailedProduct.sizes.map((sz) => {
                          const isSel = (sizeSelectors[detailedProduct.id] || detailedProduct.sizes[0]) === sz;
                          return (
                            <button
                              key={sz}
                              onClick={() => handleSizeSelect(detailedProduct.id, sz)}
                              className={`h-8 w-10 font-mono font-bold text-xs rounded border flex items-center justify-center transition cursor-pointer ${
                                isSel
                                  ? "bg-yellow-400 text-black border-yellow-400 shadow-md font-extrabold"
                                  : "bg-black text-gray-400 border-white/15 hover:border-white/25"
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono text-gray-500">Total Price</p>
                      <p className="text-base font-mono font-bold text-white">
                        KES {detailedProduct.price.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex space-x-2">
                      {detailedProduct.customizationEnabled && (
                        <button
                          onClick={() => {
                            onCustomizeItem(detailedProduct);
                            setDetailedProduct(null);
                          }}
                          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded uppercase tracking-wider flex items-center space-x-1 transition shadow cursor-pointer"
                        >
                          <Paintbrush className="h-3 w-3 text-white" />
                          <span>Customize Kit</span>
                        </button>
                      )}
                      
                      <button
                        onClick={() => {
                          handleDirectAdd(detailedProduct);
                          setDetailedProduct(null);
                        }}
                        className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xs rounded uppercase tracking-wider flex items-center space-x-1 transition shadow-lg cursor-pointer"
                      >
                        <ShoppingCart className="h-3 w-3" />
                        <span>Add To Basket</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Made in Kenya certification badge */}
              <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-start space-x-2 text-gray-550 text-[10px] font-mono uppercase font-semibold">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Made locally in Nairobi, Kenya  •  ThermoFlow dry-vent material</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
