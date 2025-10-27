'use client';

import { useCart } from '@/lib/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <section className="py-20 bg-gray-100 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto">
            <svg className="w-24 h-24 mx-auto mb-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h1 className="text-3xl font-black mb-4">КОРЗИНА ПУСТА</h1>
            <p className="text-gray-600 mb-8">
              Добавьте товары в корзину, чтобы оформить заказ
            </p>
            <Link href="/catalog/verhnyaya-odezhda" className="btn-primary inline-block">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-black uppercase mb-12">КОРЗИНА</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.color}-${item.size}`} className="bg-white rounded-lg p-6 flex gap-6">
                {/* Product Image */}
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <span className="text-4xl">👕</span>
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  {item.color && (
                    <p className="text-sm text-gray-600">Цвет: {item.color}</p>
                  )}
                  {item.size && (
                    <p className="text-sm text-gray-600">Размер: {item.size}</p>
                  )}
                  <p className="text-lg font-bold mt-2">{item.price} ₽</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-8 h-8 border-2 border-black rounded flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                    >
                      −
                    </button>
                    <span className="text-lg font-bold w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-8 h-8 border-2 border-black rounded flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <p className="text-xl font-bold">
                    {item.price * item.quantity} ₽
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-black uppercase mb-6">ИТОГО</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Товары ({cart.reduce((acc, item) => acc + item.quantity, 0)} шт.)</span>
                  <span className="font-bold">{getTotalPrice()} ₽</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Доставка</span>
                  <span className="font-bold">Рассчитается при оформлении</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="flex justify-between text-xl">
                    <span className="font-black">ВСЕГО:</span>
                    <span className="font-black">{getTotalPrice()} ₽</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full text-center block mb-4">
                Оформить заказ
              </Link>

              <Link href="/catalog/verhnyaya-odezhda" className="text-center block text-sm hover:text-[#A4E834] transition-colors">
                ← Продолжить покупки
              </Link>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-600">
                  Нужна помощь? Свяжитесь с нами:<br />
                  <a href="tel:+79687346896" className="text-[#A4E834] hover:underline">+7 968 734 68 96</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

