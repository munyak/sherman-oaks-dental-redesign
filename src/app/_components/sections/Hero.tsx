"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) return;

      document.fonts.ready.then(() => {
        const headline = containerRef.current?.querySelector(
          "[data-hero-headline]"
        ) as HTMLElement | null;
        if (!headline) return;

        const split = new SplitText(headline, { type: "chars" });

        const tl = gsap.timeline({ defaults: { force3D: true } });

        tl.from(split.chars, {
          opacity: 0,
          y: 30,
          rotateX: -40,
          stagger: 0.03,
          duration: 0.7,
          ease: "back.out(1.4)",
        })
          .from(
            "[data-hero-subtitle]",
            { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" },
            "-=0.3"
          )
          .from(
            "[data-hero-cta]",
            {
              opacity: 0,
              scale: 0.9,
              stagger: 0.1,
              duration: 0.5,
              ease: "back.out(1.7)",
            },
            "-=0.2"
          );

        // Parallax on the image
        gsap.to("[data-hero-image]", {
          yPercent: -8,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] bg-[#faf9f6] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <h1
              data-hero-headline
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0f172a] leading-[1.1] mb-6"
            >
              Your Smile Deserves Expert Care
            </h1>
            <p
              data-hero-subtitle
              className="text-lg sm:text-xl text-[#64748b] leading-relaxed mb-8 max-w-xl"
            >
              Comprehensive dental care in the heart of Sherman Oaks. From
              routine cleanings to complete smile makeovers, Drs. Fotovat &
              Balabegian deliver results you&apos;ll love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                data-hero-cta
                className="inline-flex items-center justify-center h-14 px-8 bg-[#0891b2] hover:bg-[#0e7490] text-white font-sans font-medium text-base rounded-full transition-colors duration-200"
              >
                Book Your Appointment
              </Link>
              <a
                href="tel:+18187813411"
                data-hero-cta
                className="inline-flex items-center justify-center h-14 px-8 border-2 border-[#0f172a] text-[#0f172a] font-sans font-medium text-base rounded-full hover:bg-[#0f172a] hover:text-white transition-colors duration-200"
              >
                Call (818) 781-3411
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                data-hero-image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                alt="Modern Sherman Oaks Dental office with state-of-the-art equipment"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#0891b2]/10 rounded-2xl -z-10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
