import type { Metadata } from 'next';
import HomeClient from './home/HomeClient';

const SITE = 'https://bare-recipe.com';
const DESCRIPTION =
  'Easy recipes for you or your family without the annoying ads, frills, or stories.';

export const metadata: Metadata = {
  title: 'Home Cooked Meals From Easy Recipes | Bare Recipe',
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: `${SITE}/`,
    siteName: 'Bare Recipe',
    title: 'Home Cooked Meals From Easy Recipes | Bare Recipe',
    description: DESCRIPTION,
    images: [{ url: `${SITE}/blank-recipe.jpg`, width: 1200, height: 630 }],
  },
  alternates: { canonical: `${SITE}/` },
  robots: { index: true, follow: true },
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'Bare Recipe',
        url: `${SITE}/`,
        logo: { '@type': 'ImageObject', url: `${SITE}/blank-recipe.jpg` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'Bare Recipe',
        description: DESCRIPTION,
        publisher: { '@id': `${SITE}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
        </>
  );
}