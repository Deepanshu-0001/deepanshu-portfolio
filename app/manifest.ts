import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Deepanshu Kumar Prajapati Portfolio',
    short_name: 'Deepanshu',
    description:
      'Entrepreneur, developer, founder and technology consultant.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050b16',
    theme_color: '#050b16',
    icons: [
      {
        src: '/og.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
