import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/parent', '/api'],
      },
    ],
    sitemap: 'https://marinafootballclub.com/sitemap.xml',
    host: 'https://marinafootballclub.com',
  };
}
