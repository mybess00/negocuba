import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCT_DATA } from '../constants';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold tracking-tighter text-black uppercase">
            {PRODUCT_DATA.company.name}
          </Link>

          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Home</Link>
            <Link to="/product" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Product</Link>
            <Link to="/product" className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-black/80 transition-all flex items-center gap-2">
              <ShoppingBag size={16} />
              Buy Now
            </Link>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Home</Link>
              <Link to="/product" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Product</Link>
              <Link to="/product" onClick={() => setIsMenuOpen(false)} className="w-full bg-black text-white px-4 py-3 rounded-xl text-center font-medium flex items-center justify-center gap-2">
                <ShoppingBag size={20} />
                Buy Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
