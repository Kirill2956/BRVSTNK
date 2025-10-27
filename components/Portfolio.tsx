import Link from 'next/link';

const portfolioItems = [
  {
    title: 'НИВAKI',
    subtitle: 'Смотреть проект',
    image: '/images/portfolio/nivaki.jpg', // Placeholder
    bgColor: 'bg-gray-200'
  },
  {
    title: 'FRANK BY БАСТА',
    subtitle: 'Смотреть проект',
    image: '/images/portfolio/frank.jpg', // Placeholder
    bgColor: 'bg-gray-800'
  },
];

const clients = [
  'МОСЭНЕРГОСБЫТ',
  'GAZGOLDER',
  'ИНТЕР РАО',
  'ABSOLUTE CHAMPION AKHMAT',
  'РОСТЕХ',
  'SAMSUNG MOSCOW',
];

export default function Portfolio() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-sm uppercase tracking-wide mb-2">Наши работы</p>
          <h2 className="heading-lg mb-6">
            Мерч как способ<br />
            коммуникации
          </h2>
          <p className="text-lg max-w-xl">
            Предоставляем комплексное решение по производству<br />
            одежды, бизнес сувениров и фирменного мерча.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {portfolioItems.map((item, index) => (
            <Link 
              key={index}
              href="/portfolio" 
              className="group relative overflow-hidden rounded-lg aspect-[4/3] block"
            >
              <div className={`absolute inset-0 ${item.bgColor} group-hover:scale-105 transition-transform duration-500`}></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div></div>
                <div>
                  <h3 className="text-white text-3xl md:text-4xl font-black mb-2">{item.title}</h3>
                  <p className="text-white flex items-center gap-2">
                    {item.subtitle}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Clients */}
        <div className="text-center mb-8">
          <Link 
            href="/portfolio" 
            className="inline-flex items-center gap-2 border-2 border-black px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-black hover:text-white transition-colors"
          >
            Перейти в портфолио
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-12 opacity-60">
          {clients.map((client, index) => (
            <div key={index} className="text-lg font-bold tracking-wide">
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

