import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, Flame, Award } from 'lucide-react';

interface SmashFortuneProps {
  onApplyPromoCode?: (code: string) => void;
}

const FORTUNES = [
  {
    fortune: "Your future is looking extra crispy. May your lace edges always sizzle!",
    code: "CRISPY10",
    discount: "10% OFF Next Order",
  },
  {
    fortune: "A double smash burger is in your immediate future. Cheese melted to perfection!",
    code: "DOUBLELOVE",
    discount: "Free Upgrade to Double",
  },
  {
    fortune: "Good fortune flows like house-made garlic aioli and rich brown gravy.",
    code: "SMASH10",
    discount: "10% OFF Total Cart",
  },
  {
    fortune: "You will achieve great happiness in every bite of twice-dredged chicken.",
    code: "SPICYPIT",
    discount: "$2.00 OFF Any Chicken Combo",
  },
  {
    fortune: "Poutine wisdom: The squeakier the St-Alberts cheese curd, the brighter your day.",
    code: "ETOBICOKE",
    discount: "10% OFF Poutines",
  },
  {
    fortune: "Smash Pit Boss says: Fortune favors those who ask for extra caramelized onions!",
    code: "PITBOSS15",
    discount: "15% OFF VIP Pass",
  },
];

export const SmashFortune: React.FC<SmashFortuneProps> = ({ onApplyPromoCode }) => {
  const [isCracked, setIsCracked] = useState(false);
  const [isSmashing, setIsSmashing] = useState(false);
  const [currentFortuneIndex, setCurrentFortuneIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleSmash = () => {
    if (isSmashing) return;
    setIsSmashing(true);
    setCopied(false);
    setApplied(false);

    // Pick a new random fortune
    const nextIdx = Math.floor(Math.random() * FORTUNES.length);
    setCurrentFortuneIndex(nextIdx);

    setTimeout(() => {
      setIsSmashing(false);
      setIsCracked(true);
    }, 600);
  };

  const handleReset = () => {
    setIsCracked(false);
    setCopied(false);
    setApplied(false);
  };

  const activeFortune = FORTUNES[currentFortuneIndex];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeFortune.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyCode = () => {
    if (onApplyPromoCode) {
      onApplyPromoCode(activeFortune.code);
      setApplied(true);
    }
  };

  return (
    <div className="my-10 p-6 sm:p-8 bg-gradient-to-br from-[#1E2022] via-[#212529] to-[#2B1B1C] rounded-2xl border-2 border-[#E50914]/40 text-white shadow-xl relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#E50914]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#FFB300]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto text-center space-y-6 relative z-10">
        
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFB300]/20 border border-[#FFB300]/40 rounded-full text-[#FFB300] text-xs font-black uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE PIT ORACLE</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
            SMASH FOR FORTUNE & PROMO CODES
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">
            Tap the button below to smash open a golden burger and reveal your culinary destiny!
          </p>
        </div>

        {/* Smash Stage Container */}
        <div className="py-4 flex flex-col items-center justify-center">
          {!isCracked ? (
            <div className="flex flex-col items-center gap-6">
              
              {/* Uncracked Burger Graphic */}
              <div
                className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-[#FFB300] to-[#D97706] p-1 border-4 border-amber-300 shadow-[0_0_25px_rgba(255,179,0,0.4)] flex items-center justify-center cursor-pointer select-none transition-transform ${
                  isSmashing ? 'animate-bounce scale-110 rotate-6' : 'hover:scale-105'
                }`}
                onClick={handleSmash}
              >
                <div className="text-5xl sm:text-7xl leading-none select-none">
                  🍔
                </div>
                <div className="absolute -bottom-2 px-3 py-0.5 bg-[#E50914] text-white text-[10px] font-black rounded-full uppercase tracking-wider shadow-md">
                  TOUCH TO SMASH
                </div>
              </div>

              {/* Smash CTA Button */}
              <button
                onClick={handleSmash}
                disabled={isSmashing}
                aria-label="Smash for fortune"
                className="px-8 py-3.5 bg-[#E50914] hover:bg-[#c70712] text-white font-black text-sm tracking-widest uppercase rounded-xl shadow-lg shadow-[#E50914]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                id="smash-fortune-btn"
              >
                <span>🔨 {isSmashing ? 'SMASHING...' : 'SMASH FOR FORTUNE'}</span>
              </button>
            </div>
          ) : (
            /* Cracked Open Fortune View */
            <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl space-y-4 animate-in fade-in zoom-in-95 duration-300 text-center">
              
              <div className="flex items-center justify-center gap-2 text-[#FFB300] font-black text-sm uppercase tracking-wider">
                <Award className="w-5 h-5 text-[#FFB300]" />
                <span>YOUR PIT FORTUNE REVEALED</span>
              </div>

              <blockquote className="text-lg sm:text-xl font-display font-bold italic text-amber-100 leading-snug px-2">
                "{activeFortune.fortune}"
              </blockquote>

              {/* Revealed Promo Code Box */}
              <div className="p-4 bg-white/95 rounded-xl text-gray-950 space-y-2 border-2 border-amber-400 shadow-md">
                <div className="text-xs font-extrabold uppercase text-gray-500 tracking-wider">
                  Unlocked Promo Code • {activeFortune.discount}
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-[#E50914] tracking-widest">
                  {activeFortune.code}
                </div>

                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    onClick={handleCopyCode}
                    aria-label="Copy promo code to clipboard"
                    className="px-3.5 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'COPIED!' : 'COPY CODE'}</span>
                  </button>

                  {onApplyPromoCode && (
                    <button
                      onClick={handleApplyCode}
                      aria-label="Apply promo code to order"
                      className="px-3.5 py-1.5 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FFB300]" />
                      <span>{applied ? 'APPLIED TO CART!' : 'APPLY TO CART'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Reset Action */}
              <button
                onClick={handleReset}
                aria-label="Smash another fortune"
                className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white font-bold pt-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Smash Again For Another Fortune</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
