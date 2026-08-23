import HomeClient from "./home/HomeClient"

export async function generateMetadata() {

  const FALLBACK_IMAGE ='https://bare-recipe.com/blank-recipe.jpg';

  const ogImage = FALLBACK_IMAGE;

  return {
    title: 'Home Cooked Meals From Easy Recipes | Bare Recipe',
    description: 'Easy recipes for you or your family without the annoying ads, frills, stories.',
    openGraph: {
      title: 'Bare Recipe',
      description: 'Easy recipes for you or your family without the annoying ads, frills, stories.',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: 'https://bare-recipe.com/',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
  
}

export default function Home() {
  const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://bare-recipe.com/#organization",
      "name": "Bare Recipe",
      "url": "https://bare-recipe.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://bare-recipe.com/blank-recipe.jpg"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://bare-recipe.com/#website",
      "url": "https://bare-recipe.com/",
      "name": "Bare Recipe",
      "description": "Easy recipes for you or your family without the annoying ads, frills, or stories.",
      "publisher": {
        "@id": "https://bare-recipe.com/#organization"
      }
    }
  ]
};
  return (
  <>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(jsonLd),
    }} />
    <HomeClient />
  </>
  )
}