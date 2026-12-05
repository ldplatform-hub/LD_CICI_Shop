import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { bestsellers } from '@/lib/catalog';

export const metadata = { title: '热门商品 · LD_CICI_Shop' };

export default function BestsellersPage() {
  return (
    <div className="container-luxe py-12">
      <p className="text-[11px] tracking-luxe text-rose">
        <T zh="热门商品" en="Bestsellers" />
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl">
        <T zh="按浏览量实时排序" en="Ranked by views" />
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ash">
        <T
          zh="榜单由后台自动化任务每小时生成一次，按商品访问量与成交热度排序。"
          en="This ranking is regenerated hourly by an automation task using views and sales velocity."
        />
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
        {bestsellers.map((p) => (
          <ProductCard key={p.sku} product={p} />
        ))}
      </div>
    </div>
  );
}
