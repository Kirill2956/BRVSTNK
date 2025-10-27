/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Для Docker деплоя
  output: 'standalone',
  // Оптимизация
  swcMinify: true,
  // Производственные настройки
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
}

module.exports = nextConfig

