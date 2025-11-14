import { HeroBanner } from "@/components/hero-banner";
import { MovieRow } from "@/components/movie-row";
import { fetchCategoryMovies } from "@/lib/omdb";

const categoryConfig = [
  {
    category: "trending" as const,
    label: "Trending Now",
    anchorId: "trending",
  },
  {
    category: "topRated" as const,
    label: "Top Rated",
    anchorId: "top-rated",
  },
  {
    category: "upcoming" as const,
    label: "Coming Soon",
    anchorId: "upcoming",
  },
] as const;

export default async function HomePage() {
  const collections = await Promise.all(
    categoryConfig.map(async ({ category, label, anchorId }) => {
      const categoryData = await fetchCategoryMovies(category, label);
      return { ...categoryData, anchorId };
    }),
  );

  const heroMovie = collections[0]?.movies[0];

  return (
    <div className="space-y-12 pb-10">
      <HeroBanner movie={heroMovie} />

      {collections.map(({ label, movies, anchorId }) =>
        movies.length ? (
          <MovieRow
            key={label}
            categoryTitle={label}
            movies={movies}
            anchorId={anchorId}
          />
        ) : null,
      )}
    </div>
  );
}
