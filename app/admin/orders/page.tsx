'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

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

  const filteredOrders = orders.filter((order: any) => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-black text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-black">УПРАВЛЕНИЕ ЗАКАЗАМИ</h1>
          <Link href="/admin" className="text-sm hover:text-[#A4E834] transition-colors">
            ← Назад к панели
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-bold transition-colors ${
                filter === 'all'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Все ({orders.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-2 rounded-full font-bold transition-colors ${
                filter === 'pending'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Ожидают ({orders.filter((o: any) => o.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilter('processing')}
              className={`px-6 py-2 rounded-full font-bold transition-colors ${
                filter === 'processing'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              В работе ({orders.filter((o: any) => o.status === 'processing').length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-6 py-2 rounded-full font-bold transition-colors ${
                filter === 'completed'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Выполнены ({orders.filter((o: any) => o.status === 'completed').length})
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-lg p-6">
          {isLoading ? (
            <p className="text-center text-gray-600">Загрузка...</p>
          ) : filteredOrders.length === 0 ? (
            <p className="text-center text-gray-600">Заказов не найдено</p>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order: any) => (
                <div key={order.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-[#A4E834] transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-mono text-sm text-gray-600 mb-1">Заказ #{order.id}</p>
                      <h3 className="text-xl font-black">{order.customerName}</h3>
                      <p className="text-sm text-gray-600">
                        {order.customerPhone} {order.customerEmail && `• ${order.customerEmail}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black">{order.total.toLocaleString()} ₽</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-sm font-bold mb-2">Товары:</p>
                    <ul className="space-y-1">
                      {order.items.map((item: any, idx: number) => (
                        <li key={idx} className="text-sm text-gray-700">
                          {item.name} × {item.quantity} {item.color && `(${item.color})`} {item.size && `[${item.size}]`}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {order.deliveryAddress && (
                    <div className="mb-4">
                      <p className="text-sm font-bold mb-1">Адрес доставки:</p>
                      <p className="text-sm text-gray-700">{order.deliveryAddress}</p>
                    </div>
                  )}

                  {order.notes && (
                    <div className="mb-4">
                      <p className="text-sm font-bold mb-1">Комментарий:</p>
                      <p className="text-sm text-gray-700">{order.notes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status === 'pending' ? 'Ожидает обработки' :
                       order.status === 'processing' ? 'В работе' :
                       order.status === 'completed' ? 'Выполнен' :
                       'Отменен'}
                    </span>

                    <div className="flex gap-2">
                      <a
                        href={`tel:${order.customerPhone}`}
                        className="px-4 py-2 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors"
                      >
                        Позвонить
                      </a>
                      {order.customerEmail && (
                        <a
                          href={`mailto:${order.customerEmail}`}
                          className="px-4 py-2 bg-[#A4E834] text-black rounded-lg text-sm font-bold hover:bg-[#8ec629] transition-colors"
                        >
                          Email
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

