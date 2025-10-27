import Link from 'next/link';

const categories = [
  {
    icon: '👕',
    title: 'ТРИКОТАЖНЫЕ\nИЗДЕЛИЯ',
    items: ['Футболки и поло', 'Толстовки и свитшоты', 'Худи', 'Лонгсливы'],
    slug: 'trikotazhnye-izdeliya'
  },
  {
    icon: '🎽',
    title: 'СПОРТИВНАЯ\nОДЕЖДА',
    items: ['Футболки', 'Шорты', 'Рашгарды', 'Леггинсы и лосины'],
    slug: 'sportivnaya-odezhda'
  },
  {
    icon: '☕',
    title: 'СУВЕНИРНАЯ\nПРОДУКЦИЯ',
    items: ['Ручки', 'Кружки', 'Шейкеры и бутылки', 'Термосы'],
    slug: 'suvenirnaya-produktsiya'
  },
  {
    icon: '🧥',
    title: 'ВЕРХНЯЯ\nОДЕЖДА',
    items: ['Жилеты', 'Ветровки', 'Дождевики', 'Куртки и пуховики'],
    slug: 'verhnyaya-odezhda'
  },
  {
    icon: '🧢',
    title: 'ГОЛОВНЫЕ\nУБОРЫ',
    items: ['Кепки и бейсболки', 'Снэпбеки', 'Панамы', 'Шапки'],
    slug: 'golovnye-ubory'
  },
  {
    icon: '🎒',
    title: 'РЮКЗАКИ И\nСУМКИ',
    items: ['Рюкзаки', 'Поясные сумки', 'Спортивные сумки'],
    slug: 'ryukzaki-i-sumki'
  },
];

export default function Catalog() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="heading-lg mb-4">КАТАЛОГ ПРОДУКЦИИ</h2>
          <p className="text-lg">
            Мы собрали в каталоге самые популярные<br />
            товары, чтобы ускорить создание мерча.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="border-2 border-black rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <Link href={`/catalog/${category.slug}`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 border-2 border-black rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-black uppercase leading-tight whitespace-pre-line pt-2">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm">
                  {category.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center text-sm font-bold">
                  Пошив {category.title.toLowerCase().split('\n')[0]}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

