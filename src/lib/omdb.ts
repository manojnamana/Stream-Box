const OMDB_BASE_URL = "https://www.omdbapi.com";

export interface OmdbSearchResult {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OmdbSearchResponse {
  Search: OmdbSearchResult[];
  totalResults: string;
  Response: string;
}

export interface OmdbMovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Array<{ Source: string; Value: string }>;
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export interface MovieSummary {
  id: string;
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  rating: number;
  releaseDate: string | null;
}

export interface MovieDetail extends MovieSummary {
  genres: string[];
  runtime: number | null;
  status: string;
  tagline: string | null;
  homepage: string | null;
  director: string | null;
  actors: string | null;
  awards: string | null;
}

type QueryParams = Record<string, string | number | undefined>;

const getApiKey = () => {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OMDB_API_KEY is missing. Add it to your .env.local file and restart the dev server.",
    );
  }

  return apiKey;
};

async function omdbFetch<T>(
  { query, revalidate }: { query: QueryParams; revalidate?: number },
): Promise<T> {
  const url = new URL(OMDB_BASE_URL);
  url.searchParams.set("apikey", getApiKey());

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url.toString(), {
    next: revalidate ? { revalidate } : undefined,
  });

  if (!response.ok) {
    throw new Error(`OMDb request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

const toMovieSummary = (movie: OmdbSearchResult | OmdbMovieDetail): MovieSummary => {
  const isDetail = "Plot" in movie;
  
  return {
    id: movie.imdbID,
    title: movie.Title,
    overview: isDetail ? (movie as OmdbMovieDetail).Plot : "",
    posterUrl: movie.Poster !== "N/A" ? movie.Poster : null,
    backdropUrl: movie.Poster !== "N/A" ? movie.Poster : null,
    rating: isDetail ? parseFloat((movie as OmdbMovieDetail).imdbRating || "0") : 0,
    releaseDate: movie.Year || null,
  };
};

const categorySearchTerms = {
  trending: ["Avengers", "Batman", "Spider-Man", "Superman", "Iron Man", "Thor", "Deadpool", "Joker"],
  topRated: ["Godfather", "Shawshank", "Dark Knight", "Inception", "Pulp Fiction", "Fight Club", "Forrest Gump", "Matrix"],
  upcoming: ["Dune", "Avatar", "Mission", "Fast", "Guardians", "Ant-Man", "Black Panther", "Captain America"],
};

export const fetchCategoryMovies = async (category: keyof typeof categorySearchTerms, label: string) => {
  const searchTerms = categorySearchTerms[category];
  
  const moviePromises = searchTerms.map(async (term) => {
    try {
      const data = await omdbFetch<OmdbSearchResponse>({
        query: { s: term, type: "movie" },
        revalidate: 60 * 60,
      });

      if (data.Response === "True" && data.Search && data.Search.length > 0) {
        return data.Search[0];
      }
      return null;
    } catch {
      return null;
    }
  });

  const results = await Promise.all(moviePromises);
  const movies = results
    .filter((movie): movie is OmdbSearchResult => movie !== null)
    .map(toMovieSummary);

  return {
    label,
    movies,
  };
};

export const fetchMovieDetails = async (id: string): Promise<MovieDetail> => {
  const movie = await omdbFetch<OmdbMovieDetail>({
    query: { i: id, plot: "full" },
    revalidate: 60 * 10,
  });

  if (movie.Response === "False") {
    throw new Error("Movie not found");
  }

  const runtimeMatch = movie.Runtime?.match(/(\d+)/);
  const runtime = runtimeMatch ? parseInt(runtimeMatch[1]) : null;

  return {
    ...toMovieSummary(movie),
    genres: movie.Genre?.split(", ") ?? [],
    runtime,
    status: movie.DVD !== "N/A" ? "Released" : "In Production",
    tagline: movie.Awards !== "N/A" ? movie.Awards : null,
    homepage: movie.Website !== "N/A" ? movie.Website : null,
    director: movie.Director !== "N/A" ? movie.Director : null,
    actors: movie.Actors !== "N/A" ? movie.Actors : null,
    awards: movie.Awards !== "N/A" ? movie.Awards : null,
  };
};

