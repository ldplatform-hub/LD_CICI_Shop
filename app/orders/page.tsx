'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLang } from '@/components/LangProvider';
import { formatKs } from '@/lib/format';
import { readOrders, STATUS_LABEL, type Order } from '@/lib/orders';

export default function OrdersPage() {
  const { t, lang } = useLang();
  const [orders, setOrders] = useState<Order[]>([]);
  const [query, setQuery] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setOrders(readOrders());
    setLoaded(true);
  }, []);

  const filtered = query.trim()
    ? orders.filter((o) => o.orderNo.toLowerCase().includes(query.trim().toLowerCase()))
    : orders;

  return (
    <div className="container-luxe py-12">
      <h1 className="font-display text-3xl">{t('订单查询', 'Order tracking')}</h1>
      <p className="mt-2 text-sm text-ash">
        {t('输入订单号查询，或查看本机已提交的订单。', 'Search by order number, or review orders placed in this browser.')}
      </p>

      <div className="mt-6 flex max-w-md gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('例如 CICI-20250101-1234', 'e.g. CICI-20250101-1234')}
          className="field"
        />
      </div>

      {!loaded ? null : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center">
          <p className="text-sm text-ash">{t('还没有订单记录。', 'No orders yet.')}</p>
          <Link href="/brands" className="btn-primary mt-6">{t('去逛逛', 'Start shopping')}</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {filtered.map((o) => (
            <div key={o.orderNo} className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-sm">{o.orderNo}</div>
                  <div className="mt-1 text-[11px] tracking-wider text-ash">
                    {new Date(o.createdAt).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] tracking-wider text-rose">
                    {lang === 'zh' ? STATUS_LABEL[o.status].zh : STATUS_LABEL[o.status].en}
                  </div>
                  <div className="font-display text-sm">{formatKs(o.total)}</div>
                </div>
              </div>
              <ul className="mt-4 space-y-1 border-t border-ink/5 pt-3 text-xs text-ash">
                {o.items.map((i) => (
                  <li key={i.variantSku}>
                    {lang === 'zh' ? i.nameZh : i.nameEn} · {i.shadeNameZh ?? i.sizeLabel} × {i.quantity}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
