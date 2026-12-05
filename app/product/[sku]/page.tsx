import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ProductDetail from '@/components/ProductDetail';
import T from '@/components/T';
import { getBrand, getProduct, relatedProducts } from '@/lib/catalog';

export default async function ProductPage({ params }: { params: Promise<{ sku: string }> }) {
  const { sku } = await params;
  const product = getProduct(sku);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const related = relatedProducts(product, 5);

  return (
    <div className="container-luxe py-10">
      <div className="mb-8 flex flex-wrap items-center gap-2 text-[11px] tracking-wider text-ash">
        <Link href="/" className="hover:text-rose"><T zh="首页" en="Home" /></Link>
        <span>/</span>
        <Link href={`/c/${product.parent}`} className="hover:text-rose">
          <T zh={product.parent === 'skincare' ? '护肤' : product.parent === 'makeup' ? '彩妆' : '香水'} en={product.parent} />
        </Link>
        <span>/</span>
        <Link href={`/brand/${product.brand}`} className="hover:text-rose">{brand?.nameEn}</Link>
        <span>/</span>
        <span className="text-ink/70">{product.model}</span>
      </div>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-20 border-t border-ink/10 pt-10">
          <h2 className="mb-6 font-display text-xl">
            <T zh="同类推荐" en="You may also like" />
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
            {related.map((p) => (
              <ProductCard key={p.sku} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
