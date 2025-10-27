import Link from 'next/link';

const projects = [
  {
    title: 'НИВAKI',
    category: 'Брендинг одежды',
    image: '/images/portfolio/nivaki.jpg',
  },
  {
    title: 'FRANK BY БАСТА',
    category: 'Streetwear коллекция',
    image: '/images/portfolio/frank.jpg',
  },
  {
    title: 'GAZGOLDER',
    category: 'Корпоративный мерч',
    image: '/images/portfolio/gazgolder.jpg',
  },
  {
    title: 'МОСЭНЕРГОСБЫТ',
    category: 'Униформа для компании',
    image: '/images/portfolio/mos.jpg',
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h1 className="heading-xl mb-6">ПОРТФОЛИО</h1>
          <p className="text-xl max-w-2xl">
            Наши работы — это истории успешных брендов<br />
            и довольных клиентов
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-gray-300">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <p className="text-white text-sm mb-2">{project.category}</p>
                  <h3 className="text-white text-3xl md:text-4xl font-black mb-4">{project.title}</h3>
                  <Link 
                    href="/portfolio/project" 
                    className="text-white flex items-center gap-2 hover:text-[#A4E834] transition-colors"
                  >
                    Смотреть проект
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="heading-lg mb-8">
            МЫ СОЗДАЕМ<br />
            ЗАПОМИНАЮЩИЙСЯ,<br />
            РЕНТАБЕЛЬНЫЙ МЕРЧ
          </h2>
          <Link href="#contact-form" className="btn-primary inline-block">
            Заказать расчет
          </Link>
        </div>
      </section>
    </>
  );
}

