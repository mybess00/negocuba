import React from "react";
import { motion } from "motion/react";
import { Link, useLoaderData } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingCart,
} from "lucide-react";
import type { ShopDetails } from "../types/shop";

export const Home = () => {
  const shop = useLoaderData<ShopDetails>();
  console.log("Shop details loaded:", shop);
  return (
    <div className="pt-16 min-h-screen relative overflow-hidden">
      {/* Decorative background orbs for Glassmorphism contrast */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_8s_ease-in-out_infinite]"></div>
      <div className="absolute top-[20%] right-[-10%] w-[30rem] h-[30rem] bg-yellow-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_10s_ease-in-out_infinite_reverse]"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[25rem] h-[25rem] bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_12s_ease-in-out_infinite]"></div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-8 sm:pt-0 sm:pb-24 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 md:gap-24 items-center h-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center relative z-10 pb-10 sm:py-10 order-last md:order-first"
          >
            <Link
              to="/v3"
              className="hidden sm:flex items-center gap-2 text-2xl mb-8"
            >
              <img
                src="/negocuba-logo-web.svg"
                alt="Negocuba Logo"
                className="w-42"
              />
            </Link>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] mb-8 text-gray-900 drop-shadow-sm">
              {shop.shop_home_title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-800/80 max-w-lg mb-10 leading-snug font-medium">
              {shop.shop_home_description}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 mb-14">
              <Link
                to="/product"
                className="inline-flex items-center justify-center gap-3 bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-lg font-bold hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto shadow-md"
              >
                <ShoppingCart size={22} className="text-gray-700" />
                Comprar Ahora
              </Link>
              <Link
                to="https://whatsapp.com"
                target="_blank"
                className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-800 hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto shadow-md"
              >
                Contáctanos
                <ArrowRight size={22} className="text-gray-300" />
              </Link>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full border-[3px] border-white overflow-hidden shadow-md"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 15}`}
                      className="w-full h-full object-cover"
                      alt="User"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex text-yellow-400 gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-4 h-4 fill-current drop-shadow-sm"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[13px] font-semibold text-gray-700/80 tracking-wide">
                  Loved by 10,000+ customers
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="block relative w-full h-[55vw] max-h-[420px] md:h-full md:max-h-none md:min-h-[600px] lg:min-h-[750px] order-first md:order-last"
          >
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <img
                src={"/product.webp"}
                alt={shop.shop_home_title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4 bg-white/40 backdrop-blur-lg border border-white/60 p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:bg-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-white">
                <Truck size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Fast Shipping</h3>
              <p className="text-gray-600 font-medium">
                Free worldwide shipping on all orders over $100.
              </p>
            </div>
            <div className="space-y-4 bg-white/40 backdrop-blur-lg border border-white/60 p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:bg-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-white">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Secure Payment
              </h3>
              <p className="text-gray-600 font-medium">
                Your data is protected with industry-leading encryption.
              </p>
            </div>
            <div className="space-y-4 bg-white/40 backdrop-blur-lg border border-white/60 p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:bg-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-white">
                <RotateCcw size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Easy Returns</h3>
              <p className="text-gray-600 font-medium">
                30-day money-back guarantee if you're not satisfied.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
