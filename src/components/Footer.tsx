import React from 'react';
import { Utensils, MapPin, Phone, ShieldCheck, Heart, Instagram, Facebook } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#212529] text-white pt-12 pb-8 border-t-4 border-[#E50914]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-gray-800">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#E50914] text-white flex items-center justify-center shadow-md">
                <Utensils className="w-6 h-6 text-[#FFB300]" />
              </div>
              <Logo size="lg" pitTextColor="text-white" />
            </div>

            <p className="text-gray-400 text-sm max-w-sm font-medium leading-relaxed">
              Etobicoke’s destination for crispy-laced 100% Halal smash burgers, twice-dredged buttermilk fried chicken, and authentic Quebec curds poutines.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/40 border border-emerald-700 text-emerald-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% HALAL CERTIFIED</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="font-display text-xl font-bold tracking-wider text-[#FFB300]">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-semibold">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Smash Burger Menu</a>
              </li>
              <li>
                <a href="#popular-pairs" className="hover:text-white transition-colors">Popular Pairs & Combos</a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition-colors">Our Story & Quality</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Location & Operating Hours</a>
              </li>
            </ul>
          </div>

          {/* Location & Contact Column */}
          <div className="space-y-3">
            <h4 className="font-display text-xl font-bold tracking-wider text-[#FFB300]">CONTACT & LOCATION</h4>
            <div className="space-y-2 text-xs sm:text-sm text-gray-400 font-medium">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <span>52 Carrier Dr, Unit 1, Etobicoke, ON M9W 5S5</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                <span>(416) 213-1834</span>
              </div>
              <div className="text-xs text-emerald-400 font-bold pt-1">
                Open Daily: 11:30 AM – 11:00 PM (Late Fri/Sat 1 AM)
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium gap-4">
          <div>
            © {new Date().getFullYear()} Smash Pit Etobicoke. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Crafted with passion for smash burger lovers in Toronto & Etobicoke.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
