'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-black text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-black">АДМИН-ПАНЕЛЬ</h1>
          <Link href="/" className="text-sm hover:text-[#A4E834] transition-colors">
            ← Вернуться на сайт
          </Link>
        </div>
      </header>

      {/* Dashboard */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Всего заказов</p>
            <p className="text-3xl font-black">{orders.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">В обработке</p>
            <p className="text-3xl font-black text-yellow-600">
              {orders.filter((o: any) => o.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Выполнено</p>
            <p className="text-3xl font-black text-green-600">
              {orders.filter((o: any) => o.status === 'completed').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Общая сумма</p>
            <p className="text-3xl font-black">
              {orders.reduce((acc: number, o: any) => acc + o.total, 0).toLocaleString()} ₽
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link 
            href="/admin/orders" 
            className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#A4E834] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg">ЗАКАЗЫ</h3>
                <p className="text-sm text-gray-600">Управление заказами</p>
              </div>
            </div>
          </Link>

          <Link 
            href="/admin/products" 
            className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#A4E834] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg">ТОВАРЫ</h3>
                <p className="text-sm text-gray-600">Управление каталогом</p>
              </div>
            </div>
          </Link>

          <Link 
            href="/admin/settings" 
            className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#A4E834] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg">НАСТРОЙКИ</h3>
                <p className="text-sm text-gray-600">Настройки сайта</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg p-6">
          <h2 className="text-2xl font-black mb-6">ПОСЛЕДНИЕ ЗАКАЗЫ</h2>
          
          {isLoading ? (
            <p className="text-center text-gray-600">Загрузка...</p>
          ) : orders.length === 0 ? (
            <p className="text-center text-gray-600">Заказов пока нет</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-bold">№ Заказа</th>
                    <th className="text-left py-3 px-4 font-bold">Клиент</th>
                    <th className="text-left py-3 px-4 font-bold">Телефон</th>
                    <th className="text-left py-3 px-4 font-bold">Сумма</th>
                    <th className="text-left py-3 px-4 font-bold">Статус</th>
                    <th className="text-left py-3 px-4 font-bold">Дата</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 10).map((order: any) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{order.id}</td>
                      <td className="py-3 px-4">{order.customerName}</td>
                      <td className="py-3 px-4">{order.customerPhone}</td>
                      <td className="py-3 px-4 font-bold">{order.total.toLocaleString()} ₽</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status === 'pending' ? 'Ожидает' :
                           order.status === 'processing' ? 'В работе' :
                           order.status === 'completed' ? 'Выполнен' :
                           'Отменен'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

