'use client';

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import type { MovieSummary } from "@/lib/omdb";

interface MovieRowProps {
  movies: MovieSummary[];
  categoryTitle: string;
  anchorId?: string;
}

export const MovieRow = ({ movies, categoryTitle, anchorId }: MovieRowProps) => {
  const listRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    const node = listRef.current;
    if (!node) return;

    const offset = direction === "left" ? -node.clientWidth : node.clientWidth;
    node.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id={anchorId} className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{categoryTitle}</h2>
        <div className="hidden gap-2 md:flex">
          <button
            className="rounded-full border border-white/10 p-2 text-sm text-muted transition hover:border-white/40 hover:text-white"
            onClick={() => scroll("left")}
            type="button"
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            className="rounded-full border border-white/10 p-2 text-sm text-muted transition hover:border-white/40 hover:text-white"
            onClick={() => scroll("right")}
            type="button"
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={listRef}
        className="scrollbar-hide flex gap-4 overflow-x-auto pb-2"
        tabIndex={0}
      >
        {movies.map((movie) => (
          <Link
            key={movie.id}
            href={`/movie/${movie.id}`}
            className="group relative w-36 flex-shrink-0 sm:w-40 md:w-48"
          >
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-white/5 transition group-hover:scale-[1.02] group-hover:ring-2 group-hover:ring-white/50">
              {movie.posterUrl ? (
                <Image
                  src={movie.posterUrl}
                  alt={movie.title}
                  fill
                  sizes="(max-width: 768px) 150px, 200px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted">
                  No art
                </div>
              )}
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-white/90">{movie.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

