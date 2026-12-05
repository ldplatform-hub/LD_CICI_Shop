import Link from 'next/link';
import T from '@/components/T';
import { brands } from '@/lib/catalog';

export const metadata = { title: '全部品牌 · LD_CICI_Shop' };

export default function BrandsPage() {
  return (
    <div className="container-luxe py-12">
      <p className="text-[11px] tracking-luxe text-rose">
        <T zh="全部品牌" en="All brands" />
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl">
        <T zh="十个品牌，各自的美学" en="Ten houses, ten philosophies" />
      </h1>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((b) => (
          <Link
            key={b.slug}
            href={`/brand/${b.slug}`}
            className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-ink/30 hover:shadow-sm"
          >
            <div className="font-display text-lg tracking-[0.16em]">{b.nameEn}</div>
            <div className="mt-1 text-xs tracking-wider text-ash">{b.nameZh}</div>
            <p className="mt-4 text-xs text-ash">{b.tagline}</p>
            <div className="mt-6 flex items-center justify-between text-[11px] tracking-wider text-ash">
              <span>
                {b.productCount} <T zh="件商品" en="products" /> · {b.country} · {b.founded}
              </span>
              <span className="text-rose opacity-0 transition group-hover:opacity-100">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
