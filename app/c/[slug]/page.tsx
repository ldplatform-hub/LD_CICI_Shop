import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { getSubCategory, getTopCategory, productsByCategory, topCategories } from '@/lib/catalog';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const top = getTopCategory(slug);
  const sub = top ? undefined : getSubCategory(slug);

  if (!top && !sub) notFound();

  const items = productsByCategory(slug);
  const currentTop = top ?? topCategories.find((c) => c.children.some((x) => x.slug === slug));

  return (
    <div className="container-luxe py-12">
      <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-wider text-ash">
        <Link href="/" className="hover:text-rose"><T zh="首页" en="Home" /></Link>
        <span>/</span>
        {currentTop && (
          <>
            <Link href={`/c/${currentTop.slug}`} className="hover:text-rose">
              <T zh={currentTop.nameZh} en={currentTop.nameEn} />
            </Link>
            {sub && <span>/</span>}
          </>
        )}
        {sub && <span><T zh={sub.nameZh} en={sub.nameEn} /></span>}
      </div>

      <header className="mt-6 border-b border-ink/10 pb-6">
        <h1 className="font-display text-3xl md:text-4xl">
          {top ? <T zh={top.nameZh} en={top.nameEn} /> : sub ? <T zh={sub.nameZh} en={sub.nameEn} /> : null}
        </h1>
        <p className="mt-3 text-[11px] tracking-wider text-ash">
          {items.length} <T zh="件商品" en="products" />
        </p>
      </header>

      {currentTop && (
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          <Link
            href={`/c/${currentTop.slug}`}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-[11px] tracking-wider transition ${
              !sub ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ash hover:border-ink'
            }`}
          >
            <T zh="全部" en="All" />
          </Link>
          {currentTop.children.map((c) => (
            <Link
              key={c.slug}
              href={`/c/${c.slug}`}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-[11px] tracking-wider transition ${
                sub?.slug === c.slug ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ash hover:border-ink'
              }`}
            >
              {c.nameZh}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
        {items.map((p) => (
          <ProductCard key={p.sku} product={p} />
        ))}
      </div>
    </div>
  );
}
