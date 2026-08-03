import React, { useState, useEffect } from 'react';
import { MenuItem, CartItem, CustomizationOptions } from './types';
import { MENU_ITEMS } from './data/menu';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuGrid } from './components/MenuGrid';
import { ItemCustomizeModal } from './components/ItemCustomizeModal';
import { PopularPairs } from './components/PopularPairs';
import { SmashFortune } from './components/SmashFortune';
import { StorySection } from './components/StorySection';
import { LocationHours } from './components/LocationHours';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [menuItemsList, setMenuItemsList] = useState<MenuItem[]>(MENU_ITEMS);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('smashpit_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Sync cart items to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('smashpit_cart', JSON.stringify(cartItems));
    } catch (err) {
      console.error('Failed to save cart to localStorage', err);
    }
  }, [cartItems]);

  // Cart total count calculation
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Quick Add Item to Cart
  const handleQuickAdd = (item: MenuItem) => {
    const existingIndex = cartItems.findIndex(
      (ci) => ci.menuItemId === item.id && !ci.customization
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newCartItem: CartItem = {
        id: 'cart-' + Date.now() + '-' + Math.random(),
        menuItemId: item.id,
        item,
        quantity: 1,
        price: item.price,
      };
      setCartItems((prev) => [...prev, newCartItem]);
    }
  };

  // Add customized item from modal
  const handleAddCustomizedItem = (
    item: MenuItem,
    customization: CustomizationOptions,
    unitPrice: number,
    quantity: number
  ) => {
    const newCartItem: CartItem = {
      id: 'cart-' + Date.now() + '-' + Math.random(),
      menuItemId: item.id,
      item,
      quantity,
      price: unitPrice,
      customization,
    };
    setCartItems((prev) => [...prev, newCartItem]);
  };

  // Add curated bundle pair
  const handleAddBundle = (name: string, price: number, description: string, image: string) => {
    const bundleMenuItem: MenuItem = {
      id: 'bundle-' + Date.now(),
      name,
      category: 'combos',
      price,
      description,
      image,
      halal: true,
      popular: true,
    };

    const newCartItem: CartItem = {
      id: 'cart-' + Date.now(),
      menuItemId: bundleMenuItem.id,
      item: bundleMenuItem,
      quantity: 1,
      price,
    };

    setCartItems((prev) => [...prev, newCartItem]);
    setIsCartOpen(true);
  };

  const handleUnlockSecretItem = (secretItem: MenuItem) => {
    setMenuItemsList((prev) => {
      if (prev.some((i) => i.id === secretItem.id)) return prev;
      return [secretItem, ...prev];
    });
    handleQuickAdd(secretItem);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveCartItem(cartItemId);
    } else {
      setCartItems((prev) =>
        prev.map((ci) => (ci.id === cartItemId ? { ...ci, quantity: newQuantity } : ci))
      );
    }
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.id !== cartItemId));
  };

  const handleScrollToMenu = () => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] font-sans text-[#212529]">
      
      {/* Mandatory Intro Signboard Flicker Animation */}
      {showIntro && (
        <IntroSplash onComplete={() => setShowIntro(false)} />
      )}

      {/* Main App Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrderModal={() => setIsCheckoutOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        <Hero
          onScrollToMenu={handleScrollToMenu}
          onOpenOrderModal={() => setIsCheckoutOpen(true)}
        />

        <MenuGrid
          menuItemsList={menuItemsList}
          onSelectItem={(item) => setSelectedItem(item)}
          onQuickAdd={handleQuickAdd}
          onUnlockSecretItem={handleUnlockSecretItem}
        />

        {/* Feature A: Smash Fortune / Pit Oracle */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmashFortune
            onApplyPromoCode={(code) => {
              setIsCartOpen(true);
            }}
          />
        </div>

        <PopularPairs onAddBundle={handleAddBundle} />

        <StorySection />

        <LocationHours />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      {selectedItem && (
        <ItemCustomizeModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={handleAddCustomizedItem}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
