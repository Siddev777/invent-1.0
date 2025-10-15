import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import { allProducts, allResources, Product } from 'contentlayer/generated';

export type ProductCategory = 'Smart TVs' | 'Kiosks' | 'Digital Standees' | 'Video Walls' | 'Interactive Panels';

export const productCategories: ProductCategory[] = [
  'Smart TVs',
  'Kiosks',
  'Digital Standees',
  'Video Walls',
  'Interactive Panels',
];

export const getProducts = () => allProducts.sort((a, b) => a.name.localeCompare(b.name));

export const getProductBySlug = (slug: string) => allProducts.find((product) => product.slug === slug);

export const getFeaturedProducts = (limit = 4) =>
  getProducts()
    .filter((product) => product.featured)
    .slice(0, limit);

export const getResources = () => allResources.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export const getRelatedProducts = (product: Product, limit = 3) =>
  getProducts()
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, limit);

export const getProductFilters = () => {
  const sizes = Array.from(new Set(getProducts().map((product) => product.size))).sort();
  const resolutions = Array.from(new Set(getProducts().map((product) => product.resolution))).sort();
  const orientations = Array.from(new Set(getProducts().map((product) => product.orientation))).sort();
  return { sizes, resolutions, orientations };
};

export const storeSubmission = async (type: 'contact' | 'quote', data: Record<string, unknown>) => {
  const filePath = path.join(process.cwd(), 'data', 'submissions', `${type}-${Date.now()}.json`);
  await fs.writeFile(filePath, JSON.stringify({ createdAt: new Date().toISOString(), ...data }, null, 2));
};
