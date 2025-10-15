import { MetadataRoute } from 'next';
import { allProducts, allResources } from 'contentlayer/generated';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.nextrillion.example';

  const routes = ['', '/products', '/solutions', '/about', '/resources', '/support', '/contact', '/privacy', '/terms'].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.7,
  }));

  const productRoutes = allProducts.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const resourceRoutes = allResources.map((resource) => ({
    url: `${baseUrl}${resource.url}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...routes, ...productRoutes, ...resourceRoutes];
}
