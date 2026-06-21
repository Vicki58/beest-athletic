import React from "react";
import { ArrowRight, Flame, Paintbrush, Award } from "lucide-react";

interface HeroProps {
  onBrowse: () => void;
  onCustomize: () => void;
}

export default function Hero({ onBrowse, onCustomize }: HeroProps) {
  return (
    <div className="relative bg-[#050505] overflow-hidden pt-16" id="hero-section">
      {/* Background Gradients & Sports Image Underlays */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=1000"
          alt="High Performance Athlete Run"
          className="w-full h-full object-cover filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Sleek Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-yellow-500/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-24 lg:pt-20 lg:pb-32 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Main Copy */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-stone-300 text-xs font-semibold uppercase tracking-widest leading-none mb-6">
              <Award className="h-3.5 w-3.5 text-yellow-400" />
              <span>OFFICIAL LEAGUE jersey MANUFACTURER</span>
            </div>

            {/* Main Title heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-none text-white uppercase italic">
              RUN WITH THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500">BEEST</span>. <br />
              CONQUER THE LEAGUE.
            </h1>

            {/* Description paragraph */}
            <p className="mt-4 text-base sm:text-lg text-stone-400 font-sans leading-relaxed">
              Beest Athletic represents the absolute pinnacle of high-intensity sportswear in East Africa. 
              Engineering professional battle armor for elite clubs, university leagues, and the screaming fans on the stadium terraces. 
              Lightweight fabrics. Engineered vents. Indestructible stitching.
            </p>

            {/* Call to Actions buttons */}
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              <button
                id="hero-btn-browse"
                onClick={onBrowse}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-bold uppercase tracking-wider rounded-md text-black bg-yellow-400 hover:bg-yellow-500 shadow-lg transform transition active:scale-95 duration-200"
              >
                <Flame className="mr-2 h-4 w-4 text-black" />
                Shop Official Gear
              </button>
              
              <button
                id="hero-btn-customize"
                onClick={onCustomize}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-stone-800 text-sm font-bold uppercase tracking-wider rounded-md text-stone-200 bg-stone-900 hover:bg-stone-850 hover:border-stone-700 hover:text-white transition active:scale-95 duration-200"
              >
                <Paintbrush className="mr-2 h-4 w-4 text-yellow-400" />
                Jersey customizer
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>

            {/* Stadium / Match stats strip */}
            <div className="mt-10 pt-8 border-t border-stone-900 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-display font-black text-white italic">100%</p>
                <p className="text-xs uppercase tracking-wider text-stone-500 font-mono">Kenyan Crafted</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-display font-black text-yellow-400 italic">25+</p>
                <p className="text-xs uppercase tracking-wider text-stone-500 font-mono">Leagues Armed</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-display font-black text-white italic">4.9★</p>
                <p className="text-xs uppercase tracking-wider text-stone-500 font-mono">Fan Approved</p>
              </div>
            </div>
          </div>

          {/* Graphical Promo Element */}
          <div className="mt-12 lg:mt-0 lg:col-span-5 relative flex justify-center">
            {/* Main Jersey Card Container */}
            <div className="relative w-72 h-96 sm:w-80 sm:h-[400px] bg-gradient-to-b from-stone-900 to-stone-950 rounded-2xl p-4 border border-stone-850/80 shadow-2xl flex flex-col justify-between group overflow-hidden select-none">
              
              {/* Background ambient light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl group-hover:bg-yellow-500/10 transition duration-500" />
              
              {/* Card top flags */}
              <div className="flex justify-between items-center z-10">
                <span className="text-[10px] uppercase font-mono tracking-widest text-yellow-400 font-bold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                  NEW SEASON
                </span>
                <span className="text-xs font-mono text-stone-500">BEEST-26</span>
              </div>

              {/* High-fidelity Vector Representation of a Kenyan Jersey in relative perspective */}
              <div className="relative flex-1 flex items-center justify-center py-4 z-10 transition duration-300 transform group-hover:scale-105">
                {/* Simulated beautiful jersey silhouette */}
                <div className="relative w-40 h-44 sm:w-44 sm:h-48 flex flex-col items-center">
                  {/* Jersey Core torso */}
                  <div className="w-28 h-40 bg-gradient-to-b from-emerald-600 via-emerald-700 to-emerald-800 rounded-lg relative shadow-xl overflow-hidden flex flex-col items-center pt-3 border-t-4 border-stone-900">
                    
                    {/* Native tribal design print overlay */}
                    <div className="absolute inset-0 opacity-15 flex flex-col justify-around text-center">
                      <div className="text-[10px] tracking-widest text-white rotate-12">◼◼◼◼◼◼◼◼◼◼</div>
                      <div className="text-[10px] tracking-widest text-white -rotate-12">◼◼◼◼◼◼◼◼◼◼</div>
                      <div className="text-[10px] tracking-widest text-white rotate-12">◼◼◼◼◼◼◼◼◼◼</div>
                    </div>

                    {/* Left & Right short sleeves */}
                    <div className="absolute top-0 -left-6 w-8 h-16 bg-emerald-600 rotate-12 origin-top-right rounded-bl-md border-t border-t-stone-900" />
                    <div className="absolute top-0 -right-6 w-8 h-16 bg-emerald-600 -rotate-12 origin-top-left rounded-br-md border-t border-t-stone-900" />

                    {/* V-neck collar trim */}
                    <div className="absolute top-0 w-8 h-6 bg-stone-900 rounded-b-full border-b border-yellow-400" />

                    {/* Badge */}
                    <div className="absolute top-5 left-4 flex flex-col items-center">
                      <div className="w-4 h-4 bg-yellow-500 text-black text-[6px] font-black flex items-center justify-center rounded-3xl">★</div>
                      <span className="text-[4px] uppercase font-mono text-stone-200">K'OGALO</span>
                    </div>

                    {/* Manufacturer logo */}
                    <div className="absolute top-5 right-4 text-[6px] font-display font-black tracking-tighter text-yellow-500">
                      BEEST
                    </div>

                    {/* Sponsor Print */}
                    <div className="mt-8 text-center px-1">
                      <span className="text-[8px] tracking-widest font-display font-bold text-white block opacity-9D">BEEST SPEED</span>
                      <div className="w-14 h-0.5 bg-yellow-400 mx-auto mt-0.5" />
                    </div>

                    {/* Player Number in Mono */}
                    <div className="mt-4 text-center">
                      <span className="text-3xl font-mono font-black italic tracking-tighter leading-none text-white block">10</span>
                      <span className="text-[6px] font-bold uppercase tracking-wider text-stone-300 block -mt-1">OMOLO</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card bottom footer */}
              <div className="z-10 bg-stone-900/40 p-2.5 rounded-lg border border-stone-850">
                <p className="text-xs font-semibold text-stone-400">Featured Club Jersey</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm font-bold text-white font-display">Gor Mahia Home Kit</p>
                  <p className="text-sm font-mono font-bold text-yellow-400">KES 3,900</p>
                </div>
              </div>
            </div>

            {/* Glowing background halo */}
            <div className="absolute -bottom-6 w-64 h-32 bg-yellow-500/10 rounded-full blur-3xl" />
          </div>

        </div>
      </div>
    </div>
  );
}
