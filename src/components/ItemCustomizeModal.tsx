import React, { useState } from 'react';
import { MenuItem, CustomizationOptions } from '../types';
import { X, Flame, Plus, Minus, Check, ShieldCheck, Sparkles } from 'lucide-react';

interface ItemCustomizeModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (item: MenuItem, customization: CustomizationOptions, finalPrice: number, quantity: number) => void;
}

export const ItemCustomizeModal: React.FC<ItemCustomizeModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [pattyCount, setPattyCount] = useState<'single' | 'double' | 'triple'>('single');
  const [cheese, setCheese] = useState(true);
  const [extraSauce, setExtraSauce] = useState(false);
  const [addHalalBacon, setAddHalalBacon] = useState(false);
  const [caramelizedOnions, setCaramelizedOnions] = useState(true);
  const [selectedSauce, setSelectedSauce] = useState('Signature House Smash Sauce');
  const [comboUpgrade, setComboUpgrade] = useState(false);
  const [selectedDrink, setSelectedDrink] = useState('Canned Coca-Cola');
  const [notes, setNotes] = useState('');

  // Calculate dynamic price based on options
  const calculatePrice = () => {
    let price = item.price;
    if (item.category === 'smash-burgers') {
      if (pattyCount === 'double') price += 3.5;
      if (pattyCount === 'triple') price += 6.5;
    }
    if (extraSauce) price += 0.99;
    if (addHalalBacon) price += 2.49;
    if (comboUpgrade) price += 3.99;
    return price;
  };

  const currentUnitPrice = calculatePrice();
  const totalPrice = currentUnitPrice * quantity;

  const handleAdd = () => {
    const customization: CustomizationOptions = {
      pattyCount: item.category === 'smash-burgers' ? pattyCount : undefined,
      cheese,
      extraSauce,
      addHalalBacon,
      caramelizedOnions,
      comboDrink: comboUpgrade ? selectedDrink : undefined,
      notes,
    };
    onAddToCart(item, customization, currentUnitPrice, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden shrink-0">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-gray-800 rounded-full shadow-md transition-all cursor-pointer"
            id="close-customize-modal"
            aria-label="Close customization modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="absolute bottom-3 left-3 bg-[#E50914] text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Halal Certified
          </div>
        </div>

        {/* Modal Body Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-black text-[#212529]">{item.name}</h2>
              <span className="font-display text-2xl font-bold text-[#E50914]">
                ${currentUnitPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-gray-600 text-sm mt-1">{item.description}</p>
          </div>

          {/* Smash Burger Patty Options */}
          {item.category === 'smash-burgers' && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-700 tracking-wider flex items-center gap-1">
                <span>Select Patty Size</span>
                <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'single', label: 'Single Patty', extra: 'Included' },
                  { id: 'double', label: 'Double Patty', extra: '+$3.50' },
                  { id: 'triple', label: 'Triple Patty', extra: '+$6.50' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPattyCount(p.id as any)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      pattyCount === p.id
                        ? 'border-[#E50914] bg-red-50/50 ring-2 ring-[#E50914]/20 text-[#E50914] font-bold'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700 font-medium'
                    }`}
                  >
                    <div className="text-xs">{p.label}</div>
                    <div className="text-[11px] text-gray-500 font-semibold mt-0.5">{p.extra}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom Topping Toggles */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase text-gray-700 tracking-wider">
              Add-ons & Toppings
            </label>
            
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
                <span className="text-sm font-semibold text-gray-800">Extra House Smash Sauce</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500">+$0.99</span>
                  <input
                    type="checkbox"
                    checked={extraSauce}
                    onChange={(e) => setExtraSauce(e.target.checked)}
                    className="w-4 h-4 text-[#E50914] rounded focus:ring-[#E50914]"
                  />
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
                <span className="text-sm font-semibold text-gray-800">Crispy Halal Strips</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500">+$2.49</span>
                  <input
                    type="checkbox"
                    checked={addHalalBacon}
                    onChange={(e) => setAddHalalBacon(e.target.checked)}
                    className="w-4 h-4 text-[#E50914] rounded focus:ring-[#E50914]"
                  />
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
                <span className="text-sm font-semibold text-gray-800">Caramelized Onions</span>
                <input
                  type="checkbox"
                  checked={caramelizedOnions}
                  onChange={(e) => setCaramelizedOnions(e.target.checked)}
                  className="w-4 h-4 text-[#E50914] rounded focus:ring-[#E50914]"
                />
              </label>
            </div>
          </div>

          {/* Make it a Combo option */}
          <div className="p-4 bg-amber-50/80 rounded-xl border border-amber-200 space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFB300]" />
                <div>
                  <span className="text-sm font-bold text-gray-900 block">Make it a Pit Combo!</span>
                  <span className="text-xs text-gray-600">Adds Fresh-Cut Fries & Drink</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#E50914]">+$3.99</span>
                <input
                  type="checkbox"
                  checked={comboUpgrade}
                  onChange={(e) => setComboUpgrade(e.target.checked)}
                  className="w-5 h-5 text-[#E50914] rounded focus:ring-[#E50914]"
                />
              </div>
            </label>

            {comboUpgrade && (
              <div className="pt-2 border-t border-amber-200/60">
                <label className="text-xs font-bold text-gray-700 block mb-1">Select Combo Drink:</label>
                <select
                  value={selectedDrink}
                  onChange={(e) => setSelectedDrink(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:border-[#E50914]"
                >
                  <option value="Canned Coca-Cola">Canned Coca-Cola</option>
                  <option value="Canned Sprite">Canned Sprite</option>
                  <option value="Canned Ginger Ale">Canned Ginger Ale</option>
                  <option value="Diet Coke">Diet Coke</option>
                  <option value="Nestea Iced Tea">Nestea Iced Tea</option>
                  <option value="Bottle Water">Bottle Water</option>
                </select>
              </div>
            )}
          </div>

          {/* Special Instructions */}
          <div>
            <label className="text-xs font-bold uppercase text-gray-700 tracking-wider block mb-1">
              Special Instructions
            </label>
            <input
              type="text"
              placeholder="e.g. Extra sauce on side, no pickles..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914]"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-4 shrink-0">
          {/* Quantity Selector */}
          <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-700 font-bold cursor-pointer"
              aria-label="Decrease item quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-bold text-sm text-gray-900">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-700 font-bold cursor-pointer"
              aria-label="Increase item quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Confirm Add Button */}
          <button
            onClick={handleAdd}
            className="flex-1 py-3 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-sm tracking-wide rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            id="confirm-add-to-cart-btn"
          >
            <span>ADD TO ORDER • ${totalPrice.toFixed(2)}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
