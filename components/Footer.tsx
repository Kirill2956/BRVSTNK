import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Contact */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 80V40L35 50L50 40L65 50L80 40V80L65 70L50 80L35 70L20 80Z" fill="#A4E834"/>
                  <path d="M20 60V20L35 30L50 20L65 30L80 20V60L65 50L50 60L35 50L20 60Z" fill="#A4E834"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider">MERCH</span>
                <span className="text-xs tracking-widest">STUDIO</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <p className="text-4xl font-bold">+7 968 734 68 96</p>
              <div>
                <p className="text-sm">E-mail: <span className="text-[#A4E834]">info@merchstudio.ru</span></p>
                <p className="text-sm mt-2"><span className="font-bold">Адрес:</span> Россия, Москва,<br />ул. Краснобогатырская 2c4</p>
                <p className="text-sm mt-2"><span className="font-bold">Время работы:</span> Пн-Пт с 10:00 до 19:00</p>
              </div>
            </div>
          </div>

          {/* Quick Links 1 */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase">Навигация</h3>
            <ul className="space-y-2">
              <li><Link href="/merch-dlya-biznesa" className="text-sm hover:text-[#A4E834] transition-colors">Мерч для бизнеса</Link></li>
              <li><Link href="/portfolio" className="text-sm hover:text-[#A4E834] transition-colors">Портфолио</Link></li>
              <li><Link href="/proizvodstvo" className="text-sm hover:text-[#A4E834] transition-colors">Производство</Link></li>
              <li><Link href="/kontakty" className="text-sm hover:text-[#A4E834] transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase">Популярное</h3>
            <ul className="space-y-2">
              <li><Link href="/catalog/verhnyaya-odezhda" className="text-sm hover:text-[#A4E834] transition-colors">Пошив верхней одежды</Link></li>
              <li><Link href="/catalog/trikotazhnye-izdeliya" className="text-sm hover:text-[#A4E834] transition-colors">Пошив трикотажных изделий</Link></li>
              <li><Link href="/catalog/sportivnaya-odezhda" className="text-sm hover:text-[#A4E834] transition-colors">Пошив спортивной одежды</Link></li>
              <li><Link href="/catalog/golovnye-ubory" className="text-sm hover:text-[#A4E834] transition-colors">Пошив головных уборов</Link></li>
              <li><Link href="/catalog/verhnyaya-odezhda/vetrovki" className="text-sm hover:text-[#A4E834] transition-colors">Пошив вязаного трикотажа</Link></li>
              <li><Link href="/catalog/ryukzaki-i-sumki" className="text-sm hover:text-[#A4E834] transition-colors">Пошив сумок и рюкзаков</Link></li>
              <li><Link href="/suvenirnaya-produktsiya" className="text-sm hover:text-[#A4E834] transition-colors">Изготовление сувенирной продукции</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-gray-400">Copyright 2025 ©MERCH STUDIO</p>
          
          <div className="flex items-center gap-4">
            <Link href="https://vk.com" target="_blank" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <span className="text-sm font-bold">VK</span>
            </Link>
            <Link href="https://youtube.com" target="_blank" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <span className="text-sm font-bold">YT</span>
            </Link>
            <Link href="mailto:info@merchstudio.ru" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <span className="text-sm font-bold">@</span>
            </Link>
          </div>
          
          <Link href="/privacy" className="text-sm text-gray-400 hover:text-white underline">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}

