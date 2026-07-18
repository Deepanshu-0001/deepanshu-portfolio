import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { HomeSections } from '@/components/home-sections';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Entrepreneur, Developer and Founder of Scallar IT Solution',
  'Deepanshu Kumar Prajapati builds digital products, AI solutions, automation systems and measurable growth infrastructure for businesses.',
  '/'
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeSections />
    </>
  );
}
