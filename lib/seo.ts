import type { Metadata } from 'next';
import type { BlogPost, Project } from '@/data/site';
import {
  education,
  siteConfig,
  skillCategories,
} from '@/data/site';

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const base = siteConfig.url.replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : '/' + path;

  return base + normalizedPath;
}

export function metadataFor(
  title: string,
  description: string,
  path: string,
  options?: {
    noIndex?: boolean;
    type?: 'website' | 'article';
  }
): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title,
    description,
    keywords: siteConfig.keywords,
    alternates: {
      canonical,
    },
    robots: options?.noIndex
      ? {
          index: false,
          follow: false,
          noarchive: true,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      type: options?.type || 'website',
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: 'en_IN',
      images: [
        {
          url: absoluteUrl('/og.svg'),
          width: 1200,
          height: 630,
          alt: siteConfig.name + ' portfolio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl('/og.svg')],
    },
  };
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl('/#person'),
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: absoluteUrl(siteConfig.profileImage),
    sameAs: [
      siteConfig.linkedin,
      siteConfig.github,
      siteConfig.instagram,
    ].filter(Boolean),
    jobTitle: [
      'Entrepreneur',
      'Founder',
      'Web Developer',
      'Technology Consultant',
    ],
    knowsAbout: skillCategories.flatMap(function getSkills(category) {
      return category.skills.map(function getName(item) {
        return item.name;
      });
    }),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.institution,
    },
    affiliation: {
      '@type': 'Organization',
      '@id': absoluteUrl('/#scallar'),
      name: siteConfig.company.name,
      url: siteConfig.company.url || undefined,
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: 'en-IN',
    publisher: {
      '@id': absoluteUrl('/#person'),
    },
  };
}

export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': absoluteUrl('/#profile-page'),
    url: siteConfig.url,
    name: siteConfig.name + ' — Personal Portfolio',
    mainEntity: {
      '@id': absoluteUrl('/#person'),
    },
    isPartOf: {
      '@id': absoluteUrl('/#website'),
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': absoluteUrl('/#scallar'),
    name: siteConfig.company.name,
    url: siteConfig.company.url || siteConfig.url,
    founder: {
      '@id': absoluteUrl('/#person'),
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    serviceType: [
      'Web development',
      'Artificial intelligence',
      'Automation',
      'SEO',
      'Digital advertising',
      'Analytics',
      'Cloud and API integration',
      'Technology consulting',
    ],
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(function mapItem(item, index) {
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      };
    }),
  };
}

export function projectSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    url: absoluteUrl('/projects/' + project.slug),
    creator: {
      '@id': absoluteUrl('/#person'),
    },
    about: project.industry,
    keywords: project.technologies.join(', '),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Article', 'BlogPosting'],
    headline: post.title,
    description: post.description,
    url: absoluteUrl('/blog/' + post.slug),
    image: absoluteUrl('/og.svg'),
    author: {
      '@id': absoluteUrl('/#person'),
    },
    publisher: {
      '@id': absoluteUrl('/#person'),
    },
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    articleSection: post.category,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': absoluteUrl('/#website'),
    },
  };
}

export function readingTime(post: BlogPost): number {
  const text = post.sections
    .flatMap(function getSectionText(section) {
      return [
        section.heading,
        ...section.paragraphs,
        ...(section.bullets || []),
      ];
    })
    .join(' ');

  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
