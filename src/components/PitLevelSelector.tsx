import React from 'react';
import { Flame, Shield, Sparkles } from 'lucide-react';

export type PitLevel = 0 | 1 | 2 | 3;

interface PitLevelSelectorProps {
  selectedLevel: PitLevel;
  onSelectLevel: (level: PitLevel) => void;
}

export const PIT_LEVELS: {
  level: PitLevel;
  name: string;
  badge: string;
  description: string;
  flames: number;
  color: string;
  bgColor: string;
  borderColor: string;
}[] = [
  {
    level: 0,
    name: 'All Pit Levels',
    badge: 'Full Menu',
    description: 'Show all items from mild to inferno heat.',
    flames: 0,
    color: 'text-gray-800',
    bgColor: 'bg-white',
    borderColor: 'border-gray-300',
  },
  {
    level: 1,
    name: 'Level 1: Classic Smash',
    badge: 'Mellow & Savory',
    description: 'Crispy lace patties, melted cheese, signature house sauce.',
    flames: 1,
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
  },
  {
    level: 2,
    name: 'Level 2: Smoky Fire',
    badge: 'Medium Heat',
    description: 'Tangy buffalo drizzle, jalapeno slices, jerk spices.',
    flames: 2,
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-300',
  },
  {
    level: 3,
    name: 'Level 3: Inferno Pit',
    badge: 'Extra Fiery',
    description: 'Nashville hot spice oil, fiery peppers, max heat intensity.',
    flames: 3,
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-400',
  },
];

export const PitLevelSelector: React.FC<PitLevelSelectorProps> = ({
  selectedLevel,
  onSelectLevel,
}) => {
  return (
    <div className="mb-8 p-4 sm:p-5 bg-white rounded-2xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#E50914] text-white">
            <Flame className="w-4 h-4 text-[#FFB300] fill-[#FFB300]" />
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-gray-900 leading-tight">
              PIT LEVEL FLAVOR SELECTOR
            </h4>
            <p className="text-xs text-gray-500 font-medium">
              Filter menu items by spice and heat intensity
            </p>
          </div>
        </div>

        {selectedLevel !== 0 && (
          <button
            onClick={() => onSelectLevel(0)}
            aria-label="Clear pit level filter"
            className="text-xs text-[#E50914] font-bold hover:underline cursor-pointer"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Selector Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PIT_LEVELS.map((item) => {
          const isSelected = selectedLevel === item.level;
          return (
            <button
              key={item.level}
              onClick={() => onSelectLevel(item.level)}
              aria-label={`Select ${item.name}`}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-[#E50914] ring-2 ring-[#E50914]/20 shadow-sm bg-red-50/60'
                  : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-black uppercase tracking-wide ${item.color}`}>
                    {item.name}
                  </span>
                  {item.flames > 0 && (
                    <div className="flex items-center">
                      {Array.from({ length: item.flames }).map((_, i) => (
                        <Flame key={i} className="w-3.5 h-3.5 text-[#E50914] fill-[#E50914]" />
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-[11px] font-semibold text-gray-500 line-clamp-1">
                  {item.badge}
                </div>
              </div>

              <div className="text-[11px] text-gray-600 font-medium mt-2 pt-2 border-t border-gray-200/60 leading-tight">
                {item.description}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
