import React, { useState } from "react";
import { CheckoutPreview } from "../components/checkout/CheckoutPreview";
import { CheckoutOrderSummary } from "../components/checkout/CheckoutOrderSummary";
import {
  CheckoutForm,
  CheckoutData,
} from "../components/checkout/CheckoutForm";

export function Checkout() {
  const [data, setData] = useState<CheckoutData>({
    name: "",
    phone: "",
    country: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Checkout data submitted:", data);
  };

  return (
    <div className="min-h-screen bg-stone-50/50 flex items-center justify-center p-4 py-12 md:p-8 font-manrope">
      <div className="w-full max-w-[1000px] bg-white rounded-3xl md:rounded-[36px] shadow-[0_25px_60px_-15px_rgba(15,142,199,0.15)] flex flex-col md:flex-row min-h-[600px] xl:min-h-[640px] mx-auto overflow-hidden border border-stone-200/60 ring-1 ring-blue-500/5">
        {/* Left Side: Preview Card panel */}
        <CheckoutPreview />

        {/* Right Side: Order Summary & Form */}
        <div className="flex-1 p-8 md:p-12 xl:p-14 flex flex-col justify-between overflow-y-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight lg:text-[32px] font-display">
              Pago Seguro
            </h2>
            <p className="text-stone-500 font-medium mt-1">
              Completa tu compra verificando tu información
            </p>
          </div>

          <CheckoutOrderSummary />

          <CheckoutForm
            data={data}
            onChange={setData}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}
