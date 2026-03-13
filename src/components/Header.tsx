import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { PRODUCT_DATA } from "../constants";

export const Header = () => {
  return (
    <header className="sm:hidden fixed inset-x-0 top-0 z-50 left-0">
      <div className="section-container secondary-pill glass-panel glass-reflection !m-0 !w-full">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          <Link
            to="/"
            className="inline-flex items-center rounded-full px-3 py-2 shadow-[0s_12px_24px_rgba(91,63,31,0.08)]"
            aria-label={`Go to ${PRODUCT_DATA.company.name} homepage`}
          >
            <img
              src="/negocuba-logo-web.svg"
              alt={PRODUCT_DATA.company.name}
              className="h-10 w-auto sm:h-11"
              loading="eager"
              decoding="async"
            />
          </Link>

          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contáctanos por WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-4 py-2.5 text-sm font-semibold shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_20px_rgba(37,211,102,0.6)] transition-all duration-200 mr-2"
          >
            <MessageCircle size={20} strokeWidth={2.5} />
            <span className="hidden sm:inline">Contáctanos</span>
          </a>
        </div>
      </div>

      {/* Menú móvil — reservado para uso futuro
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="block text-lg font-medium"
              >
                Home
              </Link>
              <Link
                to="/product"
                onClick={() => setIsMenuOpen(false)}
                className="block text-lg font-medium"
              >
                Product
              </Link>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="w-full bg-green-500 text-white px-4 py-3 rounded-xl text-center font-medium flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Contáctanos
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      */}
    </header>
  );
};
