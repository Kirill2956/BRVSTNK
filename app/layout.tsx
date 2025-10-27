import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { CartProvider } from "@/lib/context/CartContext";

export const metadata: Metadata = {
  title: "BRVSTNK - Интернет магазин одежды",
  description: "Разработка и производство мерча, одежды, бизнес сувениров и фирменного мерча",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="font-body">
        <CartProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingButtons />
        </CartProvider>
      </body>
    </html>
  );
}

