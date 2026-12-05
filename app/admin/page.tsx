'use client';

import { useEffect, useMemo, useState } from 'react';
import { brands, products, stats, topCategories } from '@/lib/catalog';
import { formatKs } from '@/lib/format';
import { readOrders, writeOrders, STATUS_LABEL, type Order, type OrderStatus } from '@/lib/orders';

type Tab = 'overview' | 'products' | 'orders' | 'members' | 'automation' | 'marketing' | 'support';

const TABS: { key: Tab; label: string }[] = [
  { key: 'overview', label: '概览' },
  { key: 'products', label: '商品管理' },
  { key: 'orders', label: '订单管理' },
  { key: 'members', label: '会员管理' },
  { key: 'automation', label: '自动化' },
  { key: 'marketing', label: '营销中心' },
  { key: 'support', label: '客服中心' },
];

const RULES = [
  ['new_order_admin_alert', '新订单通知管理员'],
  ['order_status_notify_customer', '订单状态通知客户'],
  ['low_stock_alert', '库存不足提醒'],
  ['out_of_stock_flag', '缺货自动标记'],
  ['promotion_auto_window', '促销自动启停'],
  ['points_on_complete', '完成后累计积分'],
  ['inactive_customer_followup', '久未复购回访'],
  ['restock_notify', '补货通知订阅客户'],
  ['bestseller_ranking', '热销榜自动生成'],
  ['ai_copywriting', 'AI 商品文案（需人工确认）'],
] as const;

