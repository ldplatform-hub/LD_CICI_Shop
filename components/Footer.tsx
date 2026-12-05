'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="mt-20 border-t border-ink/10 bg-sand/50">
      <div className="container-luxe grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="font-display text-lg tracking-[0.28em]">LD_CICI</div>
          <p className="mt-3 text-xs leading-relaxed text-ash">
            {t(
              '国际美妆零售 · 十大品牌护肤、彩妆与香水。正品保证，缅甸全境配送。',
              'International beauty retail · ten luxury houses across skincare, makeup and fragrance.',
            )}
          </p>
        </div>
        <div>
          <div className="mb-3 text-[11px] tracking-luxe text-ash">{t('选购', 'Shop')}</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/brands" className="hover:text-rose">{t('全部品牌', 'All brands')}</Link></li>
            <li><Link href="/c/skincare" className="hover:text-rose">{t('护肤品', 'Skincare')}</Link></li>
            <li><Link href="/c/makeup" className="hover:text-rose">{t('彩妆', 'Makeup')}</Link></li>
            <li><Link href="/c/fragrance" className="hover:text-rose">{t('香水', 'Fragrance')}</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-[11px] tracking-luxe text-ash">{t('账户', 'Account')}</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/member" className="hover:text-rose">{t('会员中心', 'Membership')}</Link></li>
            <li><Link href="/orders" className="hover:text-rose">{t('订单查询', 'Order tracking')}</Link></li>
            <li><Link href="/cart" className="hover:text-rose">{t('购物车', 'Cart')}</Link></li>
            <li><Link href="/admin" className="hover:text-rose">{t('管理员后台', 'Admin')}</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-[11px] tracking-luxe text-ash">{t('客服', 'Support')}</div>
          <p className="text-sm leading-relaxed text-ash">
            {t('页面右下角在线客服，可直接咨询商品与订单。', 'Use the chat button at the bottom right.')}
          </p>
        </div>
      </div>
      <div className="border-t border-ink/10 py-6">
        <div className="container-luxe flex flex-wrap items-center justify-between gap-3 text-[11px] tracking-wider text-ash">
          <span>© {new Date().getFullYear()} LD_CICI_Shop</span>
          <span>{t('全部价格为测试展示价', 'Prices shown are test display prices')}</span>
        </div>
      </div>
    </footer>
  );
}
