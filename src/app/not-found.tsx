import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-6 text-center">
      <div className="space-y-3">
        <h1 className="text-8xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-base text-white/70">
          Sorry, we couldn't find the page you're looking for.
        </p>
      </div>
      
      <Link
        href="/"
        className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
      >
        ← Back to Home
      </Link>
    </div>
  );
}

