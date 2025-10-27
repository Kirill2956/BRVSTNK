'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    agreed: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact-form" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Form */}
          <div>
            <h2 className="heading-lg mb-6">
              Давайте сделаем крутой<br />
              проект вместе!
            </h2>
            
            <p className="text-lg mb-8">
              Оставьте заявку на консультацию и мы свяжемся<br />
              с вами в ближайшее время, чтобы обсудить<br />
              все детали, рассчитать стоимость и сроки.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm mb-2 uppercase">Ваше имя</label>
                <input
                  type="text"
                  placeholder="ИВАН"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-2 border-white rounded-full px-6 py-4 focus:outline-none focus:border-[#A4E834] transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 uppercase">Ваш номер телефона</label>
                <input
                  type="tel"
                  placeholder="ВАШ НОМЕР ТЕЛЕФОНА"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-transparent border-2 border-white rounded-full px-6 py-4 focus:outline-none focus:border-[#A4E834] transition-colors"
                  required
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="privacy"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
                  className="mt-1 w-5 h-5"
                  required
                />
                <label htmlFor="privacy" className="text-sm">
                  СОГЛАСЕН(-А) С ПОЛИТИКОЙ КОНФИДЕНЦИАЛЬНОСТИ
                </label>
              </div>

              <button type="submit" className="btn-primary w-full md:w-auto">
                Заказать расчет
              </button>
            </form>
          </div>

          {/* Right Side - Contact Info */}
          <div className="space-y-8">
            <div>
              <p className="text-sm mb-2 uppercase">Либо свяжитесь с нами по WhatsApp:</p>
              <a href="tel:+79687346896" className="text-4xl md:text-5xl font-bold hover:text-[#A4E834] transition-colors">
                +7 968 734 68 96
              </a>
            </div>

            <div className="space-y-3">
              <p className="text-lg">
                E-mail: <a href="mailto:info@merchstudio.ru" className="text-[#A4E834] hover:underline">info@merchstudio.ru</a>
              </p>
              <p className="text-lg">
                <span className="font-bold">Адрес:</span> Россия, Москва,<br />
                ул. Краснобогатырская 2с4
              </p>
              <p className="text-lg">
                <span className="font-bold">Время работы:</span> Пн-Пт с 10:00 до 19:00
              </p>
            </div>

            <div className="flex gap-4">
              <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <span className="font-bold text-sm">VK</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <span className="font-bold text-sm">YT</span>
              </a>
              <a href="mailto:info@merchstudio.ru" className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <span className="font-bold text-sm">@</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

