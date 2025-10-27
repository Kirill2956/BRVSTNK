# 📦 Инструкция по установке и запуску

## Шаг 1: Установка Node.js

### Windows:

1. Скачайте установщик Node.js с официального сайта: https://nodejs.org/
2. Выберите версию **LTS** (Long Term Support) - рекомендуется для большинства пользователей
3. Запустите скачанный файл `.msi` и следуйте инструкциям установщика
4. После установки откройте PowerShell или Command Prompt и проверьте установку:

\`\`\`bash
node --version
npm --version
\`\`\`

Вы должны увидеть версии Node.js и npm.

### Альтернативный способ (через Chocolatey):

Если у вас установлен Chocolatey:

\`\`\`bash
choco install nodejs-lts
\`\`\`

## Шаг 2: Установка зависимостей проекта

Откройте PowerShell или Command Prompt в папке проекта `BRVSTNK`:

\`\`\`bash
cd C:\Users\kolos\Downloads\BRVSTNK
npm install
\`\`\`

Эта команда установит все необходимые зависимости из `package.json`.

⏳ **Ожидайте 2-5 минут**, в зависимости от скорости интернета.

## Шаг 3: Запуск проекта

После установки зависимостей запустите сервер разработки:

\`\`\`bash
npm run dev
\`\`\`

🎉 **Готово!** Сайт будет доступен по адресу: http://localhost:3000

## 🔧 Полезные команды

### Запуск в режиме разработки:
\`\`\`bash
npm run dev
\`\`\`

### Сборка для продакшена:
\`\`\`bash
npm run build
\`\`\`

### Запуск production версии:
\`\`\`bash
npm start
\`\`\`

### Проверка кода (ESLint):
\`\`\`bash
npm run lint
\`\`\`

## 📝 Настройка переменных окружения (опционально)

Создайте файл `.env.local` в корне проекта (скопируйте из `.env.example`):

\`\`\`bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP=+79687346896
NEXT_PUBLIC_TELEGRAM=@yourtelegram
\`\`\`

## 🚀 Деплой (развертывание в интернете)

### Vercel (рекомендуется):

1. Зарегистрируйтесь на https://vercel.com
2. Установите Vercel CLI:
   \`\`\`bash
   npm install -g vercel
   \`\`\`
3. Запустите деплой:
   \`\`\`bash
   vercel
   \`\`\`

### Netlify:

1. Зарегистрируйтесь на https://netlify.com
2. Перетащите папку проекта в дроп-зону на сайте Netlify
3. Или используйте Netlify CLI:
   \`\`\`bash
   npm install -g netlify-cli
   netlify deploy
   \`\`\`

## ❓ Возможные проблемы

### "npx не является внутренней или внешней командой"

**Решение:** Node.js не установлен или не добавлен в PATH. Переустановите Node.js.

### Ошибка "EACCES" или "permission denied"

**Решение (Windows):** Запустите PowerShell от имени администратора.

### Порт 3000 уже занят

**Решение:** Измените порт:
\`\`\`bash
npm run dev -- -p 3001
\`\`\`

### Долгая установка зависимостей

**Решение:** Используйте более быстрый менеджер пакетов:
\`\`\`bash
npm install -g pnpm
pnpm install
pnpm dev
\`\`\`

## 📞 Нужна помощь?

Если возникли проблемы, напишите мне или обратитесь к документации Next.js: https://nextjs.org/docs

