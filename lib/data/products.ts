import { Product, Color } from '../types';

export const baseColors: Color[] = [
  { name: 'Черный', hex: '#000000' },
  { name: 'Темно-синий', hex: '#1e3a5f' },
  { name: 'Серый', hex: '#9ca3af' },
  { name: 'Белый', hex: '#ffffff' },
  { name: 'Navy', hex: '#2c3e50' },
  { name: 'Синий', hex: '#3b82f6' },
  { name: 'Голубой', hex: '#60a5fa' },
  { name: 'Бордовый', hex: '#991b1b' },
  { name: 'Красный', hex: '#ef4444' },
  { name: 'Желтый', hex: '#fef08a' },
  { name: 'Хаки', hex: '#84a174' },
  { name: 'Зеленый', hex: '#86bc73' },
];

export const products: Product[] = [
  // Ветровки
  {
    id: '1',
    slug: 'vetrovki',
    name: 'Классическая ветровка',
    category: 'Верхняя одежда',
    categorySlug: 'verhnyaya-odezhda',
    description: 'Простая модель с боковыми карманами, без капюшона и без подклада, на молнии, ворот-стойка.',
    longDescription: 'Пошив ветровок на заказ – отличная возможность создать оригинальную униформу для работников компании, выделить команду на соревнованиях, провести рекламную кампанию в прохладную или дождливую погоду.',
    price: 2500,
    images: ['/images/products/windbreaker-1.jpg', '/images/products/windbreaker-2.jpg'],
    colors: baseColors,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Удобная и универсальная модель',
      'Разнообразие в цветовой гамме',
      'Высокое качество материалов',
      'Нанесение логотипа вашей компании'
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-01-01'
  },
  // Жилеты
  {
    id: '2',
    slug: 'zhilety',
    name: 'Утепленный жилет',
    category: 'Верхняя одежда',
    categorySlug: 'verhnyaya-odezhda',
    description: 'Стильный жилет с утеплителем, идеален для межсезонья.',
    longDescription: 'Жилеты на заказ - практичное решение для создания корпоративной униформы. Удобны в носке, не стесняют движений.',
    price: 3000,
    images: ['/images/products/vest-1.jpg', '/images/products/vest-2.jpg'],
    colors: baseColors.slice(0, 8),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Легкий утеплитель',
      'Удобные карманы',
      'Стильный дизайн',
      'Возможность брендирования'
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-01-02'
  },
  // Футболки
  {
    id: '3',
    slug: 'futbolki',
    name: 'Классическая футболка',
    category: 'Трикотажные изделия',
    categorySlug: 'trikotazhnye-izdeliya',
    description: 'Универсальная модель из качественного хлопка с круглым воротом.',
    longDescription: 'Пошив футболок на заказ - идеальное решение для промо-акций, корпоративных мероприятий и создания фирменного стиля.',
    price: 800,
    images: ['/images/products/tshirt-1.jpg', '/images/products/tshirt-2.jpg'],
    colors: baseColors,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Комфортная посадка',
      'Большой выбор цветов',
      '100% хлопок',
      'Различные виды нанесения'
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-01-03'
  },
  // Толстовки
  {
    id: '4',
    slug: 'tolstovki',
    name: 'Толстовка с капюшоном',
    category: 'Трикотажные изделия',
    categorySlug: 'trikotazhnye-izdeliya',
    description: 'Теплая толстовка с капюшоном, идеальна для холодной погоды.',
    longDescription: 'Толстовки на заказ - популярный вариант корпоративной одежды. Комфортны, практичны и всегда актуальны.',
    price: 1800,
    images: ['/images/products/hoodie-1.jpg', '/images/products/hoodie-2.jpg'],
    colors: baseColors.slice(0, 6),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Мягкий флис внутри',
      'Удобный капюшон',
      'Карман-кенгуру',
      'Плотный материал'
    ],
    inStock: true,
    featured: false,
    createdAt: '2025-01-04'
  },
  // Кепки
  {
    id: '5',
    slug: 'kepki',
    name: 'Бейсболка классическая',
    category: 'Головные уборы',
    categorySlug: 'golovnye-ubory',
    description: 'Классическая бейсболка с регулируемым ремешком.',
    longDescription: 'Бейсболки на заказ - отличный промо-товар и часть корпоративного стиля.',
    price: 500,
    images: ['/images/products/cap-1.jpg', '/images/products/cap-2.jpg'],
    colors: baseColors,
    sizes: ['Универсальный'],
    features: [
      'Регулируемый размер',
      'Вышивка или печать',
      'Качественные материалы',
      'Удобная посадка'
    ],
    inStock: true,
    featured: false,
    createdAt: '2025-01-05'
  },
  // Рюкзаки
  {
    id: '6',
    slug: 'ryukzaki',
    name: 'Городской рюкзак',
    category: 'Рюкзаки и сумки',
    categorySlug: 'ryukzaki-i-sumki',
    description: 'Вместительный городской рюкзак для повседневного использования.',
    longDescription: 'Рюкзаки на заказ - практичный корпоративный подарок, который будет использоваться ежедневно.',
    price: 2200,
    images: ['/images/products/backpack-1.jpg', '/images/products/backpack-2.jpg'],
    colors: baseColors.slice(0, 4),
    sizes: ['Универсальный'],
    features: [
      'Отделение для ноутбука',
      'Множество карманов',
      'Прочные материалы',
      'Эргономичные лямки'
    ],
    inStock: true,
    featured: false,
    createdAt: '2025-01-06'
  },
];

// Функции для работы с данными
export const getProductBySlug = (categorySlug: string, productSlug: string): Product | undefined => {
  return products.find(p => p.categorySlug === categorySlug && p.slug === productSlug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(p => p.categorySlug === categorySlug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const getAllProducts = (): Product[] => {
  return products;
};

