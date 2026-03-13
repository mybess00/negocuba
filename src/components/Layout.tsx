import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export default function Layout() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main className="bg-gradient-to-br from-orange-50 via-stone-100 to-amber-50">
        <Outlet />
      </main>

      <footer className="px-4 py-12 relative overflow-hidden bg-white/50 backdrop-blur-xl border-t border-white/60 shadow-[0_-8px_32px_0_rgba(31,38,135,0.02)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-500 tracking-tight">
              Aura Horology
            </span>
            <p className="mt-2 text-sm text-gray-500 font-medium">
              © {new Date().getFullYear()} Aura Horology. Todos los derechos
              reservados.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
            <a
              href="#"
              className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-violet-600 transition-colors"
            >
              Política de Privacidad
            </a>
            <a
              href="#"
              className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-violet-600 transition-colors"
            >
              Términos de Servicio
            </a>
            <a
              href="#"
              className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-violet-600 transition-colors"
            >
              Contáctanos
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
