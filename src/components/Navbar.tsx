import { ShoppingBag, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Currency } from '../types';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

export default function Navbar({ cartCount, onCartClick, currency, onCurrencyChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-20 px-6 md:px-12 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-8">
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <h1 className="text-2xl font-semibold tracking-[0.2em] uppercase">Velluto</h1>
        
        <div className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-widest opacity-70">
          <a href="#" className="hover:opacity-100 transition-opacity">Collection</a>
          <a href="#" className="hover:opacity-100 transition-opacity">About</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 border-r border-luxury-ink/10 pr-6 mr-2">
          <Globe size={16} className="opacity-50" />
          <select 
            className="bg-transparent text-xs font-semibold uppercase tracking-widest outline-none cursor-pointer"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as Currency)}
          >
            <option value="USD">USD ($)</option>
            <option value="INR">INR (₹)</option>
          </select>
        </div>

        <button 
          className="relative p-2 hover:bg-luxury-ink/5 rounded-full transition-colors"
          onClick={onCartClick}
        >
          <ShoppingBag size={22} strokeWidth={1.5} />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 bg-luxury-gold text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </nav>
  );
}
