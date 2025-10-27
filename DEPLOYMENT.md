# 🚀 Инструкция по деплою (развертыванию) сайта

Ваш сайт готов к публикации в интернете! Вот несколько способов развернуть его.

---

## 🎯 Метод 1: Vercel (Рекомендуется) - БЕСПЛАТНО

**Vercel** - это платформа от создателей Next.js. Самый простой и быстрый способ.

### Шаг 1: Создайте аккаунт

1. Перейдите на https://vercel.com
2. Нажмите "Sign Up"
3. Войдите через GitHub (рекомендуется)

### Шаг 2: Загрузите код на GitHub

Если еще не загружали:

```bash
# Инициализируйте git
git init

# Добавьте все файлы
git add .

# Создайте коммит
git commit -m "Initial commit"

# Создайте репозиторий на GitHub и привяжите
git remote add origin https://github.com/ваш-username/brvstnk.git
git branch -M main
git push -u origin main
```

### Шаг 3: Разверните на Vercel

**Способ А: Через веб-интерфейс**

1. Войдите в Vercel
2. Нажмите "Add New Project"
3. Выберите ваш GitHub репозиторий
4. Vercel автоматически определит Next.js
5. Нажмите "Deploy"
6. Готово! 🎉

**Способ Б: Через командную строку**

```bash
# Установите Vercel CLI
npm install -g vercel

# Запустите деплой
vercel

# Для продакшен деплоя
vercel --prod
```

### Шаг 4: Настройте переменные окружения

В Vercel Dashboard:
1. Откройте ваш проект
2. Settings → Environment Variables
3. Добавьте переменные из `.env.example`:

```
NEXT_PUBLIC_SITE_URL=https://ваш-сайт.vercel.app
NEXT_PUBLIC_WHATSAPP=+79687346896
NEXT_PUBLIC_TELEGRAM=@yourtelegram
```

---

## 🌐 Метод 2: Netlify - БЕСПЛАТНО

### Шаг 1: Создайте аккаунт

1. Перейдите на https://netlify.com
2. Зарегистрируйтесь (лучше через GitHub)

### Шаг 2: Разверните сайт

**Способ А: Drag & Drop**

1. Соберите проект: `npm run build`
2. Перетащите папку `.next` на Netlify
3. Готово!

**Способ Б: Через GitHub**

1. Загрузите код на GitHub (см. выше)
2. В Netlify: "Add new site" → "Import from Git"
3. Выберите репозиторий
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy!

### Настройка для Next.js на Netlify

Создайте файл `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## ☁️ Метод 3: Railway - БЕСПЛАТНО

1. Зарегистрируйтесь на https://railway.app
2. "New Project" → "Deploy from GitHub repo"
3. Выберите репозиторий
4. Railway автоматически развернет ваш Next.js проект
5. Готово!

---

## 🐳 Метод 4: Docker + VPS (Для опытных)

### Создайте Dockerfile:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Разверните:

```bash
# Соберите образ
docker build -t brvstnk .

# Запустите контейнер
docker run -p 3000:3000 brvstnk
```

---

## 📱 Подключение домена

### На Vercel:

1. Settings → Domains
2. Добавьте ваш домен
3. Настройте DNS записи у вашего регистратора

### Пример DNS записей:

```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

---

## 🔒 Важные настройки после деплоя

### 1. Настройте переменные окружения

Все сервисы поддерживают переменные окружения. Добавьте:

```env
# Обязательные
NEXT_PUBLIC_SITE_URL=https://ваш-домен.com

# Опциональные
NEXT_PUBLIC_WHATSAPP=+79687346896
NEXT_PUBLIC_TELEGRAM=@yourtelegram
NEXT_PUBLIC_VK_URL=https://vk.com/yourpage
NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/@yourchannel

# Для продакшена
NODE_ENV=production
```

### 2. Настройте аналитику (опционально)

Добавьте Google Analytics или Yandex Metrika в `app/layout.tsx`:

```tsx
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID" />
```

### 3. Настройте SEO

Обновите `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "BRVSTNK - Интернет магазин одежды",
  description: "Ваше описание",
  keywords: "одежда, мерч, брендированная одежда",
  openGraph: {
    title: "BRVSTNK",
    description: "Описание для соцсетей",
    url: "https://ваш-домен.com",
    images: ["/og-image.jpg"],
  },
};
```

---

## ⚡ Оптимизация перед деплоем

### 1. Проверьте производительность

```bash
npm run build
npm start
```

Откройте Chrome DevTools → Lighthouse

### 2. Оптимизируйте изображения

Используйте WebP формат и компрессию.

### 3. Включите кеширование

В `next.config.js`:

```js
module.exports = {
  images: {
    domains: ['ваш-cdn.com'],
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
}
```

---

## 🔍 Проверка после деплоя

✅ Сайт открывается
✅ Все страницы работают
✅ Формы отправляются
✅ Корзина функционирует
✅ Адаптивный дизайн на мобильных
✅ Нет ошибок в консоли

---

## 🆘 Решение проблем

### "Build failed"
- Проверьте `npm run build` локально
- Убедитесь что все зависимости установлены
- Проверьте версию Node.js (должна быть 18+)

### "Page not found"
- Проверьте настройки `next.config.js`
- Убедитесь что используете App Router

### "API не работает"
- Проверьте переменные окружения
- Убедитесь что API routes правильно настроены

---

## 📊 Мониторинг

### Добавьте мониторинг ошибок:

**Sentry** (бесплатный план):
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

**Vercel Analytics**:
```bash
npm install @vercel/analytics
```

В `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🎉 Готово!

Ваш сайт теперь доступен в интернете!

**Следующие шаги:**

1. ✅ Добавьте реальные фотографии товаров
2. ✅ Настройте платежную систему
3. ✅ Подключите реальную базу данных
4. ✅ Настройте email-уведомления
5. ✅ Добавьте SSL-сертификат (автоматически на Vercel/Netlify)
6. ✅ Настройте резервное копирование

---

## 📞 Поддержка

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Railway Docs**: https://docs.railway.app

---

Создано для BRVSTNK 🚀

