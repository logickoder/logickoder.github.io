import type { MetadataRoute } from 'next';
import projects from '@/data/projects';
import { asDir, site } from '@/data/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: [`${site.url}/sitemap.xml`, ...projects.flatMap((p) => (p.site?.sitemap ? [`${site.url}${asDir(p.site.path)}sitemap.xml`] : []))]
  };
}
