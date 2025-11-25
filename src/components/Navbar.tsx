"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <Link href="/" className="text-xl font-bold text-blue-900 tracking-tight z-50" onClick={closeMenu}>
          SOLUSI<span className="text-blue-600">TRAFFIC</span>
        </Link>

        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600 items-center">
          <Link href="/#layanan" className="hover:text-blue-600 transition">Layanan SEO</Link>
          <Link href="/#harga" className="hover:text-blue-600 transition">Harga</Link>
          <Link 
            href="/jasa-pembuatan-website" 
            className={`transition ${pathname === '/jasa-pembuatan-website' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
          >
            Jasa Website ✨
          </Link>
          <Link href="/#faq" className="hover:text-blue-600 transition">FAQ</Link>
        </div>

        {/* CTA BUTTON (Desktop) */}
        <div className="hidden md:block">
            <Link 
                href="https://wa.me/6285600666157?text=Halo%20SolusiTraffic"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition shadow-md"
            >
                Hubungi Kami
            </Link>
        </div>

        {/* HAMBURGER BUTTON (Mobile Only) */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              // Icon Silang (Close)
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              // Icon Garis Tiga (Hamburger)
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {/* Tampilkan jika isOpen = true */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 shadow-xl flex flex-col p-4 space-y-4 animate-slide-down">
          <Link href="/#layanan" onClick={closeMenu} className="block text-gray-700 font-medium hover:text-blue-600">Layanan SEO</Link>
          <Link href="/#harga" onClick={closeMenu} className="block text-gray-700 font-medium hover:text-blue-600">Harga Paket</Link>
          <Link href="/#faq" onClick={closeMenu} className="block text-gray-700 font-medium hover:text-blue-600">FAQ</Link>
          <Link href="/jasa-pembuatan-website" onClick={closeMenu} className="block text-blue-600 font-bold bg-blue-50 p-2 rounded-lg">Jasa Pembuatan Website</Link>
          <hr className="border-gray-100"/>
          <Link 
             href="https://wa.me/6285600666157?text=Halo%20SolusiTraffic"
             className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-bold"
             onClick={closeMenu}
          >
             Chat WhatsApp
          </Link>
        </div>
      )}
    </nav>
  );
}