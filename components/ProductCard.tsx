'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Product } from '@/lib/catalog';
import { getBrand } from '@/lib/catalog';
import { formatKs } from '@/lib/format';
import { useLang } from './LangProvider';
import { useCart } from './CartProvider';

export default function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useLang();
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const brand = getBrand(product.brand);
  const firstVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const inStock = product.variants.some((v) => v.stock > 0);
  const shade = product.variants.length > 1 && product.variants[0].shadeCode;

  const handleAdd = () => {
    if (!firstVariant) return;
    add({
      variantSku: firstVariant.sku,
      productSku: product.sku,
      nameZh: product.nameZh,
      nameEn: product.nameEn,
      brandZh: brand?.nameZh ?? product.brand,
      brandEn: brand?.nameEn ?? product.brand,
      shadeNameZh: firstVariant.shadeNameZh,
      shadeNameEn: firstVariant.shadeNameEn,
      shadeHex: firstVariant.shadeHex,
      sizeLabel: firstVariant.sizeLabel,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="group flex flex-col">
      <Link href={`/product/${product.sku}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={lang === 'zh' ? product.nameZh : product.nameEn}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
          <div className="absolute left-3 top-3 flex flex-col gap-1">
            {product.isNew && (
              <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] tracking-luxe text-ivory">NEW</span>
            )}
            {!inStock && (
              <span className="rounded-full bg-ash/80 px-2 py-0.5 text-[9px] tracking-luxe text-ivory">
                {t('缺货', 'SOLD OUT')}
              </span>
            )}
          </div>
          <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-2 py-0.5 text-[9px] tracking-wider text-ash">
            {t('示意图', 'Illustration')}
          </span>
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="text-[10px] tracking-luxe text-ash">
          {lang === 'zh' ? brand?.nameZh ?? '' : brand?.nameEn ?? ''}
        </div>
        <Link href={`/product/${product.sku}`} className="mt-1 line-clamp-2 text-[13px] leading-snug hover:text-rose">
          {lang === 'zh' ? product.nameZh : product.nameEn}
        </Link>
        <div className="mt-1 text-[11px] text-ash">
          {product.series} · {product.model}
        </div>

        {shade && (
          <div className="mt-2 flex items-center gap-1">
            {product.variants.slice(0, 6).map((v) => (
              <span
                key={v.sku}
                title={lang === 'zh' ? v.shadeNameZh ?? '' : v.shadeNameEn ?? ''}
                className="h-3 w-3 rounded-full border border-ink/10"
                style={{ background: v.shadeHex ?? '#ddd' }}
              />
            ))}
            <span className="ml-1 text-[10px] text-ash">{product.variants.length}{t(' 色', ' shades')}</span>
          </div>
        )}

        <div className="mt-2 text-[11px] text-ash">
          {firstVariant?.sizeLabel ?? product.size}
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <span className="font-display text-[15px]">{formatKs(product.price)}</span>
          <button
            onClick={handleAdd}
            disabled={!inStock}
            className="rounded-full border border-ink/25 px-3 py-1.5 text-[11px] tracking-wider transition hover:border-ink hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            {added ? t('已加入', 'Added') : t('加入购物车', 'Add')}
          </button>
        </div>
      </div>
    </div>
  );
}
