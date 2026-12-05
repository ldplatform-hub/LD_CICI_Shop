import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { bestsellers, brands, newProducts, stats, topCategories } from '@/lib/catalog';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-sand">
        <div className="container-luxe grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-[11px] tracking-luxe text-rose">
              <T zh="国际美妆零售 · 缅甸" en="International Beauty Retail · Myanmar" />
            </p>
            <h1 className="mt-5 font-display text-[38px] leading-[1.15] md:text-[56px]">
              <T zh="十大品牌，" en="Ten houses," />
              <br />
              <T zh="一处尽情挑选。" en="in one place." />
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ash">
              <T
                zh="CHANEL、DIOR、YSL、ESTÉE LAUDER、LANCÔME、GUERLAIN、SK-II、CLINIQUE、SHISEIDO、CLARINS —— 护肤、彩妆、香水，完整色号与规格。"
                en="CHANEL, DIOR, YSL, ESTÉE LAUDER, LANCÔME, GUERLAIN, SK-II, CLINIQUE, SHISEIDO, CLARINS — skincare, makeup and fragrance with full shade ranges."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/brands" className="btn-primary">
                <T zh="浏览全部品牌" en="Shop all brands" />
              </Link>
              <Link href="/new" className="btn-ghost">
                <T zh="新品专区" en="New arrivals" />
              </Link>
            </div>

            <div className="mt-10 flex gap-8 border-t border-ink/10 pt-6">
              {[
                { v: stats.products, zh: '件商品', en: 'products' },
                { v: stats.brands, zh: '个品牌', en: 'brands' },
                { v: stats.subCategories, zh: '个品类', en: 'categories' },
              ].map((s) => (
                <div key={s.zh}>
                  <div className="font-display text-2xl">{s.v}</div>
                  <div className="text-[11px] tracking-wider text-ash">
                    <T zh={s.zh} en={s.en} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              {['serum', 'lipstick', 'women-edp', 'cream'].map((slug) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={slug}
                  src={`/img/placeholder/${slug}.svg`}
                  alt={slug}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10">
        <div className="container-luxe no-scrollbar flex gap-8 overflow-x-auto py-5">
          {brands.map((b) => (
            <Link
              key={b.slug}
              href={`/brand/${b.slug}`}
              className="shrink-0 text-[12px] tracking-[0.2em] text-ink/60 transition hover:text-rose"
            >
              {b.nameEn}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-luxe py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] tracking-luxe text-rose">
              <T zh="热销榜" en="Bestsellers" />
            </p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl">
              <T zh="最多人选择" en="Most loved" />
            </h2>
          </div>
          <Link href="/products" className="text-[11px] tracking-widest text-ash hover:text-rose">
            <T zh="查看全部 →" en="View all →" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {bestsellers.slice(0, 10).map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container-luxe">
          <h2 className="mb-8 font-display text-2xl md:text-3xl">
            <T zh="按品类选购" en="Shop by category" />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {topCategories.map((c) => (
              <Link key={c.slug} href={`/c/${c.slug}`} className="group relative overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/img/placeholder/${c.children[0].slug}.svg`}
                  alt={c.nameZh}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/60 to-transparent p-5 text-ivory">
                  <div className="font-display text-xl"><T zh={c.nameZh} en={c.nameEn} /></div>
                  <div className="text-[11px] tracking-wider opacity-80">
                    {c.children.length} <T zh="个子分类" en="sub-categories" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] tracking-luxe text-rose">
              <T zh="新品专区" en="New in" />
            </p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl">
              <T zh="刚刚上架" en="Just arrived" />
            </h2>
          </div>
          <Link href="/new" className="text-[11px] tracking-widest text-ash hover:text-rose">
            <T zh="查看全部 →" en="View all →" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {newProducts.slice(0, 10).map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10">
        <div className="container-luxe grid gap-6 py-10 text-sm md:grid-cols-4">
          {[
            { zh: '正品保证', en: 'Authenticity guaranteed' },
            { zh: '缅甸全境配送', en: 'Nationwide delivery' },
            { zh: '7 天售后', en: '7-day after-sales' },
            { zh: '在线客服', en: 'Live support' },
          ].map((i) => (
            <div key={i.zh} className="text-center tracking-wider text-ash">
              <T zh={i.zh} en={i.en} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
