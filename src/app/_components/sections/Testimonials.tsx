"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Testimonial {
  name: string;
  initial: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Tiffany R.",
    initial: "T",
    quote:
      "The best dental office I've ever been to! Dr. Fotovat and his team are incredibly professional and caring.",
    rating: 5,
  },
  {
    name: "Cassy B.",
    initial: "C",
    quote:
      "I used to be terrified of the dentist, but Sherman Oaks Dental has completely changed my experience. Highly recommend!",
    rating: 5,
  },
  {
    name: "Herbert Q.",
    initial: "H",
    quote:
      "Top-notch dental care. The office is modern, clean, and the staff makes you feel right at home.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-5 h-5 text-amber-400"
        >
          <path
            fillRule="evenodd"
            d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
            clipRule="evenodd"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-testimonial-card]"
      );

      gsap.from(cards, {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-4">
            What Our Patients Say
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            Real reviews from real patients who trust us with their smiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              data-testimonial-card
              className="bg-[#faf9f6] rounded-2xl p-8 flex flex-col"
            >
              <StarRating count={testimonial.rating} />
              <blockquote className="mt-5 mb-6 flex-1">
                <p className="text-[#0f172a] text-base leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0891b2] flex items-center justify-center text-white font-sans font-semibold text-sm">
                  {testimonial.initial}
                </div>
                <span className="font-sans font-medium text-[#0f172a] text-sm">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
