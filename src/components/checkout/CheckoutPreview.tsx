import { CreditCard, Smartphone, Globe } from "lucide-react";

export function CheckoutPreview() {
  return (
    <div
      className="w-full md:w-[400px] text-white p-8 md:p-10 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none flex flex-col justify-between shadow-2xl relative overflow-hidden"
      style={{
        background:
          "linear-gradient(150deg, rgb(210 148 149) 0%, rgb(218 152 152), #0a5c88 65%, #073d60 100%)",
      }}
    >
      {/* Abstract background shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mb-20"></div>

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Chip simulation */}
        <div className="w-14 h-11 bg-gradient-to-br from-[#e5d6ae] to-[#cfae70] rounded-lg mb-12 shadow-inner border border-yellow-200/20 opacity-90 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 border border-black/10 rounded-lg"></div>
          {/* Chip lines */}
          <div className="w-full h-px bg-black/10 absolute top-1/2"></div>
          <div className="w-px h-full bg-black/10 absolute left-1/3"></div>
          <div className="w-px h-full bg-black/10 absolute right-1/3"></div>
        </div>

        {/* Displaying Phone or Card Number Dots */}
        <div className="mb-10 font-mono tracking-[0.2em] md:tracking-[0.3em] font-medium text-xl md:text-2xl text-blue-50 drop-shadow-sm h-8 opacity-90 truncate">
          •••• •••• •••• ••••
        </div>

        {/* User Info details mapping to card slots */}
        <div className="flex justify-between w-full mt-auto">
          <div className="flex flex-col flex-1 mr-4 overflow-hidden">
            <span className="text-[10px] uppercase tracking-wider text-blue-200 mb-1 font-semibold">
              Card Holder
            </span>
            <span className="font-semibold text-base uppercase tracking-wide truncate text-white drop-shadow-sm h-7">
              FULL NAME
            </span>
          </div>

          <div className="flex flex-col min-w-20">
            <span className="text-[10px] uppercase tracking-wider text-blue-200 mb-1 font-semibold">
              Expires
            </span>
            <span className="font-semibold text-base tracking-wide uppercase text-white drop-shadow-sm h-7 truncate">
              MM/YY
            </span>
          </div>
        </div>
      </div>

      {/* Brand / Icons row at the bottom */}
      <div className="flex items-center gap-3 mt-12 relative z-10">
        <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-md flex items-center justify-center">
          <Globe size={18} className="text-white/90" />
        </div>
        <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-md flex items-center justify-center">
          <Smartphone size={18} className="text-white/90" />
        </div>
        <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-md flex items-center justify-center">
          <CreditCard size={18} className="text-white/90" />
        </div>
      </div>
    </div>
  );
}
