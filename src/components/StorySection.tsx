import React from 'react';
import { ShieldCheck, Flame, Utensils, HeartHandshake, Award, Sparkles } from 'lucide-react';

export const StorySection: React.FC = () => {
  const highlights = [
    {
      icon: ShieldCheck,
      title: '100% Halal Certified',
      description: 'Every patty, tender, chicken thigh, and gravy strictly adheres to 100% Halal certification standards.',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      icon: Flame,
      title: '450°F Smashed Technique',
      description: 'Hand-pressed with custom heavy irons on a roaring chrome griddle to unlock maximum Maillard caramelization.',
      color: 'text-[#E50914] bg-red-50 border-red-200',
    },
    {
      icon: Utensils,
      title: 'Twice-Dredged Chicken',
      description: 'Marinated 24 hours in spiced buttermilk, hand-breaded twice for an unmatched shatteringly crisp crunch.',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      icon: Award,
      title: 'St-Alberts Curd Poutine',
      description: 'Directly sourced fresh squeaky cheese curds from St-Alberts, ON drenched in hot savory house gravy.',
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
  ];

  return (
    <section id="story" className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E50914]/10 text-[#E50914] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#FFB300]" />
                <span>ETOBICOKE LOCAL CRAFT</span>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl font-black text-[#212529] tracking-tight leading-[0.95]">
                WE DON'T DO SLOPPY. <br />
                <span className="text-[#E50914]">WE DO SMASHED PERFECT.</span>
              </h2>

              <p className="text-gray-700 font-medium leading-relaxed text-base">
                Founded right in the heart of Etobicoke (52 Carrier Dr, Unit 1), Smash Pit was built on a simple promise: serve the crispiest, juiciest 100% Halal smash burgers with zero compromise on quality.
              </p>

              <p className="text-gray-600 text-sm leading-relaxed">
                We blend fresh Canadian beef daily, pair it with soft golden brioche buns, and whip our signature Smash Sauce from scratch every morning.
              </p>

              <div className="pt-2 flex items-center gap-6 border-t border-gray-100">
                <div>
                  <div className="font-display text-3xl font-black text-[#212529]">100%</div>
                  <div className="text-xs font-bold text-gray-500 uppercase">Halal Certified</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <div className="font-display text-3xl font-black text-[#E50914]">450°F</div>
                  <div className="text-xs font-bold text-gray-500 uppercase">Seared Griddle</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <div className="font-display text-3xl font-black text-[#FFB300]">DAILY</div>
                  <div className="text-xs font-bold text-gray-500 uppercase">Fresh Ground</div>
                </div>
              </div>
            </div>

            {/* Right Column - Grid Features */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#FAF9F6] p-6 rounded-2xl border border-gray-200/80 hover:border-gray-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#212529] mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-xs font-medium leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
