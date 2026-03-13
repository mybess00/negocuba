import React from "react";
import { useLoaderData, Navigate } from "react-router-dom";
import sanitize from "sanitize-html";
import type { ShopDetails } from "../types/shop";
import "../styles/terms.css";

export const Terms = () => {
  const shop = useLoaderData<ShopDetails>();

  if (!shop) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 min-h-[50vh]">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm px-8 py-10">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">
          Términos y Condiciones
        </h1>
        <div
          className="terms-style mb-4"
          dangerouslySetInnerHTML={{
            __html: sanitize(shop.shop_terms),
          }}
        />
      </div>
    </div>
  );
};
