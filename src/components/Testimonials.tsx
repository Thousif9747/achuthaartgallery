import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { SectionHeading } from "./SectionHeading";

/** Customer testimonials, read from settings.json. */
export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="container-site py-12 sm:py-16">
      <SectionHeading id="testimonials-heading" title="What Our Devotees Say" eyebrow="Feedback" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t) => (
          <figure key={t.name} className="card relative p-6 shadow-card">
            <Quote className="absolute right-5 top-5 h-6 w-6 text-gold" aria-hidden="true" />
            <div className="mb-3 flex gap-0.5 text-gold-deep" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mb-4 text-sm leading-relaxed text-brown">“{t.text}”</blockquote>
            <figcaption className="text-sm font-semibold text-maroon">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
