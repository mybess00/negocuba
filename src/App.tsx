import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Product } from './pages/Product';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
          </Routes>
        </main>
        
        <footer className="py-12 border-t border-black/5 bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-black/40">
              © 2024 Aura Horology. All rights reserved.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#" className="text-xs text-black/40 hover:text-black">Privacy Policy</a>
              <a href="#" className="text-xs text-black/40 hover:text-black">Terms of Service</a>
              <a href="#" className="text-xs text-black/40 hover:text-black">Contact Us</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
