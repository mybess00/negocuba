import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import Footer from "./Footer";
import { Toaster } from "sileo";

export default function Layout() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main className="bg-gradient-to-br from-orange-50 via-stone-100 to-amber-50">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-center"
        options={{
          fill: "#292524",
          duration: 2500,
        }}
      />
    </div>
  );
}