const CHANNELS = ['Facebook', 'Instagram', 'TikTok', 'Telegram'];
const STATUSES: OrderStatus[] = ['pending_payment', 'paid', 'packing', 'shipped', 'completed', 'cancelled'];

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [rules, setRules] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');

  useEffect(() => {
    setOrders(readOrders());
    const raw = window.localStorage.getItem('cici.rules.v1');
    setRules(raw ? (JSON.parse(raw) as Record<string, boolean>) : {});
  }, []);

  const toggleRule = (key: string) => {
    const next = { ...rules, [key]: !(rules[key] ?? true) };
    setRules(next);
    window.localStorage.setItem('cici.rules.v1', JSON.stringify(next));
  };

  const setStatus = (orderNo: string, status: OrderStatus) => {
    const next = orders.map((o) => (o.orderNo === orderNo ? { ...o, status } : o));
    setOrders(next);
    writeOrders(next);
  };

  const filtered = useMemo(() => {
    const kw = search.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== 'all' && p.category !== cat && p.parent !== cat) return false;
      if (!kw) return true;
      return (
        p.nameZh.toLowerCase().includes(kw) ||
        p.nameEn.toLowerCase().includes(kw) ||
        p.model.toLowerCase().includes(kw)
      );
    });
  }, [search, cat]);

  const outOfStock = products.filter((p) => p.variants.every((v) => v.stock === 0)).length;
  const revenue = orders.reduce((n, o) => n + o.total, 0);
  const subs = topCategories.flatMap((c) => c.children);

  return (
    <div className="container-luxe py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
        <div>
          <h1 className="font-display text-2xl">LD_CICI 管理后台</h1>
          <p className="mt-1 text-[11px] tracking-wider text-ash">
            中文优先 · 本地演示模式（数据库接入前，订单与规则保存在当前浏览器）
          </p>
        </div>
        <div className="rounded-full border border-ink/15 px-3 py-1 text-[11px] tracking-wider text-ash">管理员：未登录</div>
      </div>

      <nav className="no-scrollbar mt-5 flex gap-1 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs tracking-wider transition ${
              tab === t.key ? 'bg-ink text-ivory' : 'text-ash hover:bg-sand'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 'overview' && (
        <section className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['订单数量', String(orders.length)],
              ['销售额', formatKs(revenue)],
              ['商品数', String(stats.products)],
              ['缺货商品', String(outOfStock)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-ink/10 bg-white p-5">
                <div className="text-[11px] tracking-wider text-ash">{label}</div>
                <div className="mt-2 font-display text-2xl">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="text-[11px] tracking-wider text-ash">分类商品分布</div>
              <ul className="mt-4 space-y-2 text-xs">
                {topCategories.map((c) => (
                  <li key={c.slug} className="flex justify-between">
                    <span>{c.nameZh}</span>
                    <span className="text-ash">
                      {products.filter((p) => p.parent === c.slug).length} 件 · {c.children.length} 个子分类
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="text-[11px] tracking-wider text-ash">品牌商品数</div>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {brands.map((b) => (
                  <li key={b.slug} className="flex justify-between">
                    <span>{b.nameEn}</span>
                    <span className="text-ash">{b.productCount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {tab === 'products' && (
        <section className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索商品名 / 型号" className="field max-w-xs" />
            <select value={cat} onChange={(e) => setCat(e.target.value)} className="field max-w-[200px]">
              <option value="all">全部分类</option>
              {topCategories.map((c) => (
                <optgroup key={c.slug} label={c.nameZh}>
                  <option value={c.slug}>{c.nameZh}（全部）</option>
                  {c.children.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.nameZh}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span className="text-[11px] text-ash">共 {filtered.length} 件</span>
          </div>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="bg-sand/60 text-[11px] tracking-wider text-ash">
                <tr>
                  {['型号', '商品', '品牌', '分类', '价格', '规格', '库存', '状态'].map((h) => (
                    <th key={h} className="px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 60).map((p) => {
                  const stock = p.variants.reduce((n, v) => n + v.stock, 0);
                  return (
                    <tr key={p.sku} className="border-t border-ink/5">
                      <td className="px-4 py-2.5 font-mono text-[11px] text-ash">{p.model}</td>
                      <td className="px-4 py-2.5">{p.nameZh}</td>
                      <td className="px-4 py-2.5 text-ash">{brands.find((b) => b.slug === p.brand)?.nameEn}</td>
                      <td className="px-4 py-2.5 text-ash">{subs.find((c) => c.slug === p.category)?.nameZh}</td>
                      <td className="px-4 py-2.5">{formatKs(p.price)}</td>
                      <td className="px-4 py-2.5 text-ash">{p.variants.length}</td>
                      <td className="px-4 py-2.5">{stock}</td>
                      <td className="px-4 py-2.5">{stock === 0 ? <span className="text-rose">缺货</span> : <span className="text-ash">在售</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-ash">
            当前为只读目录（数据来自种子文件）。新增、改价、上下架需要数据库接入后才能持久保存。
          </p>
        </section>
      )}

      {tab === 'orders' && (
        <section className="mt-8">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center text-sm text-ash">
              还没有订单。前台提交一次结账后，订单会出现在这里。
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.orderNo} className="rounded-2xl border border-ink/10 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-sm">{o.orderNo}</div>
                      <div className="mt-1 text-[11px] text-ash">
                        {o.customer.name} · {o.customer.phone} · {o.customer.city}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm">{formatKs(o.total)}</span>
                      <select
                        value={o.status}
                        onChange={(e) => setStatus(o.orderNo, e.target.value as OrderStatus)}
                        className="rounded-lg border border-ink/15 px-2 py-1 text-xs"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{STATUS_LABEL[s].zh}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1 border-t border-ink/5 pt-3 text-[11px] text-ash">
                    {o.items.map((i) => (
                      <li key={i.variantSku}>
                        {i.nameZh} · {i.shadeNameZh ?? i.sizeLabel} × {i.quantity} · {formatKs(i.price * i.quantity)}
                      </li>
                    ))}
                  </ul>
                  {o.customer.address && <div className="mt-2 text-[11px] text-ash">收货地址：{o.customer.address}</div>}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'members' && (
        <section className="mt-8 rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center">
          <p className="text-sm text-ash">会员体系需要账户登录（Supabase Auth）接入后启用：客户资料、等级、消费记录、积分流水、优惠券与标签。</p>
          <p className="mt-3 text-[11px] text-ash">表结构与等级逻辑已就绪（profiles / memberships / loyalty_points）。</p>
        </section>
      )}

      {tab === 'automation' && (
        <section className="mt-8">
          <div className="divide-y divide-ink/5 rounded-2xl border border-ink/10 bg-white">
            {RULES.map(([key, name]) => {
              const on = rules[key] ?? true;
              return (
                <div key={key} className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="text-sm">{name}</span>
                  <button
                    onClick={() => toggleRule(key)}
                    aria-pressed={on}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-ink' : 'bg-ink/20'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${on ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl border border-ink/10 bg-white p-5">
            <div className="text-[11px] tracking-wider text-ash">执行记录</div>
            <p className="mt-3 text-xs leading-relaxed text-ash">
              暂无执行记录。规则引擎（订单事件、库存阈值、定时任务）需要服务端运行环境与数据库写入权限，接入后每次执行会写入 automation_logs 表。
            </p>
          </div>
          <p className="mt-3 text-[11px] text-ash">安全约束：AI 文案规则只生成草稿，不会自动改价、退款或执行付款。</p>
        </section>
      )}

      {tab === 'marketing' && (
        <section className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {CHANNELS.map((c) => (
              <div key={c} className="rounded-2xl border border-ink/10 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm">{c}</span>
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-[10px] tracking-wider text-ash">未连接</span>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-ash">
                  未配置官方授权，无法发布。需在各平台创建开发者应用并完成审核。
                </p>
                <button disabled className="mt-4 rounded-full border border-ink/15 px-4 py-1.5 text-[11px] text-ash">
                  连接账号（待授权）
                </button>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-ash">
            区域推广（国家 / 地区 / 城市定向）、点击统计与订单归因在渠道连接后启用。不提供任何流量劫持或注入方式。
          </p>
        </section>
      )}

      {tab === 'support' && <SupportInbox />}
    </div>
  );
}

function SupportInbox() {
  const [messages, setMessages] = useState<{ id: string; from: 'customer' | 'staff'; text: string }[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem('cici.support.v1');
    if (raw) setMessages(JSON.parse(raw) as typeof messages);
  }, []);

  if (messages.length === 0) {
    return (
      <section className="mt-8 rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center">
        <p className="text-sm text-ash">暂无客户消息。</p>
        <p className="mt-2 text-[11px] text-ash">前台右下角客服发送的消息会记录在此浏览器中。</p>
      </section>
    );
  }

  return (
    <section className="mt-8 space-y-2 rounded-2xl border border-ink/10 bg-white p-5">
      {messages.map((m) => (
        <div key={m.id} className="text-xs">
          <span className={m.from === 'customer' ? 'text-ink' : 'text-rose'}>{m.from === 'customer' ? '客户' : '客服'}：</span>
          <span className="text-ash">{m.text}</span>
        </div>
      ))}
    </section>
  );
}
