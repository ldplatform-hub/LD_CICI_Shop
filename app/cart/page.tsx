'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { useLang } from '@/components/LangProvider';
import { formatKs } from '@/lib/format';

export default function CartPage() {
  const { t, lang } = useLang();
  const { lines, setQty, remove, subtotal, ready } = useCart();

  if (!ready) {
    return <div className="container-luxe py-20 text-sm text-ash">{t('正在载入购物车…', 'Loading cart…')}</div>;
  }

  return (
    <div className="container-luxe py-12">
      <h1 className="font-display text-3xl">
        {t('购物车', 'Shopping cart')}
      </h1>

      {lines.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center">
          <p className="text-sm text-ash">{t('购物车还是空的。', 'Your cart is empty.')}</p>
          <Link href="/brands" className="btn-primary mt-6">
            {t('去逛逛', 'Start shopping')}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {lines.map((l) => (
              <div key={l.variantSku} className="flex gap-4 py-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.image} alt="" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="text-[10px] tracking-luxe text-ash">{lang === 'zh' ? l.brandZh : l.brandEn}</div>
                  <div className="mt-1 text-sm">{lang === 'zh' ? l.nameZh : l.nameEn}</div>
                  <div className="mt-1 text-[11px] text-ash">
                    {l.shadeNameZh ? `${lang === 'zh' ? l.shadeNameZh : l.shadeNameEn} · ` : ''}
                    {l.sizeLabel}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-ink/20">
                      <button onClick={() => setQty(l.variantSku, l.quantity - 1)} className="px-3 py-1 text-sm">−</button>
                      <span className="w-7 text-center text-sm">{l.quantity}</span>
                      <button onClick={() => setQty(l.variantSku, l.quantity + 1)} className="px-3 py-1 text-sm">+</button>
                    </div>
                    <button onClick={() => remove(l.variantSku)} className="text-[11px] tracking-wider text-ash hover:text-rose">
                      {t('移除', 'Remove')}
                    </button>
                  </div>
                </div>
                <div className="text-right font-display text-sm">{formatKs(l.price * l.quantity)}</div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl bg-sand/70 p-6">
            <div className="text-[11px] tracking-luxe text-ash">{t('订单摘要', 'Order summary')}</div>
            <div className="mt-4 flex justify-between text-sm">
              <span>{t('商品小计', 'Subtotal')}</span>
              <span>{formatKs(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>{t('运费', 'Shipping')}</span>
              <span className="text-ash">{t('结算时确认', 'At checkout')}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-display text-lg">
              <span>{t('合计', 'Total')}</span>
              <span>{formatKs(subtotal)}</span>
            </div>
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              {t('去结算', 'Checkout')}
            </Link>
            <p className="mt-3 text-[10px] leading-relaxed text-ash">
              {t('本店不接第三方支付，下单后由客服确认收款。', 'No online payment gateway; our team confirms payment after ordering.')}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
