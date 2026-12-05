import type { Metadata } from 'next';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import { CartProvider } from '@/components/CartProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SupportWidget from '@/components/SupportWidget';

export const metadata: Metadata = {
  title: 'LD_CICI_Shop · 国际美妆零售',
  description:
    'CHANEL、DIOR、YSL、ESTÉE LAUDER、LANCÔME、GUERLAIN、SK-II、CLINIQUE、SHISEIDO、CLARINS 十大品牌护肤、彩妆与香水。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body className="bg-ivory text-ink">
        <LangProvider>
          <CartProvider>
            <Header />
            <main className="min-h-[60vh]">{children}</main>
            <Footer />
            <SupportWidget />
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
