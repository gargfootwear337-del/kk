import { motion } from 'motion/react';
import React from 'react';
import { Product, Currency } from '../types';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  onAddToCart: (product: Product) => void;
}

const EXCHANGE_RATE = 83.5;

const ProductCard: React.FC<ProductCardProps> = ({ product, currency, onAddToCart }) => {
  const displayPrice = currency === 'USD' 
    ? `$${product.price.toLocaleString()}` 
    : `₹${(product.price * EXCHANGE_RATE).toLocaleString()}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-luxury-ink text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-luxury-gold active:scale-95 flex items-center gap-2"
        >
          Add to Cart
        </button>
      </div>
      
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-widest opacity-50 font-semibold">
          {product.category}
        </span>
        <h3 className="text-lg font-medium tracking-tight">
          {product.name}
        </h3>
        <p className="text-luxury-gold font-medium">
          {displayPrice}
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
