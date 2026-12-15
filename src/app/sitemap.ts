import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/components`, priority: 0.9 },
    { url: `${SITE_URL}/saved`, priority: 0.8 },
    { url: `${SITE_URL}/about`, priority: 0.5 },
  ];
}
