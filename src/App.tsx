import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { products } from './data/products';
import { CartItem, Currency, Product } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currency, setCurrency] = useState<Currency>('USD');

  // Load cart from session storage if possible
  useEffect(() => {
    const savedCart = sessionStorage.getItem('velluto_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    sessionStorage.setItem('velluto_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutComplete = () => {
    setIsCheckoutOpen(false);
    setIsSuccess(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <main className="pt-32 pb-24 px-6 md:px-12">
        {/* Hero Section */}
        <section className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-2 mb-6 opacity-40">
              <Sparkles size={16} />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">The Essence of Elegance</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-light mb-8 max-w-4xl tracking-tight leading-[0.9]">
              Curated for the <span className="italic">Sophisticated</span> Few
            </h2>
            <p className="text-sm md:text-base opacity-60 max-w-xl mx-auto leading-relaxed mb-12">
              Discover our exclusive Spring/Summer 2026 collection, where timeless design meets meticulous craftsmanship. Every piece tells a story of luxury.
            </p>
            <div className="h-[1px] w-24 bg-luxury-ink/20 mb-2" />
          </motion.div>
        </section>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              currency={currency}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </main>

      {/* Cart Drawer */}
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Screen */}
      <Checkout 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        currency={currency}
        onComplete={handleCheckoutComplete}
      />

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[150] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-12 rounded-3xl max-w-md w-full text-center flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-2xl font-semibold uppercase tracking-widest mb-4">Payment Successful</h2>
              <p className="text-sm opacity-60 leading-relaxed mb-10">
                Your order has been placed and is being prepared for shipment. A confirmation email has been sent to your inbox.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="w-full bg-luxury-ink text-white py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-luxury-gold transition-colors flex items-center justify-center gap-2"
              >
                Return to Shop
                <ArrowRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-luxury-ink/5 py-12 px-6 md:px-12 opacity-40">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest font-bold">© 2026 Velluto Luxury. All rights reserved.</p>
          <div className="flex gap-12 text-[10px] uppercase tracking-widest font-bold">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Shipping & Returns</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
