import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { getBrand, productsByBrand, topCategories } from '@/lib/catalog';

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const items = productsByBrand(slug);
  const groups = topCategories
    .map((top) => ({
      top,
      items: items.filter((p) => p.parent === top.slug),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="container-luxe py-12">
      <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-wider text-ash">
        <Link href="/brands" className="hover:text-rose"><T zh="全部品牌" en="All brands" /></Link>
        <span>/</span>
        <span>{brand.nameEn}</span>
      </div>

      <header className="mt-6 border-b border-ink/10 pb-8">
        <h1 className="font-display text-3xl tracking-[0.14em] md:text-4xl">{brand.nameEn}</h1>
        <p className="mt-2 text-sm text-ash">{brand.nameZh} · {brand.tagline}</p>
        <p className="mt-4 text-[11px] tracking-wider text-ash">
          {items.length} <T zh="件商品" en="products" /> · {brand.country} · <T zh="创立于" en="est." /> {brand.founded}
        </p>
      </header>

      {groups.map((g) => (
        <section key={g.top.slug} className="pt-10">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-xl">
              <T zh={g.top.nameZh} en={g.top.nameEn} />
              <span className="ml-2 text-[12px] tracking-wider text-ash">{g.items.length}</span>
            </h2>
            <Link href={`/c/${g.top.slug}`} className="text-[11px] tracking-widest text-ash hover:text-rose">
              <T zh="进入分类 →" en="Shop category →" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
            {g.items.map((p) => (
              <ProductCard key={p.sku} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
