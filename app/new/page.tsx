import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { newProducts } from '@/lib/catalog';

export const metadata = { title: '新品专区 · LD_CICI_Shop' };

export default function NewPage() {
  return (
    <div className="container-luxe py-12">
      <p className="text-[11px] tracking-luxe text-rose">
        <T zh="新品专区" en="New in" />
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl">
        <T zh="本季刚上架" en="This season's arrivals" />
      </h1>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
        {newProducts.map((p) => (
          <ProductCard key={p.sku} product={p} />
        ))}
      </div>
    </div>
  );
}
