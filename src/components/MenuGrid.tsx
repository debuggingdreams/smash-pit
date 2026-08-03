import React, { useState, useMemo } from 'react';
import { MenuItem, Category } from '../types';
import { MENU_ITEMS } from '../data/menu';
import { Search, Flame, Plus, Sparkles, Check, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import { PitLevelSelector, PitLevel } from './PitLevelSelector';
import { SecretCodeInput } from './SecretCodeInput';

interface MenuGridProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  menuItemsList?: MenuItem[];
  onUnlockSecretItem?: (item: MenuItem, code: string) => void;
  onApplyPromoCode?: (code: string) => void;
}

export const MenuGrid: React.FC<MenuGridProps> = ({
  onSelectItem,
  onQuickAdd,
  menuItemsList = MENU_ITEMS,
  onUnlockSecretItem,
  onApplyPromoCode,
}) => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedPitLevel, setSelectedPitLevel] = useState<PitLevel>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'smash-burgers', label: 'Smash Burgers' },
    { id: 'fried-chicken', label: 'Fried Chicken' },
    { id: 'poutines', label: 'Loaded Poutines' },
    { id: 'combos', label: 'Combos & Meals' },
    { id: 'drinks-shakes', label: 'Drinks & Shakes' },
  ];

  const filteredItems = useMemo(() => {
    return menuItemsList.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const itemLevel = item.spiceLevel !== undefined ? item.spiceLevel : 0;
      const matchesPitLevel = selectedPitLevel === 0 || itemLevel === selectedPitLevel;

      return matchesCategory && matchesSearch && matchesPitLevel;
    });
  }, [activeCategory, searchQuery, selectedPitLevel, menuItemsList]);

  const handleQuickAddClick = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onQuickAdd(item);
    
    // Quick feedback pulse
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1200);
  };

  const renderSpiceIndicator = (level?: number) => {
    if (level === undefined) return null;
    if (level === 0) {
      return (
        <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">
          Level 1: Classic
        </span>
      );
    }
    if (level === 1) {
      return (
        <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-300">
          <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
          <span>Pit Level 1: Classic</span>
        </div>
      );
    }
    if (level === 2) {
      return (
        <div className="flex items-center gap-1 text-[11px] font-extrabold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-300">
          <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-500" />
          <span>Pit Level 2: Smoky Fire</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 text-[11px] font-extrabold text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-300 animate-pulse">
        <Flame className="w-3.5 h-3.5 text-[#E50914] fill-[#E50914]" />
        <span>Pit Level 3: Inferno</span>
      </div>
    );
  };

  return (
    <section id="menu" className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#E50914] font-bold text-sm tracking-widest uppercase mb-1">
              <Sparkles className="w-4 h-4 text-[#FFB300]" />
              <span>HAND-SMASHED FRESH TO ORDER</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-black text-[#212529] tracking-tight">
              THE SMASH PIT MENU
            </h2>
            <p className="text-gray-600 font-medium text-sm sm:text-base mt-1">
              All beef 100% Halal certified chuck-brisket blend • Fresh never frozen
            </p>
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search burgers, poutines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-all shadow-sm"
              id="menu-search-input"
              aria-label="Search menu items"
            />
          </div>
        </div>

        {/* Feature B: Pit Level Flavor Selector */}
        <PitLevelSelector
          selectedLevel={selectedPitLevel}
          onSelectLevel={(lvl) => setSelectedPitLevel(lvl)}
        />

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none border-b border-gray-200/80">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-label={`Filter category ${cat.label}`}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#E50914] text-white shadow-md shadow-[#E50914]/20 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
                id={`category-tab-${cat.id}`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
            <p className="text-gray-500 font-bold text-lg">
              No menu items found matching search or Pit Level filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setSelectedPitLevel(0);
              }}
              aria-label="Reset all search filters"
              className="mt-4 px-5 py-2.5 bg-[#E50914] text-white font-bold text-sm rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => {
              const isAdded = addedItemIds[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="group bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1 relative"
                  id={`menu-card-${item.id}`}
                >
                  {/* Card Header & Image */}
                  <div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />

                      {/* Tag Overlay Badges */}
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                        {item.popular && (
                          <span className="px-2.5 py-1 bg-[#E50914] text-white text-[11px] font-black uppercase tracking-wider rounded-md shadow-sm">
                            Popular
                          </span>
                        )}
                        {item.halal && (
                          <span className="px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-black uppercase tracking-wider rounded-md shadow-sm">
                            100% Halal
                          </span>
                        )}
                      </div>

                      {/* Price Badge */}
                      <div className="absolute bottom-2.5 right-2.5 bg-[#FFB300] text-gray-950 font-display text-xl tracking-wider font-extrabold px-3 py-1 rounded-lg shadow-md border border-amber-300">
                        ${item.price.toFixed(2)}
                      </div>
                    </div>

                    {/* Title & Spice Indicator */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display text-2xl font-bold text-[#212529] group-hover:text-[#E50914] transition-colors leading-tight">
                        {item.name}
                      </h3>
                    </div>

                    <div className="mb-2">
                      {renderSpiceIndicator(item.spiceLevel)}
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm font-normal line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Action Footer */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div className="text-xs font-semibold text-gray-500">
                      {item.calories ? item.calories : 'Fresh daily'}
                    </div>

                    <div className="flex items-center gap-2">
                      {item.allowCustomization && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectItem(item);
                          }}
                          aria-label={`Customize ${item.name}`}
                          className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                          title="Customize burger toppings"
                        >
                          Customize
                        </button>
                      )}

                      <button
                        onClick={(e) => handleQuickAddClick(e, item)}
                        aria-label={`Add ${item.name} to order`}
                        className={`px-4 py-2 rounded-xl font-bold text-xs tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#E50914] hover:bg-[#c70712] text-white shadow-md shadow-[#E50914]/20'
                        }`}
                        id={`add-to-order-btn-${item.id}`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>ADDED!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>+ ADD TO ORDER</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Feature C: Secret Pit Code Input Widget */}
        {onUnlockSecretItem && (
          <div className="pt-6">
            <SecretCodeInput onUnlockSecretItem={onUnlockSecretItem} />
          </div>
        )}

      </div>
    </section>
  );
};

