'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Что входит в производство мерча?',
    answer: 'В производство мерча входит полный цикл: от разработки дизайна до пошива готовых изделий с нанесением вашего логотипа.'
  },
  {
    question: 'Какая стоимость и способы доставки?',
    answer: 'Стоимость доставки рассчитывается индивидуально в зависимости от объема заказа и региона. Доступны курьерская доставка, самовывоз и транспортные компании.'
  },
  {
    question: 'Как брендируете изделия?',
    answer: 'Мы используем различные методы нанесения: вышивка, шелкография, термоперенос, сублимация, 3D-вышивка и другие техники в зависимости от материала и дизайна.'
  },
  {
    question: 'Как узнать стоимость мерча и сроки производства?',
    answer: 'Для расчета стоимости и сроков заполните форму на сайте или свяжитесь с нами по телефону/WhatsApp. Мы подготовим коммерческое предложение в течение 24 часов.'
  },
  {
    question: 'Какой минимальный объем заказа?',
    answer: 'Минимальный тираж зависит от типа изделия и способа нанесения. Обычно это от 10-20 штук. Для уточнения свяжитесь с нашим менеджером.'
  },
  {
    question: 'Какие способы оплаты?',
    answer: 'Принимаем оплату по безналичному расчету для юридических лиц, банковским переводом, а также наличными при самовывозе.'
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <h2 className="heading-lg mb-12">Часто задаваемые вопросы</h2>

        <div className="max-w-4xl">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-800">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg md:text-xl font-bold pr-8 group-hover:text-[#A4E834] transition-colors">
                  {faq.question}
                </span>
                <svg 
                  className={`w-6 h-6 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="pb-6 text-gray-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

