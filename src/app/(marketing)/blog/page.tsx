import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Health Blog | Sherman Oaks Dental",
  description:
    "Read the latest dental health insights, tips, and news from Sherman Oaks Dental. Topics include dental implants, Invisalign, teeth whitening, and more.",
};

const blogPosts = [
  {
    title: "5 Signs You Might Need Dental Implants",
    excerpt:
      "Missing or damaged teeth affect more than your appearance. Learn the key indicators that dental implants could be the right solution to restore your smile and oral health.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&q=80",
    date: "May 15, 2026",
    readTime: "3 min read",
    slug: "signs-you-need-dental-implants",
  },
  {
    title: "Invisalign vs. Braces: Which Is Right for You?",
    excerpt:
      "Choosing between Invisalign and traditional braces? We break down the differences in comfort, appearance, treatment time, and effectiveness to help you decide.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&q=80",
    date: "April 28, 2026",
    readTime: "5 min read",
    slug: "invisalign-vs-braces",
  },
  {
    title: "How to Maintain Your Smile After Teeth Whitening",
    excerpt:
      "You invested in a brighter smile — now keep it that way. Practical tips for preserving your whitening results and keeping your teeth looking their best for months to come.",
    image:
      "https://images.unsplash.com/photo-1445527815600-1ea4e40e0e84?w=400&q=80",
    date: "April 10, 2026",
    readTime: "4 min read",
    slug: "maintain-smile-after-whitening",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            Dental Health Insights
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            Expert advice, practical tips, and the latest news in dental care
            from the team at Sherman Oaks Dental. Stay informed and take charge
            of your oral health.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-[#64748b]">
                    <time>{post.date}</time>
                    <span className="h-1 w-1 rounded-full bg-[#64748b]/40" />
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-xl text-[#0f172a] transition group-hover:text-[#0891b2]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-[#0891b2]">
                    Read article
                    <svg
                      className="ml-1 h-4 w-4 transition group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Have a Dental Health Question?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Our team is happy to answer your questions and help you make
            informed decisions about your oral health.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Contact Us
            </Link>
            <a
              href="tel:8187813411"
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-3.5 font-medium text-white transition hover:bg-white/10"
            >
              Call (818) 781-3411
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
