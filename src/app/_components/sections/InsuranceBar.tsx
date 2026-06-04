import Link from "next/link";

export default function InsuranceBar() {
  return (
    <section className="bg-[#faf9f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-7 h-7 text-[#0891b2]"
          >
            <path d="M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
          </svg>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#0f172a]">
            We Accept Most PPO Insurance Plans
          </h2>
        </div>
        <p className="text-[#64748b] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-6">
          We also offer flexible financing through CareCredit, LendingClub, and
          in-house payment plans to make quality dental care accessible for
          everyone.
        </p>
        <Link
          href="/financial-options"
          className="inline-flex items-center gap-2 text-[#0891b2] font-medium text-base hover:text-[#0e7490] transition-colors"
        >
          View Financial Options
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M5 10a.75.75 0 0 1 .75-.75h6.638L10.23 7.29a.75.75 0 1 1 1.04-1.08l3.5 3.25a.75.75 0 0 1 0 1.08l-3.5 3.25a.75.75 0 1 1-1.04-1.08l2.158-1.96H5.75A.75.75 0 0 1 5 10Z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
