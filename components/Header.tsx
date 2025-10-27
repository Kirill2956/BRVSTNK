'use client';

import Link from 'next/link';
import { useState } from 'react';
import MegaMenu from './MegaMenu';
import CartButton from './CartButton';

export default function Header() {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 80V40L35 50L50 40L65 50L80 40V80L65 70L50 80L35 70L20 80Z" fill="#A4E834"/>
                <path d="M20 60V20L35 30L50 20L65 30L80 20V60L65 50L50 60L35 50L20 60Z" fill="#A4E834"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-wider">MERCH</span>
              <span className="text-xs tracking-widest">STUDIO</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/merch-dlya-biznesa" className="text-sm uppercase tracking-wide hover:text-[#A4E834] transition-colors">
              Мерч для бизнеса
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setIsCatalogOpen(true)}
              onMouseLeave={() => setIsCatalogOpen(false)}
            >
              <button className="text-sm uppercase tracking-wide hover:text-[#A4E834] transition-colors flex items-center gap-1">
                Каталог
                <svg className={`w-4 h-4 transition-transform ${isCatalogOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isCatalogOpen && <MegaMenu />}
            </div>

            <Link href="/portfolio" className="text-sm uppercase tracking-wide hover:text-[#A4E834] transition-colors">
              Портфолио
            </Link>
            
            <Link href="/kontakty" className="text-sm uppercase tracking-wide hover:text-[#A4E834] transition-colors">
              Контакты
            </Link>
          </nav>

          {/* Cart Button */}
          <CartButton />

          {/* WhatsApp Button */}
          <Link 
            href="https://wa.me/79687346896" 
            target="_blank"
            className="hidden lg:block border-2 border-white px-6 py-2 rounded-full text-sm uppercase font-bold hover:bg-white hover:text-black transition-colors"
          >
            WhatsApp
          </Link>

          {/* Mobile Menu Button */}
          <button className="lg:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

