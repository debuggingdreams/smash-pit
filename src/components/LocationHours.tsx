import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, CheckCircle2, ExternalLink, Copy, Check } from 'lucide-react';

export const LocationHours: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const address = '52 Carrier Dr, Unit 1, Etobicoke, ON M9W 5S5';
  const phone = '(416) 213-1834';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section id="location" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>OPEN NOW IN ETOBICOKE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#212529] tracking-tight">
            VISIT SMASH PIT ETOBICOKE
          </h2>
          <p className="text-gray-600 font-medium text-base mt-2">
            Conveniently located at 52 Carrier Dr, Unit 1 — Pickup & Delivery Available Daily
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact & Hours Info Column */}
          <div className="lg:col-span-5 bg-[#FAF9F6] p-8 rounded-2xl border border-gray-200 flex flex-col justify-between shadow-sm space-y-8">
            
            <div className="space-y-6">
              {/* Address Card */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#E50914] tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Restaurant Location</span>
                </div>
                <div className="text-xl font-bold text-[#212529] leading-snug">
                  52 Carrier Dr, Unit 1 <br />
                  Etobicoke, ON M9W 5S5
                </div>
                <button
                  onClick={copyToClipboard}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-[#E50914] pt-1 cursor-pointer transition-colors"
                >
                  {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAddress ? 'Address Copied!' : 'Copy Full Address'}</span>
                </button>
              </div>

              {/* Phone Card */}
              <div className="space-y-1 pt-4 border-t border-gray-200/80">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#E50914] tracking-wider">
                  <Phone className="w-4 h-4" />
                  <span>Call For Orders / Inquiries</span>
                </div>
                <a
                  href={`tel:4162131834`}
                  className="text-2xl font-display font-black text-[#212529] hover:text-[#E50914] transition-colors block"
                >
                  (416) 213-1834
                </a>
              </div>

              {/* Hours Schedule */}
              <div className="space-y-3 pt-4 border-t border-gray-200/80">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#E50914] tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Opening Hours</span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm font-semibold">
                  <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200">
                    <span className="text-gray-700">Sunday – Thursday</span>
                    <span className="text-[#212529] font-bold">11:30 AM – 11:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-amber-50 rounded-lg border border-amber-200">
                    <span className="text-amber-950 font-bold">Friday – Saturday (Late Night)</span>
                    <span className="text-[#E50914] font-black">11:30 AM – 1:00 AM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Quick Links */}
            <div className="pt-6 border-t border-gray-200/80 grid grid-cols-2 gap-3">
              <a
                href="https://maps.google.com/?q=52+Carrier+Dr+Unit+1+Etobicoke+ON+M9W+5S5"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-xs rounded-xl text-center shadow-md flex items-center justify-center gap-1.5 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Google Maps</span>
              </a>
              <a
                href="https://waze.com/ul?q=52+Carrier+Dr+Etobicoke"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#212529] hover:bg-black text-white font-bold text-xs rounded-xl text-center shadow-md flex items-center justify-center gap-1.5 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Waze Route</span>
              </a>
            </div>

          </div>

          {/* Interactive Map Frame Column */}
          <div className="lg:col-span-7 bg-white p-3 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="relative w-full h-[380px] sm:h-[420px] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
              
              {/* Embedded Interactive Google Map iFrame */}
              <iframe
                title="Smash Pit Location Map"
                src="https://maps.google.com/maps?q=52%20Carrier%20Dr%20Unit%201%20Etobicoke%20ON%20M9W%205S5&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full filter saturate-110"
              />

              {/* Map Floating Card Overlay */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-gray-200 shadow-lg max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-[#E50914] animate-ping" />
                  <span className="font-display font-bold text-lg text-gray-900">SMASH PIT</span>
                </div>
                <p className="text-xs text-gray-600 font-semibold">52 Carrier Dr, Unit 1, Etobicoke</p>
                <div className="mt-2 text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                  100% HALAL CERTIFIED
                </div>
              </div>
            </div>

            {/* Parking & Pickup Info Footer */}
            <div className="mt-3 p-3 bg-[#FAF9F6] rounded-xl border border-gray-200 flex flex-wrap items-center justify-between text-xs font-bold text-gray-700 gap-2">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                Free On-Site Plaza Parking Available
              </span>
              <span className="text-gray-500">•</span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                Express Counter Pickup Ready in 12-15 Mins
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
