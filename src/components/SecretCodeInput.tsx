import React, { useState } from 'react';
import { KeyRound, Sparkles, CheckCircle2, Gift } from 'lucide-react';
import { MenuItem } from '../types';

interface SecretCodeInputProps {
  onUnlockSecretItem: (secretItem: MenuItem, codeName: string) => void;
}

const SECRET_ITEMS: Record<string, MenuItem> = {
  SECRETBURGER: {
    id: 'secret-pit-boss-burger',
    name: '🔥 Secret Pit Boss Triple Smash (VIP Freebie)',
    category: 'smash-burgers',
    price: 0.00,
    description: 'UNLOCKED SECRET ITEM: Triple beef smash patty with fried onions, jalapeno aioli, and double cheese. Complimentary VIP reward!',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    popular: true,
    halal: true,
    spiceLevel: 2,
    calories: '1100 kcal',
    tags: ['Secret Menu', 'VIP Pass', '100% Free'],
  },
  PITBOSS: {
    id: 'secret-vip-pit-sauce',
    name: '👑 Pit Boss Special House Sauce Trio (VIP Freebie)',
    category: 'combos',
    price: 0.00,
    description: 'UNLOCKED SECRET ITEM: Complimentary trio of house garlic aioli, spicy jerk mayo, and comeback dipping sauce.',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=800',
    popular: true,
    halal: true,
    spiceLevel: 1,
    calories: '280 kcal',
    tags: ['Secret Pass', '100% Free'],
  },
  SMASHVIP: {
    id: 'secret-vip-[#E50914]-shake',
    name: '🥤 VIP Gold Hand-Spun Shake (VIP Freebie)',
    category: 'drinks-shakes',
    price: 0.00,
    description: 'UNLOCKED SECRET ITEM: Complimentary hand-spun rich Oreo Caramel ice cream shake for VIP Pit Pass holders.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    popular: true,
    halal: true,
    spiceLevel: 0,
    calories: '550 kcal',
    tags: ['VIP Shake', '100% Free'],
  },
};

export const SecretCodeInput: React.FC<SecretCodeInputProps> = ({ onUnlockSecretItem }) => {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<{ text: string; success: boolean } | null>(null);
  const [unlockedItem, setUnlockedItem] = useState<MenuItem | null>(null);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();

    if (!cleanCode) return;

    if (SECRET_ITEMS[cleanCode]) {
      const item = SECRET_ITEMS[cleanCode];
      setUnlockedItem(item);
      onUnlockSecretItem(item, cleanCode);
      setMessage({
        text: `🎉 CONGRATULATIONS! You unlocked "${item.name}" ($0.00)!`,
        success: true,
      });
      setCode('');
    } else {
      setMessage({
        text: '❌ Invalid Pit Pass code. Try "SECRETBURGER", "PITBOSS", or "SMASHVIP"',
        success: false,
      });
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 via-[#1E2022] to-gray-900 text-white rounded-2xl p-5 border border-amber-400/40 shadow-lg relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Label */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#FFB300] to-amber-600 text-gray-950 font-bold shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[#FFB300] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HAVE A PIT PASS CODE?</span>
            </div>
            <h4 className="font-display text-lg font-black text-white leading-tight">
              UNLOCK SECRET PIT MENU REWARDS
            </h4>
            <p className="text-gray-300 text-xs font-medium">
              Enter secret codes like <span className="text-amber-300 font-mono font-bold">SECRETBURGER</span>, <span className="text-amber-300 font-mono font-bold">PITBOSS</span>, or <span className="text-amber-300 font-mono font-bold">SMASHVIP</span>
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleApplyCode} className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Enter Pit Code..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full md:w-48 px-3.5 py-2.5 bg-gray-800/90 border border-amber-400/30 rounded-xl text-xs font-bold text-white placeholder-gray-400 focus:outline-none focus:border-[#FFB300]"
          />
          <button
            type="submit"
            aria-label="Unlock Pit Pass code"
            className="px-4 py-2.5 bg-[#FFB300] hover:bg-amber-400 text-gray-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-md"
            id="unlock-pit-code-btn"
          >
            UNLOCK
          </button>
        </form>

      </div>

      {/* Confirmation Banner */}
      {message && (
        <div
          className={`mt-4 p-3 rounded-xl border text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200 ${
            message.success
              ? 'bg-emerald-900/60 border-emerald-500 text-emerald-200'
              : 'bg-red-900/60 border-red-500 text-red-200'
          }`}
        >
          {message.success ? <Gift className="w-4 h-4 text-emerald-400 shrink-0" /> : null}
          <span>{message.text}</span>
        </div>
      )}
    </div>
  );
};
