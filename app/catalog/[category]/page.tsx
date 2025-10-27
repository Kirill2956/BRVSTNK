import Link from 'next/link';
import ContactForm from '@/components/ContactForm';

const categoryData: any = {
  'verhnyaya-odezhda': {
    title: 'ВЕРХНЯЯ ОДЕЖДА, КОТОРУЮ МЫ\nГОТОВЫ ПОШИТЬ ПОД ЗАКАЗ:',
    items: [
      {
        title: 'ВЕТРОВКИ',
        subtitle: 'Изучить пошив ветровок',
        slug: 'vetrovki',
        images: ['/images/windbreaker-1.jpg', '/images/windbreaker-2.jpg']
      },
      {
        title: 'ЖИЛЕТЫ',
        subtitle: 'Изучить пошив жилетов',
        slug: 'zhilety',
        images: ['/images/vest-1.jpg', '/images/vest-2.jpg']
      },
      {
        title: 'КУРТКИ И ПУХОВИКИ',
        subtitle: 'Изучить пошив толстовок и свитшотов',
        slug: 'kurtki-i-puhoviki',
        images: ['/images/jacket-1.jpg', '/images/jacket-2.jpg']
      },
    ]
  },
  'trikotazhnye-izdeliya': {
    title: 'ТРИКОТАЖНЫЕ ИЗДЕЛИЯ, КОТОРЫЕ МЫ\nГОТОВЫ ПОШИТЬ ПОД ЗАКАЗ:',
    items: [
      {
        title: 'ФУТБОЛКИ',
        subtitle: 'Изучить пошив футболок',
        slug: 'futbolki',
        images: ['/images/tshirt-1.jpg', '/images/tshirt-2.jpg']
      },
      {
        title: 'ТОЛСТОВКИ',
        subtitle: 'Изучить пошив толстовок',
        slug: 'tolstovki',
        images: ['/images/hoodie-1.jpg', '/images/hoodie-2.jpg']
      },
      {
        title: 'ХУДИ',
        subtitle: 'Изучить пошив худи',
        slug: 'hudi',
        images: ['/images/hoodie2-1.jpg', '/images/hoodie2-2.jpg']
      },
    ]
  },
};

export default function CategoryPage({ params }: { params: { category: string } }) {
  const data = categoryData[params.category] || categoryData['verhnyaya-odezhda'];

  return (
    <>
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg mb-16 whitespace-pre-line">
            {data.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.items.map((item: any, index: number) => (
              <Link 
                key={index}
                href={`/catalog/${params.category}/${item.slug}`}
                className="group bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Images */}
                <div className="aspect-square bg-gray-200 grid grid-cols-2 gap-1 p-4">
                  <div className="bg-gray-300 rounded-lg flex items-center justify-center">
                    <span className="text-6xl">👕</span>
                  </div>
                  <div className="bg-gray-300 rounded-lg flex items-center justify-center">
                    <span className="text-6xl">👕</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-black mb-2 group-hover:text-[#A4E834] transition-colors">
                    {item.title}
                  </h3>
                  <p className="flex items-center gap-2 text-sm">
                    {item.subtitle}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}

export async function generateStaticParams() {
  return [
    { category: 'verhnyaya-odezhda' },
    { category: 'trikotazhnye-izdeliya' },
    { category: 'sportivnaya-odezhda' },
    { category: 'golovnye-ubory' },
    { category: 'ryukzaki-i-sumki' },
    { category: 'suvenirnaya-produktsiya' },
  ];
}

