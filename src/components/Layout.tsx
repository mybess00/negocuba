import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main className="bg-gradient-to-br from-orange-50 via-stone-100 to-amber-50">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
