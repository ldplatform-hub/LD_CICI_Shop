#!/usr/bin/env node
/** 生成 18 张分类占位示意图，明确标注「示意图」。 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'public', 'img', 'placeholder');
mkdirSync(OUT, { recursive: true });

const TINT = {
  skincare: ['#EFE6DC', '#DCCFBE'],
  makeup: ['#F4E3E5', '#E2C4C9'],
  fragrance: ['#EAE6F0', '#CFC6DC'],
};

const SHAPE = {
  cleanser: `<rect x="330" y="240" width="140" height="300" rx="26" fill="currentColor" opacity="0.85"/><rect x="352" y="196" width="96" height="52" rx="10" fill="currentColor"/><rect x="330" y="330" width="140" height="70" fill="#fff" opacity="0.35"/>`,
  toner: `<rect x="340" y="230" width="120" height="310" rx="18" fill="currentColor" opacity="0.85"/><rect x="372" y="180" width="56" height="56" rx="8" fill="currentColor"/><circle cx="400" cy="385" r="42" fill="#fff" opacity="0.3"/>`,
  serum: `<rect x="345" y="270" width="110" height="270" rx="16" fill="currentColor" opacity="0.85"/><rect x="368" y="222" width="64" height="52" rx="8" fill="currentColor"/><path d="M400 222 L400 176 M382 190 h36" stroke="currentColor" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="345" y="360" width="110" height="60" fill="#fff" opacity="0.32"/>`,
  cream: `<ellipse cx="400" cy="300" rx="150" ry="52" fill="currentColor"/><path d="M250 300 v170 a150 52 0 0 0 300 0 V300" fill="currentColor" opacity="0.85"/><ellipse cx="400" cy="300" rx="122" ry="40" fill="#fff" opacity="0.3"/>`,
  mask: `<rect x="290" y="250" width="220" height="300" rx="14" fill="currentColor" opacity="0.85"/><path d="M290 320 h220" stroke="#fff" stroke-width="8" opacity="0.4"/><circle cx="400" cy="440" r="46" fill="#fff" opacity="0.28"/>`,
  'eye-cream': `<ellipse cx="400" cy="350" rx="112" ry="40" fill="currentColor"/><path d="M288 350 v90 a112 40 0 0 0 224 0 v-90" fill="currentColor" opacity="0.85"/><ellipse cx="400" cy="350" rx="86" ry="28" fill="#fff" opacity="0.3"/>`,
  sunscreen: `<rect x="352" y="280" width="96" height="270" rx="40" fill="currentColor" opacity="0.85"/><rect x="380" y="236" width="40" height="48" rx="8" fill="currentColor"/><circle cx="400" cy="400" r="26" fill="#fff" opacity="0.35"/>`,
  lipstick: `<rect x="352" y="400" width="96" height="180" rx="10" fill="currentColor" opacity="0.9"/><rect x="366" y="300" width="68" height="100" fill="currentColor"/><path d="M366 300 L400 214 L434 300 Z" fill="currentColor"/>`,
  foundation: `<rect x="330" y="290" width="140" height="250" rx="16" fill="currentColor" opacity="0.85"/><rect x="360" y="234" width="80" height="58" rx="8" fill="currentColor"/><rect x="330" y="380" width="140" height="56" fill="#fff" opacity="0.32"/>`,
  powder: `<rect x="270" y="330" width="260" height="150" rx="18" fill="currentColor" opacity="0.85"/><path d="M270 405 h260" stroke="#fff" stroke-width="6" opacity="0.5"/><circle cx="400" cy="372" r="26" fill="#fff" opacity="0.4"/>`,
  eyeshadow: `<rect x="250" y="320" width="300" height="170" rx="16" fill="currentColor" opacity="0.85"/><rect x="272" y="342" width="72" height="72" rx="6" fill="#fff" opacity="0.45"/><rect x="356" y="342" width="72" height="72" rx="6" fill="#fff" opacity="0.3"/><rect x="440" y="342" width="72" height="72" rx="6" fill="#fff" opacity="0.2"/>`,
  blush: `<circle cx="400" cy="410" r="120" fill="currentColor" opacity="0.85"/><circle cx="400" cy="410" r="76" fill="#fff" opacity="0.28"/><circle cx="400" cy="410" r="30" fill="currentColor" opacity="0.5"/>`,
  mascara: `<rect x="360" y="330" width="80" height="240" rx="12" fill="currentColor" opacity="0.9"/><rect x="374" y="238" width="52" height="96" rx="6" fill="currentColor"/><path d="M400 238 v-40" stroke="currentColor" stroke-width="8"/>`,
  eyeliner: `<rect x="376" y="270" width="48" height="270" rx="10" fill="currentColor" opacity="0.9"/><path d="M400 270 L400 200" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>`,
  'women-edp': `<rect x="330" y="300" width="140" height="230" rx="20" fill="currentColor" opacity="0.85"/><rect x="372" y="248" width="56" height="56" rx="6" fill="currentColor"/><rect x="356" y="212" width="88" height="40" rx="6" fill="currentColor"/>`,
  edt: `<rect x="345" y="320" width="110" height="210" rx="16" fill="currentColor" opacity="0.85"/><rect x="380" y="264" width="40" height="60" rx="6" fill="currentColor"/><circle cx="400" cy="400" r="34" fill="#fff" opacity="0.3"/>`,
  'gift-set': `<rect x="280" y="330" width="240" height="170" rx="12" fill="currentColor" opacity="0.85"/><rect x="280" y="286" width="240" height="52" rx="10" fill="currentColor"/><path d="M400 286 v214" stroke="#fff" stroke-width="10" opacity="0.5"/><path d="M400 286 c-30-40-80-20-46 0 M400 286 c30-40 80-20 46 0" stroke="#fff" stroke-width="8" fill="none" opacity="0.6"/>`,
  'home-fragrance': `<rect x="330" y="340" width="140" height="190" rx="14" fill="currentColor" opacity="0.85"/><path d="M400 340 v-70" stroke="currentColor" stroke-width="10"/><path d="M400 268 c-34 0-34-46 0-46 c34 0 34 46 0 46Z" fill="#fff" opacity="0.55"/>`,
};

const META = {
  cleanser: ['Cleanser', '洁面', 'skincare'],
  toner: ['Toner', '爽肤水', 'skincare'],
  serum: ['Serum', '精华液', 'skincare'],
  cream: ['Moisturizer', '面霜', 'skincare'],
  mask: ['Mask', '面膜', 'skincare'],
  'eye-cream': ['Eye Cream', '眼霜', 'skincare'],
  sunscreen: ['Sunscreen', '防晒', 'skincare'],
  lipstick: ['Lipstick', '口红', 'makeup'],
  foundation: ['Foundation', '粉底液', 'makeup'],
  powder: ['Powder', '粉饼', 'makeup'],
  eyeshadow: ['Eyeshadow', '眼影', 'makeup'],
  blush: ['Blush', '腮红', 'makeup'],
  mascara: ['Mascara', '睫毛膏', 'makeup'],
  eyeliner: ['Eyeliner', '眼线', 'makeup'],
  'women-edp': ['Eau de Parfum', '女士香水', 'fragrance'],
  edt: ['Eau de Toilette', '淡香水', 'fragrance'],
  'gift-set': ['Gift Set', '香水套装', 'fragrance'],
  'home-fragrance': ['Home Fragrance', '香氛产品', 'fragrance'],
};

let n = 0;
for (const [slug, [en, zh, group]] of Object.entries(META)) {
  const [c1, c2] = TINT[group];
  const shape = SHAPE[slug] ?? SHAPE.cream;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800" role="img" aria-label="${en} illustration">\n  <defs>\n    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0%" stop-color="${c1}"/>\n      <stop offset="100%" stop-color="${c2}"/>\n    </linearGradient>\n  </defs>\n  <rect width="800" height="800" fill="url(#bg)"/>\n  <circle cx="640" cy="150" r="190" fill="#ffffff" opacity="0.22"/>\n  <circle cx="150" cy="660" r="150" fill="#ffffff" opacity="0.16"/>\n  <g color="#8A7460">${shape}</g>\n  <text x="400" y="640" text-anchor="middle" font-family="Georgia, serif" font-size="30" letter-spacing="7" fill="#6F6459">${en.toUpperCase()}</text>\n  <text x="400" y="686" text-anchor="middle" font-family="PingFang SC, sans-serif" font-size="21" letter-spacing="5" fill="#8A7E74">${zh}</text>\n  <text x="400" y="736" text-anchor="middle" font-family="PingFang SC, sans-serif" font-size="17" letter-spacing="4" fill="#A2937F">示意图 · ILLUSTRATION</text>\n</svg>`;
  writeFileSync(join(OUT, `${slug}.svg`), svg, 'utf8');
  n++;
}
console.log(`已生成 ${n} 张分类占位示意图 → public/img/placeholder/`);
