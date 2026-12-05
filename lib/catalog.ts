import catalogJson from '@/data/catalog.json';

export type Variant = {
  sku: string;
  shadeCode: string | null;
  shadeNameEn: string | null;
  shadeNameZh: string | null;
  shadeHex: string | null;
  sizeLabel: string | null;
  volumeMl: number | null;
  stock: number;
};

export type Product = {
  sku: string;
  model: string;
  series: string;
  nameEn: string;
  nameZh: string;
  brand: string;
  category: string;
  parent: string;
  price: number;
  currency: string;
  size: string;
  isNew: boolean;
  isFeatured: boolean;
  isBestseller: boolean;
  rating: number;
  reviewCount: number;
  viewCount: number;
  descriptionZh: string;
  descriptionEn: string;
  image: string;
  variants: Variant[];
};

export type Brand = {
  slug: string;
  code: string;
  nameEn: string;
  nameZh: string;
  tagline: string;
  country: string;
  founded: number;
  sortOrder: number;
  productCount: number;
};

export type SubCategory = {
  slug: string;
  nameEn: string;
  nameZh: string;
  level: number;
  sortOrder: number;
  productCount: number;
};

export type TopCategory = {
  slug: string;
  nameEn: string;
  nameZh: string;
  level: number;
  sortOrder: number;
  children: SubCategory[];
};

type Catalog = {
  generatedAt: string;
  currency: string;
  brands: Brand[];
  categories: TopCategory[];
  products: Product[];
};

export const catalog = catalogJson as unknown as Catalog;

export const brands: Brand[] = catalog.brands;
export const topCategories: TopCategory[] = catalog.categories;
export const products: Product[] = catalog.products;

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getTopCategory(slug: string): TopCategory | undefined {
  return topCategories.find((c) => c.slug === slug);
}

export function getSubCategory(slug: string): SubCategory | undefined {
  for (const top of topCategories) {
    const found = top.children.find((c) => c.slug === slug);
    if (found) return found;
  }
  return undefined;
}

/** 分类页：支持一级分类（护肤/彩妆/香水）与二级分类（洁面/口红…） */
export function productsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug || p.parent === slug);
}

export function productsByBrand(slug: string): Product[] {
  return products.filter((p) => p.brand === slug);
}

export function getProduct(sku: string): Product | undefined {
  return products.find((p) => p.sku === sku);
}

export const featuredProducts = products.filter((p) => p.isFeatured);
export const newProducts = products.filter((p) => p.isNew);
export const bestsellers = [...products].sort((a, b) => b.viewCount - a.viewCount).slice(0, 20);

export function relatedProducts(product: Product, limit = 5): Product[] {
  return products
    .filter((p) => p.sku !== product.sku && p.category === product.category)
    .slice(0, limit);
}

export function variantWithStock(product: Product): Variant[] {
  return product.variants.filter((v) => v.stock > 0);
}

export function totalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

export const stats = {
  products: products.length,
  brands: brands.length,
  subCategories: topCategories.reduce((n, c) => n + c.children.length, 0),
};
