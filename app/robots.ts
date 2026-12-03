import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/offer'] },
      // AI *training* crawlers can't copy the site's text and design into models.
      // (AI search/answer bots are still allowed, so the site can show up in them.)
      { userAgent: ['GPTBot', 'CCBot', 'Google-Extended', 'Applebot-Extended', 'anthropic-ai', 'ClaudeBot', 'Bytespider', 'meta-externalagent', 'cohere-training-data-crawler', 'Diffbot', 'Omgilibot', 'img2dataset'], disallow: '/' },
    ],
    sitemap: 'https://www.dnianalytics.com/sitemap.xml',
    host: 'https://www.dnianalytics.com',
  }
}
