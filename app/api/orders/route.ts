import { NextResponse } from 'next/server';
import { Order } from '@/lib/types';

// Временное хранилище заказов (в реальном приложении - база данных)
let orders: Order[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      items: body.items,
      total: body.total,
      status: 'pending',
      paymentStatus: 'pending',
      deliveryAddress: body.deliveryAddress,
      notes: body.notes,
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);

    // Здесь можно добавить отправку email уведомления
    // await sendOrderConfirmationEmail(newOrder);

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

