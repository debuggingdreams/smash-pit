import React, { useState, useEffect } from 'react';
import { CartItem, OrderDetails } from '../types';
import { X, CheckCircle2, Flame, MapPin, Phone, Clock, CreditCard, ShieldCheck, Sparkles, Utensils } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}) => {
  const [step, setStep] = useState<'form' | 'tracking'>('form');
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('52 Carrier Dr area, Etobicoke');
  const [paymentMethod, setPaymentMethod] = useState<'counter' | 'card' | 'applepay'>('counter');
  const [orderProgress, setOrderProgress] = useState<1 | 2 | 3>(1);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  // Simulate kitchen order progress
  useEffect(() => {
    if (step === 'tracking') {
      const timer2 = setTimeout(() => setOrderProgress(2), 3500);
      const timer3 = setTimeout(() => setOrderProgress(3), 7500);
      return () => {
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [step]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const hst = subtotal * 0.13;
  const grandTotal = subtotal + hst;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newOrder: OrderDetails = {
      customerName: customerName || 'Valued Guest',
      phone: phone || '(416) 555-0199',
      email: email || 'guest@example.com',
      orderType,
      address: orderType === 'delivery' ? address : undefined,
      paymentMethod,
      estimatedTimeMinutes: orderType === 'pickup' ? 15 : 35,
      orderNumber: 'SP-' + Math.floor(1000 + Math.random() * 9000),
    };

    setOrderDetails(newOrder);
    setStep('tracking');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-gray-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#E50914] flex items-center justify-center text-white font-bold">
              <Utensils className="w-4 h-4 text-[#FFB300]" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold tracking-wider">
                {step === 'form' ? 'EXPRESS CHECKOUT' : `ORDER #${orderDetails?.orderNumber}`}
              </h3>
              <p className="text-[11px] text-gray-300">Smash Pit Etobicoke • 52 Carrier Dr, Unit 1</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
            id="close-checkout-modal"
            aria-label="Close checkout modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {step === 'form' ? (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Order Type Toggle */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-700 tracking-wider">
                  Order Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`py-3 px-4 rounded-xl border text-center font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      orderType === 'pickup'
                        ? 'border-[#E50914] bg-red-50 text-[#E50914] ring-2 ring-[#E50914]/20'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Counter Pickup (12-15 Mins)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-3 px-4 rounded-xl border text-center font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      orderType === 'delivery'
                        ? 'border-[#E50914] bg-red-50 text-[#E50914] ring-2 ring-[#E50914]/20'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Local Delivery (30-40 Mins)
                  </button>
                </div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kaneez Siddiqui"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    pattern="^[\d\+\-\(\)\s]{7,20}$"
                    title="Please enter a valid phone number (e.g. 416-555-0199)"
                    placeholder="(416) 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="guest@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              {orderType === 'delivery' && (
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Etobicoke Delivery Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="Street, Unit / Apt, Etobicoke Postal Code"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              )}

              {/* Payment Method */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-700 tracking-wider">
                  Select Payment Option
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'counter', label: 'Pay at Counter', desc: 'Cash / Debit / Credit' },
                    { id: 'card', label: 'Credit Card', desc: 'Visa / Mastercard' },
                    { id: 'applepay', label: 'Apple Pay', desc: 'Instant Tap' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id as any)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        paymentMethod === p.id
                          ? 'border-gray-900 bg-gray-900 text-white font-bold'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700 font-semibold'
                      }`}
                    >
                      <div className="text-xs">{p.label}</div>
                      <div className="text-[10px] opacity-75 mt-0.5">{p.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary Box */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 text-xs font-semibold text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>HST (13%)</span>
                  <span>${hst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-display font-black text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total Amount</span>
                  <span className="text-[#E50914] text-lg">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-[#E50914] hover:bg-[#c70712] text-white font-bold text-base tracking-wide rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                id="submit-order-btn"
              >
                <span>CONFIRM ORDER • ${grandTotal.toFixed(2)}</span>
              </button>
            </form>
          ) : (
            /* Live Kitchen Tracking View */
            <div className="space-y-6 text-center py-4">
              <div className="inline-flex p-4 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mb-2">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div>
                <h3 className="font-display text-4xl font-black text-gray-900">ORDER RECEIVED!</h3>
                <p className="text-gray-600 text-sm font-semibold mt-1">
                  Thank you, <span className="text-[#E50914] font-bold">{orderDetails?.customerName}</span>! Your order has been dispatched directly to our griddle line.
                </p>
              </div>

              {/* Kitchen Tracker Stepper */}
              <div className="p-5 bg-[#FAF9F6] rounded-2xl border border-gray-200 space-y-4 text-left">
                <div className="text-xs font-bold uppercase text-gray-500 tracking-wider">
                  Live Kitchen Progress
                </div>

                <div className="space-y-3">
                  <div className={`p-3 rounded-xl border flex items-center gap-3 ${
                    orderProgress >= 1 ? 'bg-white border-emerald-500 text-emerald-900 font-bold' : 'border-gray-200 opacity-50'
                  }`}>
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      1
                    </div>
                    <div>
                      <div className="text-sm">Order Sent to Carrier Dr Kitchen</div>
                      <div className="text-xs font-normal text-gray-500">Confirmed by store system</div>
                    </div>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center gap-3 ${
                    orderProgress >= 2 ? 'bg-white border-amber-500 text-amber-900 font-bold' : 'border-gray-200 opacity-50'
                  }`}>
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Flame className="w-4 h-4 animate-bounce" />
                    </div>
                    <div>
                      <div className="text-sm">Smashed Hot on 450°F Griddle</div>
                      <div className="text-xs font-normal text-gray-500">Searing crispy edges & melting cheese</div>
                    </div>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center gap-3 ${
                    orderProgress >= 3 ? 'bg-white border-emerald-500 text-emerald-900 font-bold' : 'border-gray-200 opacity-50'
                  }`}>
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      3
                    </div>
                    <div>
                      <div className="text-sm">Packed & Ready for {orderDetails?.orderType === 'pickup' ? 'Pickup' : 'Delivery'}</div>
                      <div className="text-xs font-normal text-gray-500">
                        {orderDetails?.orderType === 'pickup'
                          ? 'Head to 52 Carrier Dr, Unit 1, Etobicoke'
                          : 'Driver en route to your address'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-700 font-semibold space-y-1 text-left">
                <div className="flex justify-between">
                  <span>Order Number:</span>
                  <span className="font-bold text-gray-900">{orderDetails?.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Pickup Time:</span>
                  <span className="font-bold text-[#E50914]">{orderDetails?.estimatedTimeMinutes} Mins</span>
                </div>
                <div className="flex justify-between">
                  <span>Store Phone:</span>
                  <span>(416) 213-1834</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 bg-gray-900 hover:bg-black text-white font-bold text-sm rounded-xl cursor-pointer"
              >
                Back to Homepage
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
