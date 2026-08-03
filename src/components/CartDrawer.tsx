import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage (e.g. 0.1)
  const [promoMessage, setPromoMessage] = useState<{ text: string; error: boolean } | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const discountedSubtotal = subtotal - discountAmount;
  const hst = discountedSubtotal * 0.13; // Ontario 13% HST
  const grandTotal = discountedSubtotal + hst;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'SMASH10' || cleanCode === 'HALAL10' || cleanCode === 'ETOBICOKE') {
      setAppliedDiscount(0.1);
      setPromoMessage({ text: 'Promo code applied! 10% OFF', error: false });
    } else {
      setAppliedDiscount(0);
      setPromoMessage({ text: 'Invalid promo code. Try "SMASH10"', error: true });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-gray-200">
          
          {/* Header */}
          <div className="p-6 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E50914]" />
              <h2 className="font-display text-2xl font-black text-[#212529]">YOUR SMASH ORDER</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E50914] text-white text-xs font-bold">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
              id="close-cart-drawer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 text-gray-500 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-gray-400" />
                </div>
                <p className="font-bold text-gray-800 text-lg">Your order is empty</p>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Add some crispy smash burgers or loaded jerk poutine from our menu!
                </p>
                <button
                  onClick={onClose}
                  aria-label="Explore menu items"
                  className="mt-2 px-6 py-2.5 bg-[#E50914] text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              cartItems.map((cartItem) => (
                <div
                  key={cartItem.id}
                  className="p-3.5 bg-[#FAF9F6] rounded-xl border border-gray-200 flex items-start gap-3 relative group"
                >
                  {/* Thumbnail */}
                  <img
                    src={cartItem.item.image}
                    alt={cartItem.item.name}
                    loading="lazy"
                    className="w-16 h-16 rounded-lg object-cover bg-gray-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-display text-lg font-bold text-gray-900 leading-tight truncate">
                        {cartItem.item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(cartItem.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                        title="Remove item"
                        aria-label={`Remove ${cartItem.item.name} from cart`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-gray-500 font-medium mt-0.5 space-y-0.5">
                      {cartItem.customization?.pattyCount && (
                        <div>Patty: <span className="capitalize text-gray-800 font-semibold">{cartItem.customization.pattyCount}</span></div>
                      )}
                      {cartItem.customization?.addHalalBacon && (
                        <div>+ Crispy Halal Strips</div>
                      )}
                      {cartItem.customization?.comboDrink && (
                        <div>Combo Drink: <span className="text-gray-800 font-semibold">{cartItem.customization.comboDrink}</span></div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200/80">
                      {/* Price */}
                      <span className="font-display font-bold text-base text-[#E50914]">
                        ${(cartItem.price * cartItem.quantity).toFixed(2)}
                      </span>

                      {/* Quantity buttons */}
                      <div className="flex items-center gap-1.5 bg-white border border-gray-300 rounded-lg p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity - 1)}
                          className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 text-gray-700 font-bold cursor-pointer"
                          aria-label={`Decrease quantity of ${cartItem.item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{cartItem.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity + 1)}
                          className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 text-gray-700 font-bold cursor-pointer"
                          aria-label={`Increase quantity of ${cartItem.item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Calculation */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-4">
              
              {/* Promo code form */}
              <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Promo code (e.g. SMASH10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-gray-900 hover:bg-black text-white font-bold text-xs rounded-xl"
                >
                  Apply
                </button>
              </form>
              {promoMessage && (
                <div className={`text-xs font-bold ${promoMessage.error ? 'text-red-600' : 'text-emerald-700'}`}>
                  {promoMessage.text}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 font-medium pt-2 border-t border-gray-200">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount (10% OFF)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Ontario HST (13%)</span>
                  <span>${hst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-display font-black text-gray-900 pt-2 border-t border-gray-300">
                  <span>TOTAL ESTIMATE</span>
                  <span className="text-[#E50914] text-xl">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Proceed Button */}
              <button
                onClick={onProceedToCheckout}
                className="w-full py-3.5 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-sm tracking-wide rounded-xl shadow-lg shadow-[#E50914]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
                id="proceed-to-checkout-btn"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
