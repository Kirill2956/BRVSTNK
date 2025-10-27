'use client';

import { useState } from 'react';
import { useCart } from '@/lib/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
    notes: '',
    paymentMethod: 'cash',
    agreed: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const orderData = {
        ...formData,
        items: cart,
        total: getTotalPrice(),
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const order = await response.json();
        clearCart();
        router.push(`/order-success?orderId=${order.id}`);
      } else {
        alert('Ошибка при оформлении заказа. Попробуйте еще раз.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Ошибка при оформлении заказа. Попробуйте еще раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <section className="py-20 bg-gray-100 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-black mb-4">КОРЗИНА ПУСТА</h1>
          <Link href="/catalog/verhnyaya-odezhda" className="btn-primary inline-block">
            Перейти в каталог
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-black uppercase mb-12">ОФОРМЛЕНИЕ ЗАКАЗА</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 space-y-6">
              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-black mb-6">КОНТАКТНАЯ ИНФОРМАЦИЯ</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2 uppercase">Ваше имя *</label>
                    <input
                      type="text"
                      required
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-[#A4E834] focus:outline-none transition-colors"
                      placeholder="Иван Иванов"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2 uppercase">Телефон *</label>
                    <input
                      type="tel"
                      required
                      value={formData.customerPhone}
                      onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                      className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-[#A4E834] focus:outline-none transition-colors"
                      placeholder="+7 (999) 123-45-67"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2 uppercase">Email</label>
                    <input
                      type="email"
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-[#A4E834] focus:outline-none transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className="pt-6 border-t border-gray-200">
                <h2 className="text-2xl font-black mb-6">ДОСТАВКА</h2>
                
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase">Адрес доставки</label>
                  <textarea
                    value={formData.deliveryAddress}
                    onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                    rows={3}
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-[#A4E834] focus:outline-none transition-colors"
                    placeholder="Укажите полный адрес доставки"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-6 border-t border-gray-200">
                <h2 className="text-2xl font-black mb-6">СПОСОБ ОПЛАТЫ</h2>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#A4E834] transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5"
                    />
                    <span className="font-bold">Наличными при получении</span>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#A4E834] transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5"
                    />
                    <span className="font-bold">Банковской картой</span>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#A4E834] transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={formData.paymentMethod === 'bank'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5"
                    />
                    <span className="font-bold">Банковский перевод (для юр. лиц)</span>
                  </label>
                </div>
              </div>

              {/* Additional Notes */}
              <div className="pt-6 border-t border-gray-200">
                <label className="block text-sm font-bold mb-2 uppercase">Комментарий к заказу</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={4}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-[#A4E834] focus:outline-none transition-colors"
                  placeholder="Дополнительная информация о заказе"
                />
              </div>

              {/* Agreement */}
              <div className="pt-6 border-t border-gray-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreed}
                    onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                    className="mt-1 w-5 h-5"
                  />
                  <span className="text-sm">
                    Я согласен с <Link href="/privacy" className="text-[#A4E834] underline">политикой конфиденциальности</Link> и даю согласие на обработку персональных данных
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Оформление...' : 'ОФОРМИТЬ ЗАКАЗ'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-black uppercase mb-6">ВАШ ЗАКАЗ</h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={`${item.productId}-${item.color}-${item.size}`} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <p className="font-bold">{item.name}</p>
                      {item.color && <p className="text-gray-600 text-xs">Цвет: {item.color}</p>}
                      {item.size && <p className="text-gray-600 text-xs">Размер: {item.size}</p>}
                      <p className="text-gray-600">× {item.quantity}</p>
                    </div>
                    <p className="font-bold">{item.price * item.quantity} ₽</p>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl mb-2">
                  <span className="font-bold">Итого:</span>
                  <span className="font-black">{getTotalPrice()} ₽</span>
                </div>
                <p className="text-xs text-gray-600">
                  Стоимость доставки будет рассчитана после оформления заказа
                </p>
              </div>

              <div className="text-xs text-gray-600 space-y-2">
                <p>✓ Безопасная оплата</p>
                <p>✓ Гарантия качества</p>
                <p>✓ Быстрая доставка</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

