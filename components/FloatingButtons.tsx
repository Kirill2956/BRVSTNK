'use client';

import Link from 'next/link';

export default function FloatingButtons() {
  return (
    <>
      {/* Order Button - Bottom Left */}
      <Link 
        href="#contact-form"
        className="fixed bottom-8 left-8 z-40 bg-[#A4E834] text-black px-6 py-3 rounded-full font-bold uppercase text-sm hover:bg-[#8ec629] transition-all hover:scale-105 shadow-lg"
      >
        Заказать мерч
      </Link>

      {/* Telegram Button - Bottom Right */}
      <Link 
        href="https://t.me/yourtelegram" 
        target="_blank"
        className="fixed bottom-8 right-8 z-40 bg-[#0088cc] w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-lg"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
        </svg>
      </Link>

      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-8 z-40 bg-white border-2 border-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}

