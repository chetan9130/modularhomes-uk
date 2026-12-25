import Link from "next/link";
import { PublicReview } from "@/lib/publicData";

interface HomeTestimonialsSectionProps {
  initialReviews?: PublicReview[];
}

export default function HomeTestimonialsSection({ initialReviews }: HomeTestimonialsSectionProps) {
  const reviews = (initialReviews && initialReviews.length > 0)
    ? initialReviews.slice(0, 3).map((r) => ({
        stars: "★".repeat(Math.min(5, Math.max(1, r.rating || 5))),
        quote: r.reviewText,
        author: `— ${r.customerName}`,
        location: r.location || "USA",
      }))
    : [];

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className="py-10 sm:py-16 bg-white border-y border-[#E5DFD3]" id="testimonials">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4 mb-5 sm:mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
              What Our Customers Say
            </h2>
            <p className="text-xs sm:text-base text-[#5A655E] mt-1 sm:mt-1.5 mb-0">
              Real stories and verified ratings from modular homeowners across the UK.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-[#1C3D2E] hover:text-[#D4662A] font-extrabold text-xs sm:text-base hover:underline whitespace-nowrap self-start sm:self-auto transition-colors"
          >
            Contact Our Team →
          </Link>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="card p-5 sm:p-6 flex flex-col justify-between bg-[#F7F4EE]/55 hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="text-[#D4662A] text-xl font-bold tracking-wider mb-3">
                  {rev.stars}
                </div>
                <p className="text-sm sm:text-base text-[#1B2420] font-medium leading-relaxed italic mb-4">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5DFD3] flex items-center justify-between">
                <b className="text-sm font-black text-[#1B2420]">
                  {rev.author}
                </b>
                <span className="text-xs text-[#5A655E] font-medium">
                  {rev.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
