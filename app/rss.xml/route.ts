import {
  blogPosts,
  siteConfig,
} from '@/data/site';
import { absoluteUrl } from '@/lib/seo';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET() {
  const items = blogPosts
    .filter(function published(post) {
      return !post.isDraft && Boolean(post.publishedAt);
    })
    .map(function createItem(post) {
      const url = absoluteUrl('/blog/' + post.slug);

      return [
        '<item>',
        '<title>' + escapeXml(post.title) + '</title>',
        '<link>' + escapeXml(url) + '</link>',
        '<guid>' + escapeXml(url) + '</guid>',
        '<description>' + escapeXml(post.description) + '</description>',
        '<category>' + escapeXml(post.category) + '</category>',
        '<pubDate>' +
          new Date(post.publishedAt || '').toUTCString() +
          '</pubDate>',
        '</item>',
      ].join('');
    })
    .join('');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8" ?>',
    '<rss version="2.0">',
    '<channel>',
    '<title>' + escapeXml(siteConfig.name + ' Insights') + '</title>',
    '<link>' + escapeXml(siteConfig.url) + '</link>',
    '<description>' + escapeXml(siteConfig.description) + '</description>',
    '<language>en-IN</language>',
    items,
    '</channel>',
    '</rss>',
  ].join('');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control':
        'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
