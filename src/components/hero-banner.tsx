import Image from "next/image";
import Link from "next/link";

import type { MovieSummary } from "@/lib/omdb";

interface HeroBannerProps {
  movie?: MovieSummary;
}

export const HeroBanner = ({ movie }: HeroBannerProps) => {
  if (!movie) {
    return (
      <div className="h-[60vh] rounded-3xl bg-gradient-to-r from-neutral-800 to-neutral-900 p-10">
        <div className="max-w-xl space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-muted">StreamBox</p>
          <h1 className="text-4xl font-bold">Your next favorite story is loading…</h1>
          <p className="text-muted">
            Add an OMDb API key to start exploring live data from the streaming universe.
          </p>
        </div>
      </div>
    );
  }

  return (
    <article className="relative h-[70vh] overflow-hidden rounded-3xl">
      {movie.backdropUrl ? (
        <Image
          src={movie.backdropUrl}
          alt={movie.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 to-neutral-800" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40" />

      <div className="relative z-10 flex h-full flex-col justify-end gap-6 p-8 md:p-14">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-muted">Spotlight</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{movie.title}</h1>
          <p className="max-w-2xl text-base text-white/80 line-clamp-3">{movie.overview}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          {movie.releaseDate ? <span>Released {movie.releaseDate}</span> : null}
          <span>Rating {movie.rating.toFixed(1)}/10</span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/movie/${movie.id}`}
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:bg-white/90"
          >
            View details
          </Link>
          <button
            type="button"
            className="rounded-full border border-white/40 px-5 py-2 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
          >
            + My List
          </button>
        </div>
      </div>
    </article>
  );
};

