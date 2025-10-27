# 📝 Следующие шаги для развития проекта

Базовый интернет-магазин готов! Вот что можно добавить дальше:

---

## 🎨 1. Добавить реальные изображения

### Текущее состояние:
- Используются эмодзи-плейсхолдеры 👕

### Что сделать:
1. Подготовьте фотографии товаров (рекомендуется 1200x1600px)
2. Разместите их в `public/images/products/`
3. Обновите массив `products` в `lib/data/products.ts`

### Оптимизация изображений:
```bash
# Установите sharp для автоматической оптимизации
npm install sharp
```

Next.js автоматически оптимизирует изображения через компонент `<Image>`.

---

## 💳 2. Подключить платежную систему

### Вариант А: Stripe (международные платежи)

```bash
npm install stripe @stripe/stripe-js
```

Документация: https://stripe.com/docs/payments/checkout

### Вариант Б: Яндекс.Касса (для России)

```bash
npm install yookassa
```

Документация: https://yookassa.ru/developers

### Вариант В: ЮMoney

Документация: https://yoomoney.ru/docs

### Что нужно сделать:
1. Зарегистрируйтесь в выбранном сервисе
2. Получите API ключи
3. Обновите `app/api/payment/create-session/route.ts`
4. Добавьте ключи в `.env.local`

---

## 🗄️ 3. Подключить реальную базу данных

### Рекомендуемые варианты:

#### **PostgreSQL + Prisma** (рекомендуется)

```bash
npm install prisma @prisma/client
npx prisma init
```

Создайте схему в `prisma/schema.prisma`:

```prisma
model Product {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  description String
  price       Int
  category    String
  images      String[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Order {
  id            String   @id @default(cuid())
  customerName  String
  customerEmail String?
  customerPhone String
  total         Int
  status        String
  items         Json
  createdAt     DateTime @default(now())
}
```

#### **MongoDB + Mongoose**

```bash
npm install mongoose
```

#### **Supabase** (PostgreSQL + Realtime)

```bash
npm install @supabase/supabase-js
```

Бесплатный tier: https://supabase.com

#### **Firebase/Firestore**

```bash
npm install firebase
```

---

## 📧 4. Настроить Email-уведомления

### Вариант А: Nodemailer + Gmail

```bash
npm install nodemailer
```

```typescript
// lib/email.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendOrderConfirmation(order: Order) {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: order.customerEmail,
    subject: `Заказ #${order.id} принят`,
    html: `<h1>Спасибо за заказ!</h1>...`,
  });
}
```

### Вариант Б: SendGrid

```bash
npm install @sendgrid/mail
```

### Вариант В: Resend (современный)

```bash
npm install resend
```

Документация: https://resend.com/docs

---

## 🔐 5. Добавить аутентификацию для админ-панели

### NextAuth.js (рекомендуется)

```bash
npm install next-auth
```

Создайте `app/api/auth/[...nextauth]/route.ts`:

```typescript
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions = {
  providers: [
    CredentialsProvider({
      credentials: {
        username: { type: 'text' },
        password: { type: 'password' },
      },
      async authorize(credentials) {
        // Проверка учетных данных
        if (
          credentials?.username === process.env.ADMIN_USERNAME &&
          credentials?.password === process.env.ADMIN_PASSWORD
        ) {
          return { id: '1', name: 'Admin' };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: '/admin/login',
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

---

## 🔍 6. Добавить поиск товаров

### Простой поиск (frontend)

```typescript
// components/SearchBar.tsx
const [query, setQuery] = useState('');
const results = products.filter(p => 
  p.name.toLowerCase().includes(query.toLowerCase())
);
```

### Продвинутый поиск (Algolia)

```bash
npm install algoliasearch react-instantsearch
```

Документация: https://www.algolia.com/doc/

---

## 📊 7. Добавить аналитику

### Google Analytics

```bash
npm install @next/third-parties
```

В `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}
```

### Yandex Metrika

Добавьте скрипт в `app/layout.tsx`

---

## 🤖 8. Telegram бот для уведомлений

Создайте бота через @BotFather и получите токен.

```typescript
// lib/telegram.ts
export async function sendTelegramNotification(message: string) {
  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  
  await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
    }),
  });
}
```

Вызывайте при новом заказе:

```typescript
await sendTelegramNotification(
  `🛍 Новый заказ #${order.id}\n👤 ${order.customerName}\n💰 ${order.total} ₽`
);
```

---

## 📱 9. PWA (Progressive Web App)

```bash
npm install next-pwa
```

Создайте `next.config.js`:

```javascript
const withPWA = require('next-pwa')({
  dest: 'public',
});

module.exports = withPWA({
  // ваша конфигурация
});
```

---

## 🌐 10. Мультиязычность

```bash
npm install next-intl
```

Или используйте встроенную i18n в Next.js.

---

## 📦 11. Склад и остатки

Добавьте в схему товаров:

```typescript
interface Product {
  // ... existing fields
  stock: number;
  lowStockAlert: number;
  reserved: number; // зарезервировано в корзинах
}
```

Обновляйте остатки при оформлении заказа.

---

## 🚚 12. Интеграция с доставкой

### СДЭК API

Документация: https://www.cdek.ru/ru/integration/api

### Почта России API

Документация: https://www.pochta.ru/support/api

### DPD API

Документация: https://www.dpd.ru/integration

---

## 💬 13. Онлайн-чат

### Jivo Chat

Бесплатный виджет: https://www.jivo.ru

### Tawk.to

Бесплатный: https://www.tawk.to

Просто добавьте скрипт в `app/layout.tsx`

---

## 📈 14. A/B тестирование

### Vercel Edge Middleware

```typescript
// middleware.ts
import { NextResponse } from 'next/server';

export function middleware(request: Request) {
  const variant = Math.random() < 0.5 ? 'A' : 'B';
  const response = NextResponse.next();
  response.cookies.set('variant', variant);
  return response;
}
```

---

## 🎁 15. Программа лояльности

Добавьте:
- Накопительные баллы
- Промокоды
- Скидки для постоянных клиентов
- Реферальную программу

---

## ⭐ 16. Отзывы и рейтинги

```typescript
interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}
```

---

## 🔔 17. Push-уведомления

Используйте Firebase Cloud Messaging или OneSignal.

---

## 📊 18. CRM интеграция

- AmoCRM
- Bitrix24
- HubSpot

---

## 🎨 19. Конструктор дизайна

Позвольте клиентам создавать свой дизайн:
- Загрузка логотипов
- Выбор расположения
- Предпросмотр в реальном времени

---

## 🔒 20. Безопасность

### Добавьте:
- Rate limiting для API
- CSRF защиту
- SQL injection защиту (автоматически с Prisma)
- XSS защиту
- Helmet для заголовков безопасности

```bash
npm install helmet
```

---

## ✅ Приоритетный чеклист

**Критично для запуска:**
- [ ] Реальные фотографии товаров
- [ ] Платежная система
- [ ] Email-уведомления
- [ ] База данных
- [ ] SSL-сертификат (автоматически на Vercel)

**Важно:**
- [ ] Аутентификация админа
- [ ] Аналитика
- [ ] Telegram-уведомления
- [ ] Поиск товаров

**Желательно:**
- [ ] PWA
- [ ] Онлайн-чат
- [ ] Отзывы
- [ ] Программа лояльности

---

Выбирайте что нужно в первую очередь и внедряйте! 🚀

