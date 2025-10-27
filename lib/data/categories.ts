import { Category } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    slug: 'suvenirnaya-produktsiya',
    name: 'Сувенирная продукция',
    icon: '☕',
    description: 'Брендированные ручки, кружки, бутылки, термосы и другие полезные сувениры',
    subcategories: [
      'Ручки',
      'Кружки',
      'Бутылки и шейкеры',
      'Термокружки и термосы',
      'Блокноты и ежедневники',
      'Флешки и повербанки',
    ]
  },
  {
    id: '2',
    slug: 'trikotazhnye-izdeliya',
    name: 'Трикотажные изделия',
    icon: '👕',
    description: 'Футболки, толстовки, худи и другая трикотажная одежда',
    subcategories: [
      'Футболки и поло',
      'Толстовки и свитшоты',
      'Худи',
      'Лонгсливы',
      'Рубашки',
      'Брюки и штаны',
    ]
  },
  {
    id: '3',
    slug: 'sportivnaya-odezhda',
    name: 'Спортивная одежда',
    icon: '🎽',
    description: 'Специализированная спортивная одежда для тренировок и соревнований',
    subcategories: [
      'Футболки',
      'Шорты',
      'Рашгарды',
      'Леггинсы и лосины',
      'Спортивные костюмы',
      'Парадные костюмы',
    ]
  },
  {
    id: '4',
    slug: 'verhnyaya-odezhda',
    name: 'Верхняя одежда',
    icon: '🧥',
    description: 'Куртки, ветровки, жилеты и другая верхняя одежда',
    subcategories: [
      'Жилеты',
      'Ветровки',
      'Дождевики',
      'Куртки и пуховики',
      'Бомберы',
      'Анораки',
    ]
  },
  {
    id: '5',
    slug: 'golovnye-ubory',
    name: 'Головные уборы',
    icon: '🧢',
    description: 'Кепки, бейсболки, шапки и другие головные уборы',
    subcategories: [
      'Кепки и бейсболки',
      'Снэпбеки',
      'Панамы',
      'Шапки',
      'Шарфы',
    ]
  },
  {
    id: '6',
    slug: 'ryukzaki-i-sumki',
    name: 'Рюкзаки и сумки',
    icon: '🎒',
    description: 'Рюкзаки, сумки и другие аксессуары для переноски',
    subcategories: [
      'Рюкзаки',
      'Поясные сумки',
      'Спортивные сумки',
    ]
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};

export const getAllCategories = (): Category[] => {
  return categories;
};

