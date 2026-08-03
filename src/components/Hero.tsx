import React from 'react';
import { CheckCircle2, Star, Flame, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';
import heroBurgerImg from '../assets/images/smash_burger_hero_1785746904576.jpg';

interface HeroProps {
  onScrollToMenu: () => void;
  onOpenOrderModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToMenu, onOpenOrderModal }) => {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] pt-8 pb-16 lg:py-20 border-b border-gray-200/60">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[#FFB300]/10 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-[#E50914]/5 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Top Badge Cluster */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E50914]/10 border border-[#E50914]/20 text-[#E50914] text-xs sm:text-sm font-bold tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#E50914]" />
                100% HALAL CERTIFIED
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFB300]/15 border border-[#FFB300]/30 text-amber-900 text-xs sm:text-sm font-bold tracking-wide">
                <Star className="w-4 h-4 fill-[#FFB300] text-[#FFB300]" />
                4.7★ RATED IN ETOBICOKE
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-800 text-xs sm:text-sm font-bold tracking-wide">
                <Flame className="w-4 h-4 text-[#E50914]" />
                FRESH NEVER FROZEN BEEF
              </span>
            </div>

            {/* Bold Headline */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.92] text-[#212529]">
              CRISPY EDGES. <br />
              <span className="text-[#E50914] drop-shadow-sm">JUICY PATTIES.</span> <br />
              <span className="text-[#FFB300] underline decoration-[#E50914] decoration-4 underline-offset-8">FRESH DAILY.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-700 font-medium max-w-2xl leading-relaxed">
              Etobicoke’s favorite spot for halal smash burgers, twice-dredged fried chicken, and loaded jerk poutines smashed hot on a 450°F chrome griddle.
            </p>

            {/* Address bar pill */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 font-semibold bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
              <MapPin className="w-4 h-4 text-[#E50914] shrink-0" />
              <span>52 Carrier Dr, Unit 1, Etobicoke, ON M9W 5S5</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <button
                onClick={onOpenOrderModal}
                className="px-8 py-4 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-base rounded-xl shadow-lg shadow-[#E50914]/25 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-3 transform active:scale-95"
                id="hero-order-cta"
              >
                <span>ORDER PICKUP / DELIVERY</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onScrollToMenu}
                className="px-8 py-4 bg-white hover:bg-gray-50 text-[#212529] border-2 border-gray-200 hover:border-gray-900 font-bold text-base rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                id="hero-view-menu-cta"
              >
                <span>EXPLORE MENU</span>
              </button>
            </div>

            {/* Delivery Partner Logos */}
            <div className="pt-4 flex items-center gap-4 text-xs text-gray-500 font-bold uppercase tracking-wider">
              <span>AVAILABLE ON:</span>
              <div className="flex items-center gap-3 opacity-80">
                <span className="px-2.5 py-1 bg-black text-white rounded text-[10px] font-black">UBER EATS</span>
                <span className="px-2.5 py-1 bg-red-600 text-white rounded text-[10px] font-black">DOORDASH</span>
                <span className="px-2.5 py-1 bg-red-500 text-white rounded text-[10px] font-black">SKIP THE DISHES</span>
              </div>
            </div>

          </div>

          {/* Right Visual Column - Hero Food Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Background Decorative Card Ring */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FFB300]/20 to-[#E50914]/10 rounded-3xl transform rotate-3 scale-105" />

            {/* Main Image Container Card */}
            <div className="relative z-10 w-full bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.08)] group overflow-hidden">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={heroBurgerImg}
                  alt="Original Smash Pit Burger with crispy edges"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Highlight Badge */}
                <div className="absolute top-3 left-3 bg-[#E50914] text-white px-3 py-1.5 rounded-lg font-display text-lg tracking-wider font-bold shadow-md">
                  DOUBLE BIG SMASH • $12.99
                </div>

                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-900 shadow-md flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  <span>Smashed Fresh to Order</span>
                </div>
              </div>

              {/* Sub-card detail banner */}
              <div className="mt-3 p-3 bg-[#FAF9F6] rounded-xl border border-gray-200/80 flex items-center justify-between text-xs font-bold text-gray-800">
                <div className="flex items-center gap-2">
                  <span className="text-[#E50914] font-black text-sm">#1</span>
                  <span>Smash Burger in Etobicoke</span>
                </div>
                <span className="text-[#FFB300] font-black">100% CANADIAN BEEF</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
