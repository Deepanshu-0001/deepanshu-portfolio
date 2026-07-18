import type { MetadataRoute } from 'next';
import {
  blogPosts,
  projects,
  siteConfig,
} from '@/data/site';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/about',
    '/experience',
    '/skills',
    '/services',
    '/projects',
    '/achievements',
    '/blog',
    '/contact',
    '/resume',
    '/privacy-policy',
    '/terms',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPages.map(
    function createEntry(path) {
      return {
        url: absoluteUrl(path || '/'),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7,
      };
    }
  );

  const projectEntries: MetadataRoute.Sitemap = projects.map(
    function createProjectEntry(project) {
      return {
        url: absoluteUrl('/projects/' + project.slug),
        changeFrequency: 'monthly',
        priority: project.featured ? 0.8 : 0.65,
      };
    }
  );

  const articleEntries: MetadataRoute.Sitemap = blogPosts
    .filter(function published(post) {
      return !post.isDraft && Boolean(post.publishedAt);
    })
    .map(function createArticleEntry(post) {
      return {
        url: absoluteUrl('/blog/' + post.slug),
        lastModified: post.updatedAt || post.publishedAt || undefined,
        changeFrequency: 'monthly',
        priority: 0.7,
      };
    });

  void siteConfig;

  return [
    ...staticEntries,
    ...projectEntries,
    ...articleEntries,
  ];
}
