"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

interface Service {
  icon: string;
  title: string;
  description: string;
  href: string;
}

const services: Service[] = [
  {
    icon: "🦷",
    title: "General & Family Dentistry",
    description:
      "Comprehensive cleanings, exams, and preventive care for patients of all ages. Build a lifetime of healthy smiles.",
    href: "/services/general-dentistry",
  },
  {
    icon: "✨",
    title: "Cosmetic Dentistry",
    description:
      "Porcelain veneers, professional whitening, and complete smile makeovers tailored to your vision.",
    href: "/services/cosmetic-dentistry",
  },
  {
    icon: "🔩",
    title: "Dental Implants",
    description:
      "Single tooth replacements, All-on-4 solutions, and implant-supported dentures for a permanent, natural-looking smile.",
    href: "/services/dental-implants",
  },
  {
    icon: "😁",
    title: "Orthodontics & Invisalign",
    description:
      "Clear aligners and traditional braces to straighten your teeth discreetly and comfortably.",
    href: "/services/orthodontics",
  },
  {
    icon: "🚨",
    title: "Emergency Dentistry",
    description:
      "Same-day care for dental emergencies. Fast pain relief when you need it most.",
    href: "/services/emergency-dentistry",
  },
  {
    icon: "😌",
    title: "Sedation Dentistry",
    description:
      "Anxiety-free dental care with safe sedation options so you can relax through every procedure.",
    href: "/services/sedation-dentistry",
  },
];

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]");

      gsap.from(cards, {
        opacity: 0,
        y: 40,
        stagger: 0.1,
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
            Comprehensive Dental Services
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            From preventive care to advanced restorations, we offer a full
            spectrum of dental services under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              data-service-card
              className="group relative bg-white rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#e5e2dc]/60"
            >
              <span
                className="text-4xl block mb-5"
                role="img"
                aria-hidden="true"
              >
                {service.icon}
              </span>
              <h3 className="font-serif text-xl text-[#0f172a] mb-3">
                {service.title}
              </h3>
              <p className="text-[#64748b] text-base leading-relaxed mb-6">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="inline-flex items-center text-[#0891b2] font-medium text-sm hover:text-[#0e7490] transition-colors group-hover:gap-2 gap-1"
              >
                Learn More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 10a.75.75 0 0 1 .75-.75h6.638L10.23 7.29a.75.75 0 1 1 1.04-1.08l3.5 3.25a.75.75 0 0 1 0 1.08l-3.5 3.25a.75.75 0 1 1-1.04-1.08l2.158-1.96H5.75A.75.75 0 0 1 5 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
