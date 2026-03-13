// src/components/checkout/CheckoutOrderSummary.tsx
export function CheckoutOrderSummary() {
  return (
    <div className="mb-8 p-6 bg-stone-50/50 rounded-2xl border border-stone-200/50 shadow-sm">
      <h3 className="text-xl font-bold text-stone-900 mb-5 tracking-tight">
        Resumen de Pedido
      </h3>
      <div className="space-y-4 text-sm text-stone-600 mb-6">
        <div className="flex justify-between items-center pb-3 border-b border-stone-100">
          <span>Suscripción Premium</span>
          <span className="font-semibold text-stone-900">$199.00</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-stone-100">
          <span>Impuestos</span>
          <span className="font-semibold text-stone-900">$19.00</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-stone-100">
          <span>Cargo por servicio</span>
          <span className="font-semibold text-stone-900">$5.00</span>
        </div>
      </div>
      <div className="flex justify-between items-center pt-2">
        <span className="text-xl font-bold text-stone-900">Total</span>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
          $223.90
        </span>
      </div>
    </div>
  );
}
