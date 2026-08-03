import React from 'react';
import { MenuItem } from '../types';
import { Flame, Star, Plus, CheckCircle2, Sparkles, Utensils } from 'lucide-react';
import heroBurgerImg from '../assets/images/smash_burger_hero_1785746904576.jpg';
import jerkPoutineImg from '../assets/images/jerk_poutine_1785746935865.jpg';
import chickenSandwichImg from '../assets/images/chicken_sandwich_1785746921510.jpg';

interface PopularPairsProps {
  onAddBundle: (name: string, price: number, description: string, image: string) => void;
}

export const PopularPairs: React.FC<PopularPairsProps> = ({ onAddBundle }) => {
  const bundles = [
    {
      id: 'pair-classic',
      name: 'The Classic Smash Pair',
      badge: 'Most Popular Combo',
      price: 12.00,
      originalPrice: 14.50,
      description: 'Original Single Smash Burger + Hot Salted Fresh-Cut Fries + Canned Coca-Cola.',
      image: heroBurgerImg,
      items: ['Original Smash Burger', 'Fresh-Cut Salted Fries', 'Ice Cold Canned Soda'],
    },
    {
      id: 'pair-jerk-smash',
      name: 'The Etobicoke Power Pair',
      badge: 'Local Legend',
      price: 25.99,
      originalPrice: 29.98,
      description: 'Big Double Smash Burger + Spicy Jerk Chicken Poutine + Mexican Glass Bottle Coke.',
      image: jerkPoutineImg,
      items: ['Big Double Smash Burger', 'Full Jerk Chicken Poutine', 'Mexican Glass Bottle Coke'],
    },
    {
      id: 'pair-chicken-shake',
      name: 'Buffalo Chicken & Shake Deal',
      badge: 'Sweet & Spicy',
      price: 17.99,
      originalPrice: 20.48,
      description: 'Buffalo Fried Chicken Sandwich + Fresh-Cut Fries + Hand-Spun Oreo Shake.',
      image: chickenSandwichImg,
      items: ['Buffalo Fried Chicken Sandwich', 'Fresh-Cut Fries', 'Hand-Spun Oreo Shake'],
    },
  ];

  return (
    <section id="popular-pairs" className="py-16 bg-white border-y border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFB300]/15 border border-[#FFB300]/30 text-amber-900 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4 text-[#FFB300]" />
            <span>SAVE MORE WITH CURATED COMBOS</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#212529] tracking-tight">
            POPULAR PIT PAIRS & COMBOS
          </h2>
          <p className="text-gray-600 font-medium text-base mt-2">
            The perfect pairing for every craving — bundled at a special discounted price!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundles.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-[#FAF9F6] rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 relative group"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-gray-100">
                  <img
                    src={bundle.image}
                    alt={bundle.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#E50914] text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm">
                    {bundle.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white text-[#212529] font-display text-2xl font-black px-3 py-1 rounded-lg shadow-md border border-gray-200 flex items-center gap-2">
                    <span className="text-[#E50914]">${bundle.price.toFixed(2)}</span>
                    <span className="text-xs font-bold text-gray-400 line-through">
                      ${bundle.originalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#212529] mb-2">{bundle.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{bundle.description}</p>

                <div className="space-y-1.5 mb-6 bg-white p-3.5 rounded-xl border border-gray-200/80">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Includes:
                  </div>
                  {bundle.items.map((itemStr, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-gray-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                      <span>{itemStr}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onAddBundle(bundle.name, bundle.price, bundle.description, bundle.image)}
                className="w-full py-3 bg-[#212529] hover:bg-[#E50914] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 group-hover:bg-[#E50914]"
                id={`add-bundle-btn-${bundle.id}`}
              >
                <Plus className="w-4 h-4" />
                <span>ADD BUNDLE TO ORDER</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
