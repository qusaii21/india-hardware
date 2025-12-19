"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote:
      "We painted our entire house with India Hardware paints — the finish and coverage were excellent and the consultant helped pick the perfect shade.",
    author: "Priya S.",
    role: "Homeowner",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "As a contractor, I trust India Hardware for all my projects. Their paints are reliable, long-lasting, and the colour range is outstanding.",
    author: "Rajesh M.",
    role: "Contractor",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The exterior weatherproof paint has held up beautifully through multiple monsoons. Highly recommended for any outdoor project.",
    author: "Anjali K.",
    role: "Property Owner",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[hsl(var(--muted))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4 text-balance">
            What Our Customers Say
          </h2>
          <div className="w-16 h-1.5 bg-[hsl(var(--accent))] mx-auto rounded-full mb-6" />
          <p className="text-lg text-[hsl(var(--foreground))] max-w-2xl mx-auto text-balance font-medium">
            Trust built on quality and exceptional service
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`,
              }}
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-[hsl(var(--accent-yellow))] text-[hsl(var(--accent-yellow))]"
                  />
                ))}
              </div>

              <p className="text-[hsl(var(--foreground))] mb-6 leading-relaxed italic">"{testimonial.quote}"</p>

              {/* Author */}
              <div>
                <p className="font-semibold text-[hsl(var(--foreground))]">{testimonial.author}</p>
                <p className="text-sm text-[hsl(var(--foreground))]">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-[hsl(var(--primary))] text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            Share Your Experience
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
