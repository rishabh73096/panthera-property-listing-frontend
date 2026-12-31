import type { MetadataRoute } from 'next';
import {
  fetchActivePropertiesForSitemap,
  getSiteUrl,
} from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const properties = await fetchActivePropertiesForSitemap();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/properties`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = properties.map((property) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${siteUrl}/properties/${property._id}`,
      changeFrequency: 'weekly',
      priority: 0.8,
    };

    if (property.updatedAt) {
      const parsed = new Date(property.updatedAt);
      if (!Number.isNaN(parsed.getTime())) {
        entry.lastModified = parsed;
      }
    }

    return entry;
  });

  return [...staticRoutes, ...propertyRoutes];
}
