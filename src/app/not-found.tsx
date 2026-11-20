import Link from "next/link";
import { Compass } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";

/** Friendly custom 404 (app/not-found.tsx — used for all unknown routes). */
export default function NotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <span className="mb-6 rounded-full bg-gold-gradient p-6 text-maroon-dark">
        <Compass className="h-10 w-10" aria-hidden="true" />
      </span>
      <p className="font-display text-6xl font-bold text-maroon sm:text-7xl">404</p>
      <h1 className="font-display mt-2 text-2xl font-bold text-maroon sm:text-3xl">
        This page has gone on a pilgrimage
      </h1>
      <p className="mt-3 max-w-md text-sm text-brown sm:text-base">
        The page you are looking for doesn&rsquo;t exist — maybe the item moved or sold out. Try the
        categories below, or just ask us on WhatsApp.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="rounded-full border border-maroon/20 bg-white px-4 py-2 text-xs font-medium text-maroon transition-colors hover:bg-cream-dark"
          >
            {c.name}
          </Link>
        ))}
      </div>
      <Link href="/" className="btn-gold mt-6">
        Back to Home
      </Link>
    </div>
  );
}
