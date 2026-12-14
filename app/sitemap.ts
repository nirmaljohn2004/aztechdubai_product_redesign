import { MetadataRoute } from 'next'
import { productDetails } from '@/lib/product-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = 'https://www.aztechmnc.com'
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE}/products`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/sectors`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/careers`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/blog/indoor-vs-outdoor-led-screens`,
      lastModified: new Date('2026-01-15'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/blog/pixel-pitch-explained`,
      lastModified: new Date('2026-02-10'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/blog/led-display-trends-dubai-2025`,
      lastModified: new Date('2026-02-20'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ]

  const productRoutes: MetadataRoute.Sitemap = Object.keys(productDetails).map((id) => ({
    url: `${BASE}/products/${id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...productRoutes]
}
