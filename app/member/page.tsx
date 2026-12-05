import Link from 'next/link';
import T from '@/components/T';

const TIERS = [
  { zh: '铜卡', en: 'Bronze', spend: '0 Ks', benefitZh: '生日礼 · 积分累计', benefitEn: 'Birthday gift · points accrual' },
  { zh: '银卡', en: 'Silver', spend: '500,000 Ks', benefitZh: '首单礼 · 专属活动', benefitEn: 'First-order gift · member events' },
  { zh: '金卡', en: 'Gold', spend: '1,500,000 Ks', benefitZh: '提前购 · 小样套装', benefitEn: 'Early access · sample sets' },
  { zh: '铂金卡', en: 'Platinum', spend: '3,000,000 Ks', benefitZh: '专属客服 · 优先发货', benefitEn: 'Dedicated support · priority dispatch' },
];

export default function MemberPage() {
  return (
    <div className="container-luxe py-12">
      <p className="text-[11px] tracking-luxe text-rose">
        <T zh="会员中心" en="Membership" />
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl">
        <T zh="积分与等级" en="Points and tiers" />
      </h1>

      <div className="mt-8 rounded-2xl border border-dashed border-ink/20 bg-white px-6 py-8 text-center">
        <p className="text-sm text-ash">
          <T
            zh="登录后即可查看积分、等级与优惠券。账户体系（Supabase Auth）尚未接入，当前为未登录状态。"
            en="Sign in to see points, tier and coupons. Authentication is not connected yet, so you are browsing as a guest."
          />
        </p>
        <button disabled className="btn-primary mt-5">
          <T zh="登录（待接入）" en="Sign in (pending)" />
        </button>
      </div>

      <h2 className="mt-14 font-display text-xl">
        <T zh="四个会员等级" en="Four tiers" />
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => (
          <div key={tier.zh} className="rounded-2xl bg-sand/60 p-6">
            <div className="font-display text-lg">
              <T zh={tier.zh} en={tier.en} />
            </div>
            <div className="mt-1 text-[11px] tracking-wider text-ash">
              <T zh="累计消费" en="Lifetime spend" /> {tier.spend}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ash">
              <T zh={tier.benefitZh} en={tier.benefitEn} />
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-ink/10 p-6">
          <div className="text-[11px] tracking-luxe text-ash">
            <T zh="积分规则" en="Points rules" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ash">
            <T
              zh="订单完成后按实付金额自动累计积分，由自动化规则执行，可在后台查看每次执行记录。"
              en="Points accrue automatically when an order completes, handled by an automation rule with a visible execution log."
            />
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 p-6">
          <div className="text-[11px] tracking-luxe text-ash">
            <T zh="优惠券" en="Coupons" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ash">
            <T zh="当前没有可用优惠券。" en="No coupons available right now." />
          </p>
          <Link href="/promotions" className="mt-4 inline-block text-[11px] tracking-widest text-rose">
            <T zh="查看活动 →" en="See offers →" />
          </Link>
        </div>
      </div>
    </div>
  );
}
