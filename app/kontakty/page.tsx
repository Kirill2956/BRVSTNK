import ContactForm from '@/components/ContactForm';

export default function ContactsPage() {
  return (
    <>
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h1 className="heading-xl mb-12">КОНТАКТЫ</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Свяжитесь с нами</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Телефон / WhatsApp</p>
                    <a href="tel:+79687346896" className="text-3xl font-bold hover:text-[#A4E834] transition-colors">
                      +7 968 734 68 96
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email</p>
                    <a href="mailto:info@merchstudio.ru" className="text-xl text-[#A4E834] hover:underline">
                      info@merchstudio.ru
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Адрес офиса</h3>
                <p className="text-lg">
                  Россия, Москва,<br />
                  ул. Краснобогатырская 2с4
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Время работы</h3>
                <p className="text-lg">
                  Понедельник - Пятница<br />
                  10:00 - 19:00
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Социальные сети</h3>
                <div className="flex gap-4">
                  <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <span className="font-bold text-sm">VK</span>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <span className="font-bold text-sm">YT</span>
                  </a>
                  <a href="https://t.me/yourtelegram" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <span className="font-bold text-sm">TG</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-300 rounded-lg aspect-square lg:aspect-auto flex items-center justify-center">
              <p className="text-gray-600">Карта (интеграция с Google Maps / Яндекс.Карты)</p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}

