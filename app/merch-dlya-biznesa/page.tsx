import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export default function BusinessMerchPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h1 className="heading-xl mb-8">
            Мерч для<br />
            бизнеса
          </h1>
          <p className="text-xl max-w-2xl">
            Создаем качественный корпоративный мерч,<br />
            который усилит ваш бренд и повысит<br />
            лояльность сотрудников и клиентов
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-lg mb-12">Почему мерч важен<br />для бизнеса?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-2 border-black rounded-lg p-8">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-2xl font-black mb-4">УЗНАВАЕМОСТЬ БРЕНДА</h3>
              <p className="text-gray-700">
                Фирменная одежда и аксессуары делают ваш бренд заметным 
                и запоминающимся
              </p>
            </div>

            <div className="border-2 border-black rounded-lg p-8">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-2xl font-black mb-4">КОМАНДНЫЙ ДУХ</h3>
              <p className="text-gray-700">
                Корпоративный мерч объединяет команду и создает 
                чувство принадлежности
              </p>
            </div>

            <div className="border-2 border-black rounded-lg p-8">
              <div className="text-6xl mb-4">📈</div>
              <h3 className="text-2xl font-black mb-4">МАРКЕТИНГОВЫЙ ИНСТРУМЕНТ</h3>
              <p className="text-gray-700">
                Качественный мерч работает как реклама и повышает 
                лояльность клиентов
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="heading-lg mb-12">Что мы предлагаем</h2>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-black mb-3">КОРПОРАТИВНАЯ УНИФОРМА</h3>
              <p className="text-gray-700 mb-4">
                Создаем стильную и комфортную униформу для сотрудников: 
                от офисной одежды до спецодежды
              </p>
              <Link href="/catalog/trikotazhnye-izdeliya" className="text-[#A4E834] font-bold hover:underline">
                Смотреть примеры →
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-black mb-3">ПРОМО-ПРОДУКЦИЯ</h3>
              <p className="text-gray-700 mb-4">
                Сувенирная продукция для клиентов и партнеров: 
                брендированные ручки, кружки, блокноты, термосы
              </p>
              <Link href="/catalog/suvenirnaya-produktsiya" className="text-[#A4E834] font-bold hover:underline">
                Смотреть каталог →
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-black mb-3">МЕРЧ ДЛЯ МЕРОПРИЯТИЙ</h3>
              <p className="text-gray-700 mb-4">
                Футболки, толстовки, кепки для корпоративных мероприятий, 
                конференций и выставок
              </p>
              <Link href="/catalog/golovnye-ubory" className="text-[#A4E834] font-bold hover:underline">
                Подробнее →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-lg mb-12">Как мы работаем</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'ЗАЯВКА', desc: 'Вы оставляете заявку или звоните нам' },
              { step: '02', title: 'РАСЧЕТ', desc: 'Подготавливаем коммерческое предложение' },
              { step: '03', title: 'ПРОИЗВОДСТВО', desc: 'Изготавливаем мерч с вашим логотипом' },
              { step: '04', title: 'ДОСТАВКА', desc: 'Доставляем готовую продукцию' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-black text-[#A4E834] mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}

