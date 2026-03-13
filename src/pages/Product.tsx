import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLoaderData } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Share2,
  Check,
} from "lucide-react";
import { PRODUCT_DATA } from "../constants";
import type { ProductDetail } from "../types/product";

export const Product = () => {
  const product = useLoaderData<ProductDetail>();
  const [currentImage, setCurrentImage] = React.useState(0);
  const [isCopied, setIsCopied] = React.useState(false);

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `¡Mira este increíble ${product.name}!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error al compartir:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleBuy = () => {
    alert(`Redirigiendo al pago de ${product.name}...`);
  };

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image Slider */}
          <div className="relative group">
            <div className="aspect-square overflow-hidden rounded-3xl bg-black/5 relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={product.images[currentImage]?.image}
                  alt={product.images[currentImage]?.alt_text || product.name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentImage === idx ? "bg-black w-6" : "bg-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    currentImage === idx
                      ? "border-black"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.image}
                    alt={img.alt_text}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-4xl font-bold tracking-tight">
                  {product.name}
                </h1>
                <button
                  onClick={handleShare}
                  className="p-3 rounded-full bg-black/5 hover:bg-black/10 transition-colors relative"
                  title="Compartir producto"
                >
                  {isCopied ? (
                    <Check size={20} className="text-green-600" />
                  ) : (
                    <Share2 size={20} />
                  )}
                  {isCopied && (
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded">
                      ¡Copiado!
                    </span>
                  )}
                </button>
              </div>
              <p className="text-2xl font-medium mt-4">
                {PRODUCT_DATA.currency} ${product.price}
              </p>
            </div>

            <div className="prose prose-sm text-black/70">
              <p className="text-lg leading-relaxed">
                {PRODUCT_DATA.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold uppercase text-xs tracking-widest text-black/40">
                Características Principales
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PRODUCT_DATA.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-black/80"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-black" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 space-y-4">
              <button
                onClick={handleBuy}
                className="w-full bg-black text-white py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10"
              >
                <ShoppingCart size={24} />
                Comprar Ahora
              </button>
              <p className="text-center text-xs text-black/40">
                Pago seguro • Envío gratis • Devoluciones en 30 días
              </p>
            </div>

            <div className="p-6 bg-[#f9f9f9] rounded-2xl border border-black/5">
              <h4 className="font-bold text-sm mb-2">Compartir con amigos</h4>
              <p className="text-xs text-black/60 mb-4">
                ¿Te gusta este producto? ¡Compártelo en WhatsApp o Redes
                Sociales!
              </p>
              <div className="flex gap-4">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`Mira este ${product.name}: ${window.location.href}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] text-white py-3 rounded-xl text-center text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  WhatsApp
                </a>
                <button
                  onClick={handleShare}
                  className="flex-1 bg-black text-white py-3 rounded-xl text-center text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  Copiar Enlace
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
