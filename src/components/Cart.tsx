import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { CartItem, Currency } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

const EXCHANGE_RATE = 83.5;

export default function Cart({ 
  isOpen, 
  onClose, 
  items, 
  currency, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const formatPrice = (price: number) => {
    return currency === 'USD' 
      ? `$${price.toLocaleString()}` 
      : `₹${(price * EXCHANGE_RATE).toLocaleString()}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-luxury-bg shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 border-bottom flex items-center justify-between border-b border-luxury-ink/5">
              <h2 className="text-xl font-semibold uppercase tracking-widest">Shopping Bag</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-luxury-ink/5 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full opacity-30 gap-4">
                  <ShoppingCart size={64} strokeWidth={1} />
                  <p className="uppercase tracking-widest text-sm font-medium">Your bag is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-24 h-32 object-cover bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-semibold uppercase tracking-tight">{item.name}</h3>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-sm text-luxury-gold mt-1">{formatPrice(item.price)}</p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-luxury-ink/20 rounded-full h-8 px-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 hover:bg-luxury-ink/5 rounded-full"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 hover:bg-luxury-ink/5 rounded-full"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 border-t border-luxury-ink/10 bg-white/30 backdrop-blur-xl">
                <div className="flex justify-between text-lg font-semibold uppercase tracking-widest mb-6">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-luxury-ink text-white py-5 text-sm uppercase tracking-[0.3em] font-bold hover:bg-luxury-gold transition-colors active:scale-[0.98]"
                >
                  Checkout
                </button>
                <p className="text-[10px] text-center mt-4 opacity-50 uppercase tracking-widest leading-relaxed">
                  Shipping and taxes calculated at checkout.<br />
                  Secure payment powered by Velluto Pay.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
