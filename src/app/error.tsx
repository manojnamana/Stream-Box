'use client';

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-6 text-center">
      <div className="space-y-3">
        <h1 className="text-8xl font-bold">500</h1>
        <h2 className="text-2xl font-semibold">Something Went Wrong</h2>
        <p className="text-base text-white/70">
          We encountered an unexpected error. Please try again.
        </p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

