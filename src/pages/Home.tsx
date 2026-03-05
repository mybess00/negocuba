import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { PRODUCT_DATA } from '../constants';

export const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-black/5 text-xs font-bold uppercase tracking-widest text-black/60 mb-6">
              New Arrival
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6">
              {PRODUCT_DATA.name}
            </h1>
            <p className="text-xl text-black/60 max-w-md mb-8 leading-relaxed">
              {PRODUCT_DATA.tagline} {PRODUCT_DATA.company.description}
            </p>
            <Link
              to="/product"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:scale-105 transition-transform group"
            >
              Explore Product
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-full bg-black/5 absolute -inset-10 animate-pulse" />
            <img
              src={PRODUCT_DATA.images[0]}
              alt={PRODUCT_DATA.name}
              className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mx-auto">
                <Truck size={24} />
              </div>
              <h3 className="text-lg font-bold">Fast Shipping</h3>
              <p className="text-black/60 text-sm">Free worldwide shipping on all orders over $100.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mx-auto">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold">Secure Payment</h3>
              <p className="text-black/60 text-sm">Your data is protected with industry-leading encryption.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mx-auto">
                <RotateCcw size={24} />
              </div>
              <h3 className="text-lg font-bold">Easy Returns</h3>
              <p className="text-black/60 text-sm">30-day money-back guarantee if you're not satisfied.</p>
            </div>
          </div>

          <div className="mt-24 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-black/60 italic">
              "{PRODUCT_DATA.company.mission}"
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
