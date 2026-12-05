'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { useCart } from './CartProvider';

const NAV = [
  { href: '/', zh: '首页', en: 'Home' },
  { href: '/brands', zh: '全部品牌', en: 'Brands' },
  { href: '/c/skincare', zh: '护肤', en: 'Skincare' },
  { href: '/c/makeup', zh: '彩妆', en: 'Makeup' },
  { href: '/c/fragrance', zh: '香水', en: 'Fragrance' },
  { href: '/products', zh: '热门商品', en: 'Bestsellers' },
  { href: '/new', zh: '新品专区', en: 'New In' },
  { href: '/promotions', zh: '限时促销', en: 'Offers' },
];

export default function Header() {
  const { t, lang, toggle } = useLang();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/95 backdrop-blur">
      <div className="bg-ink text-ivory">
        <div className="container-luxe flex h-9 items-center justify-between text-[11px] tracking-luxe">
          <span>{t('缅甸全境配送 · 正品保证', 'Nationwide delivery in Myanmar · Authenticity guaranteed')}</span>
          <span className="hidden sm:block">{t('所有订单线下确认收款', 'All orders confirmed offline')}</span>
        </div>
      </div>

      <div className="container-luxe flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <span className="font-display text-xl tracking-[0.28em]">LD_CICI</span>
          <span className="ml-1 align-super text-[9px] tracking-luxe text-rose">SHOP</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[12px] tracking-[0.12em] text-ink/70 transition hover:text-rose"
            >
              {lang === 'zh' ? n.zh : n.en}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="rounded-full border border-ink/20 px-3 py-1.5 text-[11px] tracking-widest transition hover:border-ink"
            aria-label="切换语言"
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <Link
            href="/cart"
            className="relative rounded-full border border-ink/20 px-4 py-1.5 text-[11px] tracking-widest transition hover:border-ink"
          >
            {t('购物车', 'Cart')}
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      <div className="border-t border-ink/5 lg:hidden">
        <div className="container-luxe no-scrollbar flex gap-5 overflow-x-auto py-2.5">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="shrink-0 text-[12px] tracking-[0.1em] text-ink/70"
            >
              {lang === 'zh' ? n.zh : n.en}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
