'use client';

import type { CartLine } from '@/components/CartProvider';

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'packing'
  | 'shipped'
  | 'completed'
  | 'cancelled';

export type Order = {
  orderNo: string;
  createdAt: number;
  items: CartLine[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  customer: {
    name: string;
    phone: string;
    country: string;
    city: string;
    address: string;
    note: string;
  };
};

const KEY = 'cici.orders.v1';

export function readOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function writeOrders(orders: Order[]): void {
  window.localStorage.setItem(KEY, JSON.stringify(orders));
}

export function createOrderNo(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CICI-${stamp}-${rand}`;
}

export const STATUS_LABEL: Record<OrderStatus, { zh: string; en: string }> = {
  pending_payment: { zh: '待确认收款', en: 'Awaiting payment' },
  paid: { zh: '已收款', en: 'Paid' },
  packing: { zh: '备货中', en: 'Packing' },
  shipped: { zh: '已发货', en: 'Shipped' },
  completed: { zh: '已完成', en: 'Completed' },
  cancelled: { zh: '已取消', en: 'Cancelled' },
};
