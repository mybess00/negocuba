// src/components/checkout/CheckoutForm.tsx
import { Info, Lock, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";
import { cn } from "../../lib/utils";

export interface CheckoutData {
  name: string;
  phone: string;
  country: string;
}

interface CheckoutFormProps {
  data: CheckoutData;
  onChange: (data: CheckoutData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function CheckoutForm({ data, onChange, onSubmit }: CheckoutFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onSubmit(e);
      // Reset success after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 w-full flex flex-col">
      <div className="mb-8">
        <h4 className="text-lg font-bold text-stone-900 mb-6 flex items-center tracking-tight">
          Información del Cliente
          <span className="ml-2 flex-grow h-px bg-stone-200/60 block"></span>
        </h4>

        <div className="space-y-5">
          {/* Name Field */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-semibold text-stone-700 ml-1"
            >
              Nombre y Apellidos
            </label>
            <div className="relative">
              <input
                id="name"
                type="text"
                placeholder="Ej. Juan Pérez"
                value={data.name}
                required
                onChange={(e) => onChange({ ...data, name: e.target.value })}
                className={cn(
                  "w-full px-4 py-3 md:py-4 rounded-xl md:rounded-2xl border border-stone-300 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-white/50 outline-none transition-all placeholder:text-stone-400",
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Phone Field */}
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="text-sm font-semibold text-stone-700 ml-1"
              >
                Teléfono
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+53 50000000"
                value={data.phone}
                required
                onChange={(e) => onChange({ ...data, phone: e.target.value })}
                className="w-full px-4 py-3 md:py-4 rounded-xl md:rounded-2xl border border-stone-300 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-white/50 outline-none transition-all placeholder:text-stone-400"
              />
            </div>

            {/* Country Field */}
            <div className="space-y-2">
              <label
                htmlFor="country"
                className="text-sm font-semibold text-stone-700 ml-1"
              >
                País
              </label>
              <div className="relative">
                <select
                  id="country"
                  value={data.country}
                  required
                  onChange={(e) =>
                    onChange({ ...data, country: e.target.value })
                  }
                  className="w-full px-4 py-3 md:py-4 rounded-xl md:rounded-2xl border border-stone-300 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-white/50 outline-none transition-all placeholder:text-stone-400 appearance-none"
                >
                  <option value="" disabled hidden>
                    Selecciona tu país
                  </option>
                  <option value="Cuba">Cuba</option>
                  <option value="España">España</option>
                  <option value="USA">Estados Unidos</option>
                  <option value="Mexico">México</option>
                  <option value="Otro">Otro</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <svg
                    className="w-4 h-4 text-stone-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 pt-2 pb-6 border-t border-stone-100 flex-1 flex flex-col justify-end">
        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={cn(
            `button-primary flex justify-center items-center gap-2`,
            isSuccess
              ? "bg-green-500 text-white shadow-green-500/20"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5",
          )}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Procesando...
            </span>
          ) : isSuccess ? (
            <span className="flex items-center gap-2 drop-shadow-sm">
              <CheckCircle2 size={24} />
              Pago Completado
            </span>
          ) : (
            <span className="flex items-center gap-2 pb-0.5 tracking-wide drop-shadow-sm">
              <Lock size={18} className="opacity-90" />
              CONFIRMAR PAGO
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
