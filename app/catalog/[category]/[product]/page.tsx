import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import AddToCartButton from '@/components/AddToCartButton';
import { getProductBySlug } from '@/lib/data/products';

const productData: any = {
  'vetrovki': {
    title: 'Классическая ветровка',
    category: 'Верхняя одежда',
    description: 'Простая модель с боковыми карманами, без капюшона и без подклада, на молнии, ворот-стойка.',
    features: [
      'Удобная и универсальная модель',
      'Разнообразие в цветовой гамме',
      'Высокое качество материалов',
      'Нанесение логотипа вашей компании'
    ],
    longDescription: 'Пошив ветровок на заказ – отличная возможность создать оригинальную униформу для работников компании, выделить команду на соревнованиях, провести рекламную кампанию в прохладную или дождливую погоду.',
  },
  'futbolki': {
    title: 'Классическая футболка',
    category: 'Трикотажные изделия',
    description: 'Универсальная модель из качественного хлопка с круглым воротом.',
    features: [
      'Комфортная посадка',
      'Большой выбор цветов',
      '100% хлопок',
      'Различные виды нанесения'
    ],
    longDescription: 'Пошив футболок на заказ - идеальное решение для промо-акций, корпоративных мероприятий и создания фирменного стиля.',
  }
};

const baseColors = [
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

const printMethods = [
  {
    title: 'ВЫШИВКА',
    description: 'Классический способ нанесения логотипа. Долговечный, придает изделию премиальный вид.',
  },
  {
    title: '3D-ВЫШИВКА',
    description: 'Объемная вышивка с использованием специальной пены. Создает эффектный 3D эффект.',
  },
  {
    title: 'ШЕЛКОГРАФИЯ',
    description: 'Идеально подходит для больших тиражей. Яркие насыщенные цвета, высокая стойкость.',
  },
  {
    title: 'СУБЛИМАЦИЯ',
    description: 'Полноцветная печать на светлых тканях. Отличная детализация, не ощущается на ощупь.',
  },
  {
    title: 'FLEX',
    description: 'Термоперенос пленки. Подходит для небольших тиражей, яркие цвета.',
  },
];

export default function ProductPage({ 
  params 
}: { 
  params: { category: string; product: string } 
}) {
  const product = getProductBySlug(params.category, params.product);
  
  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-black">Товар не найден</h1>
        <Link href="/catalog/verhnyaya-odezhda" className="btn-primary inline-block mt-8">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const fallbackProduct = productData[params.product] || productData['vetrovki'];

  return (
    <>
      {/* Hero Section - Product Overview */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div>
              <h1 className="heading-lg mb-6">{product.name}</h1>
              <p className="text-lg mb-6">{product.description}</p>
              
              <ul className="space-y-3 mb-8">
                {product.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[#A4E834] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="text-gray-700 mb-8">{product.longDescription}</p>

              <AddToCartButton product={product} />
            </div>

            {/* Right - Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] bg-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-6xl">👕</span>
              </div>
              <div className="aspect-[3/4] bg-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-6xl">👕</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Base Colors Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-md mb-8">БАЗОВЫЕ ЦВЕТА</h2>
          <p className="text-lg mb-8">
            Вам доступна огромная цветовая гамма.<br />
            Если нужен конкретный цвет — пришлите<br />
            фото или номер пантона, и мы подберём<br />
            ближайший по цвету вариант.
          </p>

          <div className="flex flex-wrap gap-4">
            {baseColors.map((color, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div 
                  className="w-20 h-20 rounded-lg border-2 border-gray-300"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                ></div>
                <span className="text-xs text-center">{color.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-md mb-6">КАЧЕСТВО ИЗДЕЛИЙ</h2>
              <p className="text-lg mb-6">
                Мы используем только качественные материалы от проверенных поставщиков. 
                Каждое изделие проходит контроль качества перед отправкой клиенту.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A4E834] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Прочные швы и качественная фурнитура</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A4E834] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Сертифицированные материалы</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A4E834] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Тщательный контроль на каждом этапе</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gray-300 rounded-lg"></div>
              <div className="aspect-square bg-gray-300 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Print Methods Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-md mb-12">ВОЗМОЖНЫЕ ВАРИАНТЫ НАНЕСЕНИЯ</h2>

          <div className="space-y-4">
            {printMethods.map((method, index) => (
              <div 
                key={index}
                className="border-2 border-black rounded-lg p-6 hover:bg-gray-50 transition-colors group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-black mb-2 group-hover:text-[#A4E834] transition-colors">
                      {method.title}
                    </h3>
                    <p className="text-gray-700">{method.description}</p>
                  </div>
                  <svg className="w-8 h-8 flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Examples Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-md mb-12">ПРИМЕРЫ ДИЗАЙНА</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Example 1 */}
            <div className="relative aspect-[4/3] bg-gray-800 rounded-lg overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center text-6xl">
                👕
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xl font-bold">Проект 1</span>
              </div>
            </div>

            {/* Example 2 */}
            <div className="relative aspect-[4/3] bg-gray-800 rounded-lg overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center text-6xl">
                👕
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xl font-bold">Проект 2</span>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link 
              href="/portfolio"
              className="btn-secondary inline-block"
            >
              Смотреть все проекты
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
    </>
  );
}

export async function generateStaticParams() {
  return [
    { category: 'verhnyaya-odezhda', product: 'vetrovki' },
    { category: 'verhnyaya-odezhda', product: 'zhilety' },
    { category: 'trikotazhnye-izdeliya', product: 'futbolki' },
  ];
}

