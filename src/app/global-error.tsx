'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="bg-black">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center space-y-6 px-4 text-center text-white">
          <div className="space-y-3">
            <h1 className="text-8xl font-bold">500</h1>
            <h2 className="text-2xl font-semibold">Critical Error</h2>
            <p className="text-base text-white/70">
              Something went critically wrong. Please refresh the page.
            </p>
          </div>
          
          <button
            onClick={reset}
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
          >
            Reset Application
          </button>
        </div>
      </body>
    </html>
  );
}

