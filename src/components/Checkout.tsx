import { motion } from 'motion/react';
import { X, ArrowLeft, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { CartItem, Currency, BillingInfo } from '../types';
import React, { useState } from 'react';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onComplete: () => void;
}

const EXCHANGE_RATE = 83.5;

export default function Checkout({ isOpen, onClose, items, currency, onComplete }: CheckoutProps) {
  const [formData, setFormData] = useState<BillingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 25;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const formatPrice = (price: number) => {
    return currency === 'USD' 
      ? `$${price.toLocaleString()}` 
      : `₹${(price * EXCHANGE_RATE).toLocaleString()}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-luxury-bg z-[100] overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-16">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-100 transition-opacity opacity-60"
          >
            <ArrowLeft size={16} />
            Back to Shop
          </button>
          <h1 className="text-3xl font-semibold uppercase tracking-[0.3em]">Checkout</h1>
          <div className="w-24" /> {/* Spacer */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-12">
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-8 border-b border-luxury-ink/10 pb-4 flex items-center gap-2">
                <Truck size={18} />
                Shipping Information
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                <div className="col-span-2">
                  <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="col-span-2">
                  <Input label="Address" name="address" value={formData.address} onChange={handleChange} required />
                </div>
                <Input label="City" name="city" value={formData.city} onChange={handleChange} required />
                <Input label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
              </div>
            </section>

            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-8 border-b border-luxury-ink/10 pb-4 flex items-center gap-2">
                <CreditCard size={18} />
                Payment Details
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <Input label="Card Number" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleChange} required />
                </div>
                <Input label="Expiry Date" name="expiryDate" placeholder="MM/YY" value={formData.expiryDate} onChange={handleChange} required />
                <Input label="CVV" name="cvv" placeholder="000" type="password" value={formData.cvv} onChange={handleChange} required />
              </div>
            </section>
            
            <div className="pt-8">
              <button 
                type="submit"
                className="w-full bg-luxury-ink text-white py-6 text-sm uppercase tracking-[0.4em] font-bold hover:bg-luxury-gold transition-colors active:scale-[0.99] flex items-center justify-center gap-3"
              >
                Pay {formatPrice(total)}
              </button>
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest opacity-40 font-bold">
                <ShieldCheck size={14} />
                End-to-end Encrypted Payment
              </div>
            </div>
          </form>

          {/* Order Summary */}
          <div className="bg-white/40 p-10 rounded-3xl h-fit sticky top-12">
            <h2 className="text-lg font-semibold uppercase tracking-widest mb-8">Order Summary</h2>
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="w-16 h-20 object-cover bg-white" referrerPolicy="no-referrer" />
                    <span className="absolute -top-2 -right-2 bg-luxury-ink text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs font-bold uppercase tracking-tight">{item.name}</h3>
                    <p className="text-xs opacity-60 mt-1">{item.category}</p>
                    <p className="text-xs font-semibold mt-2">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-luxury-ink/5 pt-8 space-y-4">
              <div className="flex justify-between text-sm opacity-60">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm opacity-60">
                <span>Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm opacity-60">
                <span>Estimated Tax (10%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold uppercase tracking-widest pt-4 border-t border-luxury-ink/10">
                <span>Total</span>
                <span className="text-luxury-gold">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 pl-1">{label}</label>
      <input 
        className="bg-transparent border-b border-luxury-ink/20 py-3 px-1 text-sm outline-none focus:border-luxury-gold transition-colors placeholder:text-luxury-ink/20"
        {...props}
      />
    </div>
  );
}
