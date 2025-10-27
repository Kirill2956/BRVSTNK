import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-black text-white min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-10"></div>
        {/* Placeholder for background image - you can add actual image later */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black"></div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-5xl">
          <h1 className="heading-xl mb-8">
            Разработка и<br />
            производство<br />
            мерча
          </h1>
          
          <p className="text-lg md:text-xl mb-10 max-w-2xl">
            Предоставляем комплексное решение<br />
            по производству одежды, бизнес<br />
            сувениров и фирменного мерча
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="#contact-form" className="btn-primary">
              Пройти опрос
            </Link>
            <Link href="#contact-form" className="btn-secondary">
              Заказать мерч
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

