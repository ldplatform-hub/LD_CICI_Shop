'use client';

import { useEffect, useState } from 'react';
import { useLang } from './LangProvider';

type Msg = { id: string; from: 'customer' | 'staff'; text: string; at: number };

const STORAGE_KEY = 'cici.support.v1';

export default function SupportWidget() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setMessages(JSON.parse(raw) as Msg[]);
    } catch {
      /* 忽略损坏的本地记录 */
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `c-${Date.now()}`, from: 'customer', text, at: Date.now() }]);
    setDraft('');
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          from: 'staff',
          text: t(
            '已收到您的留言。客服上线后会在这里回复，也可以直接查看订单状态。',
            'Message received. Our team will reply here once online.',
          ),
          at: Date.now(),
        },
      ]);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-ivory shadow-lg transition hover:bg-rose"
        aria-label={t('在线客服', 'Customer service')}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 11.5a8.4 8.4 0 0 1-8.4 8.5 8.7 8.7 0 0 1-3.9-.9L3 21l1.9-5.5a8.4 8.4 0 0 1-.9-3.9A8.4 8.4 0 0 1 12.4 3 8.4 8.4 0 0 1 21 11.5Z" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[460px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
            <div>
              <div className="text-sm font-medium">{t('在线客服', 'Customer service')}</div>
              <div className="text-[10px] tracking-wider text-ash">{t('通常 5 分钟内回复', 'Usually replies within 5 min')}</div>
            </div>
            <button onClick={() => setOpen(false)} className="text-ash hover:text-ink" aria-label="关闭">
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ivory px-4 py-3">
            {messages.length === 0 && (
              <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-ash">
                {t(
                  '您好，这里是 LD_CICI_Shop 客服。可以咨询商品、色号、库存或订单状态。',
                  'Hello, welcome to LD_CICI_Shop. Ask us about products, shades, stock or orders.',
                )}
              </div>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.from === 'customer'
                    ? 'ml-auto max-w-[80%] rounded-xl bg-ink px-3 py-2 text-xs text-ivory'
                    : 'mr-auto max-w-[85%] rounded-xl bg-white px-3 py-2 text-xs text-ink'
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="border-t border-ink/10 p-3">
            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder={t('输入消息…', 'Type a message…')}
                className="flex-1 rounded-full border border-ink/15 px-3 py-2 text-xs outline-none focus:border-ink"
              />
              <button onClick={send} className="rounded-full bg-ink px-4 text-xs text-ivory">
                {t('发送', 'Send')}
              </button>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-ash">
              {t(
                '当前消息保存在本机浏览器；后台客服系统接入后会自动同步到管理端。',
                'Messages are stored in this browser until the support backend is connected.',
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
