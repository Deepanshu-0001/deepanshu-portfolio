import type { Metadata } from 'next';
import { blogPosts } from '@/data/site';
import { BlogExplorer } from '@/components/explorers';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Blog and Insights',
  'Articles about web development, artificial intelligence, automation, SEO, digital marketing and entrepreneurship.',
  '/blog'
);

export default function BlogPage() {
  return (
    <>
      <PageIntro
        eyebrow="Blog and insights"
        title="Practical notes on technology, growth and entrepreneurship"
        description="Initial articles are marked as drafts and excluded from indexing until verified publication dates and final editorial review are added."
      />
      <Section eyebrow="Article library" title="Search by topic">
        <BlogExplorer items={blogPosts} />
      </Section>
    </>
  );
}
