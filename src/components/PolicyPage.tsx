import type { ReactNode } from "react";

/** Shared layout for the four policy pages (shipping, returns, privacy, terms). */
export default function PolicyPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="container-site py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-maroon sm:text-4xl">{title}</h1>
        <p className="mt-2 text-xs text-brown-light">Last updated: {updated}</p>
        <p className="mt-6 text-sm leading-relaxed text-brown sm:text-base">{intro}</p>
        <div className="prose-like mt-8 space-y-8">{children}</div>
      </div>

      <style>{`
        .prose-like h2 { font-size: 1.25rem; font-weight: 700; color: var(--color-maroon); margin-bottom: 0.5rem; }
        .prose-like p, .prose-like li { font-size: 0.875rem; line-height: 1.7; color: #3B2A20; }
        .prose-like ul { list-style: disc; padding-left: 1.25rem; }
        .prose-like ol { list-style: decimal; padding-left: 1.25rem; }
        .prose-like li { margin-bottom: 0.4rem; }
        .prose-like strong { color: var(--color-maroon); }
      `}</style>
    </article>
  );
}
