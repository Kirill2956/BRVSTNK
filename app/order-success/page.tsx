'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <section className="py-20 bg-gray-100 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg p-12 text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-[#A4E834] rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-12 h-12 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl md:text-4xl font-black uppercase mb-4">
            ЗАКАЗ ОФОРМЛЕН!
          </h1>
          
          {orderId && (
            <p className="text-lg text-gray-600 mb-6">
              Номер вашего заказа: <span className="font-bold text-black">{orderId}</span>
            </p>
          )}

          <p className="text-lg mb-8">
            Спасибо за ваш заказ! Наш менеджер свяжется с вами<br />
            в ближайшее время для подтверждения деталей.
          </p>

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold mb-4">Что дальше?</h2>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#A4E834] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Менеджер свяжется с вами для подтверждения заказа</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#A4E834] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Обсудим детали доставки и оплаты</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#A4E834] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Подготовим ваш заказ в течение 3-5 рабочих дней</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#A4E834] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Доставим заказ по указанному адресу</span>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Вопросы по заказу? Свяжитесь с нами:</p>
            <p className="text-lg font-bold">
              <a href="tel:+79687346896" className="text-[#A4E834] hover:underline">
                +7 968 734 68 96
              </a>
            </p>
            <p className="text-sm">
              <a href="mailto:info@merchstudio.ru" className="text-[#A4E834] hover:underline">
                info@merchstudio.ru
              </a>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              Вернуться на главную
            </Link>
            <Link href="/catalog/verhnyaya-odezhda" className="btn-secondary">
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Загрузка...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

