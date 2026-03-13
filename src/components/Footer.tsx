import { getShopDetails } from "../helper/shop";
import { useEffect, useState } from "react";
import type { ShopDetails } from "../types/shop";
import { Icon } from "@iconify/react";

const socialLinks: {
  key: keyof ShopDetails["social_media"];
  label: string;
  baseUrl: string;
  icon: string;
}[] = [
  { key: "fb", label: "Facebook", baseUrl: "", icon: "mdi:facebook" },
  { key: "ig", label: "Instagram", baseUrl: "", icon: "mdi:instagram" },
  {
    key: "tg",
    label: "Telegram",
    baseUrl: "https://t.me/",
    icon: "mdi:telegram",
  },
  { key: "tw", label: "Twitter / X", baseUrl: "", icon: "prime:twitter" },
];

export default function Footer() {
  const [shopDetails, setShopDetails] = useState<ShopDetails | null>(null);
  useEffect(() => {
    getShopDetails().then(setShopDetails);
  }, []);

  const social = shopDetails?.social_media;

  return (
    <footer className="px-4 py-12 relative overflow-hidden bg-white/50 backdrop-blur-xl border-t border-white/60 shadow-[0_-8px_32px_0_rgba(31,38,135,0.02)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <img
            src="/negocuba-logo-web.svg"
            alt={shopDetails?.shop_title ?? "Logo"}
            className="h-10 w-auto"
          />
          {shopDetails?.shop_title && (
            <span className="text-base font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-500 tracking-tight">
              {shopDetails.shop_title}
            </span>
          )}
          <p className="text-xs text-gray-500 font-medium">
            © {new Date().getFullYear()} {shopDetails?.shop_title ?? ""}. Todos
            los derechos reservados.
          </p>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center md:items-start gap-2 text-sm text-gray-600">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
            Contacto
          </p>
          {shopDetails?.email && (
            <a
              href={`mailto:${shopDetails.email}`}
              className="flex items-center gap-2 hover:text-violet-600 transition-colors"
            >
              <Icon icon="mdi:email-outline" className="text-lg shrink-0" />
              {shopDetails.email}
            </a>
          )}
          {shopDetails?.phone && (
            <a
              href={`tel:${shopDetails.phone}`}
              className="flex items-center gap-2 hover:text-violet-600 transition-colors"
            >
              <Icon icon="mdi:phone-outline" className="text-lg shrink-0" />
              {shopDetails.phone}
            </a>
          )}
          {shopDetails?.telegram && (
            <a
              href={`https://t.me/${shopDetails.telegram.replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-violet-600 transition-colors"
            >
              <Icon icon="mdi:telegram" className="text-lg shrink-0" />
              {shopDetails.telegram}
            </a>
          )}
        </div>

        {/* Links & Social */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
            Información
          </p>
          <a
            href="/terminos-y-condiciones"
            className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-violet-600 transition-colors"
          >
            Términos y Condiciones
          </a>
          <a
            href="/acerca-de-nosotros"
            className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-violet-600 transition-colors"
          >
            Acerca de Nosotros
          </a>

          {social && (
            <div className="flex flex-wrap gap-3 mt-3">
              {socialLinks.map(({ key, label, baseUrl, icon }) => {
                const value = social[key];
                if (!value) return null;
                const href = baseUrl
                  ? `${baseUrl}${value.replace(/^@/, "")}`
                  : value;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="text-gray-500 hover:text-violet-600 transition-colors"
                  >
                    <Icon icon={icon} className="text-2xl" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
