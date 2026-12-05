export function formatKs(amount: number): string {
  return `${new Intl.NumberFormat('en-US').format(amount)} Ks`;
}

/** 统一的测试展示价，正式价格由后台下发 */
export const DEFAULT_PRICE = 99999;
