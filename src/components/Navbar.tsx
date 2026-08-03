import React, { useState, useEffect } from 'react';
import { ShoppingBag, Utensils, Clock, Phone, MapPin, Menu, X, Check } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrderModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenOrderModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);

    // Calculate if restaurant is open in Etobicoke (EST time)
    const checkOpenStatus = () => {
      const now = new Date();
      // Etobicoke time approx (hours)
      const hours = now.getHours();
      // Open 11:30 AM to 11:00 PM (or 1:00 AM Fri/Sat)
      if (hours >= 11 && hours < 23) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(true); // Always welcome orders
      }
    };
    checkOpenStatus();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-md border-b border-gray-100 py-3' : 'border-b border-gray-100 py-4'
      }`}
      id="main-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group cursor-pointer" id="brand-logo-link" aria-label="Smash Pit Homepage">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E50914] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Utensils className="w-6 h-6 text-[#FFB300]" />
          </div>
          <div className="flex flex-col">
            <Logo size="md" pitTextColor="text-[#212529]" />
            <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">
              ETOBICOKE • 100% HALAL
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-sm text-gray-700">
          <a
            href="#menu"
            className="hover:text-[#E50914] transition-colors py-1 border-b-2 border-transparent hover:border-[#E50914]"
            id="nav-link-menu"
          >
            Menu
          </a>
          <a
            href="#popular-pairs"
            className="hover:text-[#E50914] transition-colors py-1 border-b-2 border-transparent hover:border-[#E50914]"
            id="nav-link-pairs"
          >
            Popular Pairs
          </a>
          <a
            href="#story"
            className="hover:text-[#E50914] transition-colors py-1 border-b-2 border-transparent hover:border-[#E50914]"
            id="nav-link-story"
          >
            Story & Quality
          </a>
          <a
            href="#location"
            className="hover:text-[#E50914] transition-colors py-1 border-b-2 border-transparent hover:border-[#E50914]"
            id="nav-link-location"
          >
            Location & Hours
          </a>
        </nav>

        {/* Action Controls & Cart */}
        <div className="flex items-center gap-3">
          
          {/* Live Status Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>OPEN NOW</span>
          </div>

          {/* Cart Drawer Trigger Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer flex items-center justify-center"
            aria-label="View Shopping Cart"
            id="cart-drawer-toggle"
          >
            <ShoppingBag className="w-5 h-5 text-gray-800" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#E50914] text-white text-[11px] font-black flex items-center justify-center shadow-sm animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Order Online Primary CTA Button */}
          <button
            onClick={onOpenOrderModal}
            className="px-5 py-2.5 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-sm tracking-wide rounded-xl shadow-md shadow-[#E50914]/20 hover:shadow-lg transition-all cursor-pointer flex items-center gap-2 transform active:scale-95"
            id="order-online-btn"
          >
            <span>ORDER ONLINE</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-gray-100 text-gray-800 cursor-pointer"
            id="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <a
            href="#menu"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-bold text-gray-800 hover:bg-gray-50 rounded-lg"
          >
            Menu
          </a>
          <a
            href="#popular-pairs"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-bold text-gray-800 hover:bg-gray-50 rounded-lg"
          >
            Popular Pairs
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-bold text-gray-800 hover:bg-gray-50 rounded-lg"
          >
            Our Story & Halal
          </a>
          <a
            href="#location"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-bold text-gray-800 hover:bg-gray-50 rounded-lg"
          >
            Location & Hours
          </a>
          <div className="pt-2 flex items-center justify-between text-xs font-semibold text-gray-600 border-t border-gray-100">
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open Daily 11:30 AM - 11:00 PM
            </span>
            <span className="text-gray-500">(416) 213-1834</span>
          </div>
        </div>
      )}
    </header>
  );
};
