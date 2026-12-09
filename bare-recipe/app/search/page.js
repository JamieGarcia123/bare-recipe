import SearchClient from "./SearchClient"

export async function generateMetadata() {

  const FALLBACK_IMAGE = 'https://bare-recipe.com/blank-recipe.jpg';


  const ogImage = FALLBACK_IMAGE;

  return {
          type: 'website',

    title: 'Search Our Easy Recipes | Bare Recipe',
          url: 'https://bare-recipe.com/search/',

    description: 'Meal recipes and sauce recipes, try our beginner filter, low-carb, or start typing by ingredients.',
    openGraph: {
      title: 'Search Our Easy Recipes | Bare Recipe',
    description: 'Meal recipes and sauce recipes, try our beginner filter, low-carb, or start typing by ingredients.',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: 'https://bare-recipe.com/search/',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
export default function Search() {
  return <SearchClient/>
}