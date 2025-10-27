import Link from 'next/link';

const menuCategories = [
  {
    icon: '☕',
    title: 'СУВЕНИРНАЯ\nПРОДУКЦИЯ',
    items: [
      'Ручки',
      'Кружки',
      'Бутылки и шейкеры',
      'Термокружки и термосы',
      'Блокноты и ежедневники',
      'Флешки и повербанки',
    ],
    slug: 'suvenirnaya-produktsiya'
  },
  {
    icon: '👕',
    title: 'ТРИКОТАЖНЫЕ\nИЗДЕЛИЯ',
    items: [
      'Футболки и поло',
      'Толстовки и свитшоты',
      'Худи',
      'Лонгсливы',
      'Рубашки',
      'Брюки и штаны',
    ],
    slug: 'trikotazhnye-izdeliya'
  },
  {
    icon: '🎽',
    title: 'СПОРТИВНАЯ\nОДЕЖДА',
    items: [
      'Футболки',
      'Шорты',
      'Рашгарды',
      'Леггинсы и лосины',
      'Спортивные костюмы',
      'Парадные костюмы',
    ],
    slug: 'sportivnaya-odezhda'
  },
  {
    icon: '🧥',
    title: 'ВЕРХНЯЯ\nОДЕЖДА',
    items: [
      'Жилеты',
      'Ветровки',
      'Дождевики',
      'Куртки и пуховики',
      'Бомберы',
      'Анораки',
    ],
    slug: 'verhnyaya-odezhda'
  },
  {
    icon: '🧢',
    title: 'ГОЛОВНЫЕ\nУБОРЫ',
    items: [
      'Кепки и бейсболки',
      'Снэпбеки',
      'Панамы',
      'Шапки',
      'Шарфы',
    ],
    slug: 'golovnye-ubory'
  },
  {
    icon: '🎒',
    title: 'РЮКЗАКИ И\nСУМКИ',
    items: [
      'Рюкзаки',
      'Поясные сумки',
      'Спортивные сумки',
    ],
    slug: 'ryukzaki-i-sumki'
  },
];

export default function MegaMenu() {
  return (
    <div className="absolute left-0 right-0 top-full w-screen bg-white text-black shadow-2xl">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-6 gap-8">
          {menuCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <Link href={`/catalog/${category.slug}`} className="flex items-center gap-2 group">
                <div className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center text-2xl group-hover:bg-[#A4E834] transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xs font-black uppercase leading-tight whitespace-pre-line group-hover:text-[#A4E834] transition-colors">
                  {category.title}
                </h3>
              </Link>
              <ul className="space-y-2">
                {category.items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      href={`/catalog/${category.slug}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm hover:text-[#A4E834] transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

