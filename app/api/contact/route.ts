import { NextResponse } from 'next/server';
import { ContactFormData } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json();

    // Валидация данных
    if (!body.name || !body.phone || !body.agreed) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Здесь можно добавить:
    // 1. Отправку email
    // 2. Сохранение в базу данных
    // 3. Отправку в CRM
    // 4. Отправку в Telegram bot

    console.log('New contact form submission:', body);

    // Имитация отправки
    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json(
      { message: 'Form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit form' },
      { status: 500 }
    );
  }
}

