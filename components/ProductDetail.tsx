'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Product } from '@/lib/catalog';
import { getBrand } from '@/lib/catalog';
import { formatKs } from '@/lib/format';
import { useLang } from './LangProvider';
import { useCart } from './CartProvider';

export default function ProductDetail({ product }: { product: Product }) {
  const { t, lang } = useLang();
  const { add } = useCart();

  const brand = getBrand(product.brand);
  const [variantSku, setVariantSku] = useState(product.variants[0]?.sku ?? '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [gallery, setGallery] = useState(0);

  const variant = product.variants.find((v) => v.sku === variantSku) ?? product.variants[0];
  const inStock = (variant?.stock ?? 0) > 0;
  const images = [product.image, product.image, product.image];
  const angles = [t('正面', 'Front'), t('侧面', 'Side'), t('质地', 'Texture')];

  const handleAdd = () => {
    if (!variant || !inStock) return;
    add(
      {
        variantSku: variant.sku,
        productSku: product.sku,
        nameZh: product.nameZh,
        nameEn: product.nameEn,
        brandZh: brand?.nameZh ?? product.brand,
        brandEn: brand?.nameEn ?? product.brand,
        shadeNameZh: variant.shadeNameZh,
        shadeNameEn: variant.shadeNameEn,
        shadeHex: variant.shadeHex,
        sizeLabel: variant.sizeLabel,
        price: product.price,
        image: product.image,
      },
      qty,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <div className="overflow-hidden rounded-3xl bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[gallery]}
            alt={lang === 'zh' ? product.nameZh : product.nameEn}
            className="aspect-square w-full object-cover"
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setGallery(i)}
              className={`overflow-hidden rounded-xl border transition ${
                gallery === i ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={angles[i]} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
        <p className="mt-2 text-[10px] tracking-wider text-ash">
          {t('当前为分类示意图，正式商品图待品牌授权素材替换。', 'Illustration only; official imagery pending brand authorisation.')}
        </p>
      </div>

      <div>
        <Link href={`/brand/${product.brand}`} className="text-[11px] tracking-luxe text-rose">
          {lang === 'zh' ? brand?.nameZh : brand?.nameEn}
        </Link>
        <h1 className="mt-3 font-display text-2xl leading-snug md:text-3xl">
          {lang === 'zh' ? product.nameZh : product.nameEn}
        </h1>
        <div className="mt-2 text-xs tracking-wider text-ash">
          {product.series} · {product.model}
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs text-ash">
          <span>★ {product.rating.toFixed(1)}</span>
          <span>{product.reviewCount} {t('条评价', 'reviews')}</span>
          <span>{product.viewCount.toLocaleString()} {t('次浏览', 'views')}</span>
        </div>

        <div className="mt-6 font-display text-2xl">{formatKs(product.price)}</div>
        <div className="mt-1 text-[11px] tracking-wider text-ash">
          {t('测试展示价 · 后台可统一调整', 'Test display price · editable in admin')}
        </div>

        {product.variants.length > 1 && product.variants[0].shadeCode && (
          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] tracking-luxe text-ash">
                {t('色号', 'Shade')} · {lang === 'zh' ? variant?.shadeNameZh : variant?.shadeNameEn}
              </span>
              <span className="text-[11px] text-ash">{variant?.shadeCode}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.sku}
                  onClick={() => setVariantSku(v.sku)}
                  title={lang === 'zh' ? v.shadeNameZh ?? '' : v.shadeNameEn ?? ''}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
                    v.sku === variantSku ? 'border-ink' : 'border-transparent'
                  } ${v.stock === 0 ? 'opacity-35' : ''}`}
                >
                  <span className="h-6 w-6 rounded-full border border-ink/10" style={{ background: v.shadeHex ?? '#ddd' }} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-3 text-xs tracking-wider text-ash">
          <span className="text-ink/60">{t('规格', 'Size')}</span>
          <span className="rounded-full border border-ink/15 px-3 py-1">{variant?.sizeLabel ?? product.size}</span>
        </div>

        <div className="mt-5 text-xs">
          {inStock ? (
            <span className="text-ash">
              {t('现货', 'In stock')} · {t('剩余', 'left')} {variant?.stock}
            </span>
          ) : (
            <span className="text-rose">{t('暂时缺货，可联系客服登记补货通知', 'Sold out — ask support for a restock alert')}</span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full border border-ink/20">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-sm">−</button>
            <span className="w-8 text-center text-sm">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-sm">+</button>
          </div>
          <button onClick={handleAdd} disabled={!inStock} className="btn-primary flex-1 min-w-[180px]">
            {added ? t('已加入购物车', 'Added to cart') : t('加入购物车', 'Add to cart')}
          </button>
        </div>

        <Link href="/cart" className="btn-ghost mt-3 w-full">
          {t('前往购物车结账', 'Go to cart')}
        </Link>

        <div className="mt-10 space-y-4 border-t border-ink/10 pt-8 text-sm leading-relaxed text-ash">
          <div>
            <div className="mb-1 text-[11px] tracking-luxe text-ink">{t('商品介绍', 'About')}</div>
            <p>{lang === 'zh' ? product.descriptionZh : product.descriptionEn}</p>
          </div>
          <div>
            <div className="mb-1 text-[11px] tracking-luxe text-ink">{t('使用方法', 'How to use')}</div>
            <p>{t('取适量涂抹于面部，避开眼周，早晚使用。', 'Apply a moderate amount to the face, avoiding the eye area, morning and evening.')}</p>
          </div>
          <div>
            <div className="mb-1 text-[11px] tracking-luxe text-ink">{t('库存状态', 'Availability')}</div>
            <p>
              {product.variants.length} {t('个规格', 'variants')} ·{' '}
              {product.variants.reduce((n, v) => n + v.stock, 0)} {t('件可售', 'units available')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
