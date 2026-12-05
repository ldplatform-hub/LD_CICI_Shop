import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import { featuredProducts, products } from '@/lib/catalog';

export const metadata = { title: '限时促销 · LD_CICI_Shop' };

const CAMPAIGNS = [
  {
    zh: '会员首单礼',
    en: 'First order gift',
    detailZh: '新会员首单满额赠小样套装',
    detailEn: 'Sample set with first order above threshold',
  },
  {
    zh: '满额赠品',
    en: 'Gift with purchase',
    detailZh: '单笔满额赠指定香氛小样',
    detailEn: 'Complimentary fragrance sample above threshold',
  },
  {
    zh: '套装组合',
    en: 'Bundle offer',
    detailZh: '护肤三步组合，组合价低于单买',
    detailEn: 'Three-step skincare bundle at a lower combined price',
  },
];

export default function PromotionsPage() {
  const promoProducts = [...featuredProducts, ...products].slice(0, 20);

  return (
    <div className="container-luxe py-12">
      <p className="text-[11px] tracking-luxe text-rose">
        <T zh="限时促销" en="Limited offers" />
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl">
        <T zh="正在进行中的活动" en="Live campaigns" />
      </h1>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {CAMPAIGNS.map((c) => (
          <div key={c.zh} className="rounded-2xl border border-ink/10 bg-white p-6">
            <div className="font-display text-lg">
              <T zh={c.zh} en={c.en} />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ash">
              <T zh={c.detailZh} en={c.detailEn} />
            </p>
            <p className="mt-4 text-[10px] tracking-wider text-ash">
              <T zh="活动规则由后台配置，含开始与结束时间" en="Rules configured in admin with start/end times" />
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
        {promoProducts.map((p) => (
          <ProductCard key={p.sku} product={p} />
        ))}
      </div>
    </div>
  );
}
