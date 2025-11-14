import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { fetchMovieDetails } from "@/lib/omdb";

interface MoviePageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  try {
    const movie = await fetchMovieDetails(params.id);
    return {
      title: `${movie.title} | StreamBox`,
      description: movie.overview,
    };
  } catch {
    return {
      title: "Movie not found | StreamBox",
    };
  }
}

export default async function MovieDetailPage({ params }: MoviePageProps) {
  const { id } = await params;
 

  if (!id) {
    notFound();
  }

  let movie;

  try {
    movie = await fetchMovieDetails(id);
  } catch (error) {
    console.error(error);
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 text-sm text-muted">
        <Link href="/" className="rounded-full border border-white/10 px-3 py-1 hover:text-white">
          ← Back
        </Link>
        <span>Movie #{movie.id}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-[320px,1fr]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              sizes="(max-width: 768px) 80vw, 320px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">No poster</div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-muted">Feature</p>
            <h1 className="mt-2 text-4xl font-bold">{movie.title}</h1>
            {movie.tagline ? <p className="mt-2 text-lg text-white/70">{movie.tagline}</p> : null}
          </div>

          <p className="text-base leading-relaxed text-white/80">{movie.overview}</p>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Rating</dt>
              <dd className="text-lg font-semibold">{movie.rating.toFixed(1)}/10</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Release</dt>
              <dd className="text-lg font-semibold">{movie.releaseDate ?? "TBD"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Runtime</dt>
              <dd className="text-lg font-semibold">
                {movie.runtime ? `${movie.runtime} min` : "Not announced"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Status</dt>
              <dd className="text-lg font-semibold">{movie.status}</dd>
            </div>
          </dl>

          {movie.genres.length ? (
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Genres</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-muted"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {movie.director ? (
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Director</dt>
              <dd className="mt-1 text-base font-medium">{movie.director}</dd>
            </div>
          ) : null}

          {movie.actors ? (
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">Cast</dt>
              <dd className="mt-1 text-base">{movie.actors}</dd>
            </div>
          ) : null}

          {movie.homepage ? (
            <Link
              href={movie.homepage}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Visit official site →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

