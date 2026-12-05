'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { useLang } from '@/components/LangProvider';
import { formatKs } from '@/lib/format';
import { createOrderNo, readOrders, writeOrders, type Order } from '@/lib/orders';

export default function CheckoutPage() {
  const { t, lang } = useLang();
  const { lines, subtotal, clear, ready } = useCart();
  const [placed, setPlaced] = useState<Order | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    country: 'Myanmar',
    city: '',
    address: '',
    note: '',
  });
  const [error, setError] = useState('');

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) {
      setError(t('购物车是空的。', 'Your cart is empty.'));
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.city.trim() || !form.address.trim()) {
      setError(t('请填写收货人、电话、城市和详细地址。', 'Please fill in name, phone, city and address.'));
      return;
    }
    const order: Order = {
      orderNo: createOrderNo(),
      createdAt: Date.now(),
      items: lines,
      subtotal,
      shippingFee: 0,
      total: subtotal,
      status: 'pending_payment',
      customer: form,
    };
    writeOrders([order, ...readOrders()]);
    clear();
    setPlaced(order);
  };

  if (!ready) return <div className="container-luxe py-20 text-sm text-ash">…</div>;

  if (placed) {
    return (
      <div className="container-luxe py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-ink/10 bg-white p-8 text-center">
          <div className="font-display text-2xl">{t('订单已提交', 'Order placed')}</div>
          <p className="mt-3 text-sm leading-relaxed text-ash">
            {t(
              '订单号已生成。客服会在 24 小时内联系你确认收款方式与配送时间。',
              'Your order number is ready. Our team will contact you within 24 hours to confirm payment and delivery.',
            )}
          </p>
          <div className="mt-6 rounded-xl bg-sand/70 px-4 py-3 font-mono text-sm">{placed.orderNo}</div>
          <div className="mt-2 text-[11px] tracking-wider text-ash">
            {t('待确认收款', 'Awaiting payment confirmation')} · {formatKs(placed.total)}
          </div>
          <div className="mt-8 flex flex-col gap-2">
            <Link href="/orders" className="btn-primary">{t('查看我的订单', 'View my orders')}</Link>
            <Link href="/" className="btn-ghost">{t('继续购物', 'Continue shopping')}</Link>
          </div>
          <p className="mt-6 text-[10px] leading-relaxed text-ash">
            {t(
              '提示：当前订单保存在本机浏览器，数据库接入后会同步到后台。',
              'Note: this order is stored in this browser until the database is connected.',
            )}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12">
      <h1 className="font-display text-3xl">{t('结账', 'Checkout')}</h1>
      <p className="mt-2 text-sm text-ash">
        {t('本店不接第三方支付网关，提交订单后由客服确认收款。', 'No online payment gateway — our team confirms payment after ordering.')}
      </p>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">{t('收货人', 'Recipient')}</label>
              <input className="field" value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>
            <div>
              <label className="label">{t('联系电话', 'Phone')}</label>
              <input className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">{t('国家', 'Country')}</label>
              <input className="field" value={form.country} onChange={(e) => update('country', e.target.value)} />
            </div>
            <div>
              <label className="label">{t('城市 / 地区', 'City / Region')}</label>
              <input className="field" value={form.city} onChange={(e) => update('city', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">{t('详细地址', 'Address')}</label>
            <textarea className="field" rows={3} value={form.address} onChange={(e) => update('address', e.target.value)} />
          </div>
          <div>
            <label className="label">{t('订单备注', 'Note')}</label>
            <textarea className="field" rows={2} value={form.note} onChange={(e) => update('note', e.target.value)} />
          </div>
          {error && <p className="text-xs text-rose">{error}</p>}
        </div>

        <aside className="h-fit rounded-2xl bg-sand/70 p-6">
          <div className="text-[11px] tracking-luxe text-ash">{t('订单摘要', 'Order summary')}</div>
          <ul className="mt-4 space-y-3">
            {lines.map((l) => (
              <li key={l.variantSku} className="flex justify-between gap-3 text-xs">
                <span className="text-ash">
                  {lang === 'zh' ? l.nameZh : l.nameEn} × {l.quantity}
                </span>
                <span>{formatKs(l.price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-display text-lg">
            <span>{t('合计', 'Total')}</span>
            <span>{formatKs(subtotal)}</span>
          </div>
          <button type="submit" className="btn-primary mt-6 w-full">
            {t('提交订单', 'Place order')}
          </button>
          <p className="mt-3 text-[10px] leading-relaxed text-ash">
            {t('提交即表示同意由客服确认收款后安排发货。', 'Submitting means you agree to offline payment confirmation before dispatch.')}
          </p>
        </aside>
      </form>
    </div>
  );
}
