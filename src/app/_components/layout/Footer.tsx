import Link from "next/link";

/* ────────────────────────────────────────────────── */
/*  Data                                              */
/* ────────────────────────────────────────────────── */

const SERVICES_LINKS = [
  { label: "Dental Implants", href: "/services/dental-implants" },
  { label: "Cosmetic Dentistry", href: "/services/cosmetic-dentistry" },
  { label: "Invisalign", href: "/services/invisalign" },
  { label: "General Dentistry", href: "/services" },
  { label: "Orthodontics", href: "/services/orthodontics" },
];

const PATIENT_LINKS = [
  { label: "New Patients", href: "/new-patients" },
  { label: "Insurance & Financing", href: "/insurance" },
  { label: "Patient Forms", href: "/patient-forms" },
  { label: "FAQs", href: "/faq" },
];

const HOURS = [
  { day: "Mon - Wed", time: "8:00 AM - 5:00 PM" },
  { day: "Thursday", time: "7:00 AM - 4:00 PM" },
  { day: "Saturday", time: "9:00 AM - 1:00 PM (by appt)" },
  { day: "Fri & Sun", time: "Closed" },
];

/* ────────────────────────────────────────────────── */
/*  Social Icons                                      */
/* ────────────────────────────────────────────────── */

function FacebookIcon() {
  return (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function YelpIcon() {
  return (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.16 12.594l-4.995 1.433c-.96.276-1.74-.8-1.176-1.63l2.905-4.308a1.072 1.072 0 011.596-.206l2.51 2.09c.78.65.42 1.91-.84 2.621zm-7.572 5.69l1.31-5.03c.254-.98 1.58-1.08 1.998-.15l2.16 4.79c.354.785-.36 1.62-1.2 1.41l-3.47-.88c-.84-.214-1.05-1.04-.798-2.14zm-1.42-1.136l-4.672-2.16c-.906-.42-.744-1.74.244-1.99l5.1-1.29c.98-.248 1.59.78 1.16 1.55l-1.08 2.24c-.68 1.41-1.46 1.76-.752 1.65zM6.64 10.095l5.12.94c.99.18 1.15 1.53.24 2.04l-4.7 2.62c-.77.43-1.67-.2-1.52-1.07l.62-3.56c.15-.86.8-1.32 1.24-.97zM11.11 2.89l-.54 5.17c-.1.99-1.42 1.28-1.99.44L5.48 3.85c-.48-.71.04-1.66.88-1.6l3.47.24c.86.06 1.42.66 1.28 1.4z" />
    </svg>
  );
}

/* ────────────────────────────────────────────────── */
/*  Component                                         */
/* ────────────────────────────────────────────────── */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-dark text-on-dark" role="contentinfo">
      {/* ── Main Grid ── */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* ── Practice Info ── */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-heading text-2xl tracking-tight text-white">
                Sherman Oaks Dental
              </span>
            </Link>
            <address className="mt-6 not-italic text-sm leading-relaxed text-on-dark/70">
              <p>4849 Van Nuys Blvd, Suite 101</p>
              <p>Sherman Oaks, CA 91403</p>
              <p className="mt-3">
                <a
                  href="tel:+18187813411"
                  className="font-medium text-white transition-colors hover:text-accent"
                >
                  (818) 781-3411
                </a>
              </p>
            </address>

            {/* Hours */}
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-on-dark/50">
                Office Hours
              </h3>
              <dl className="mt-3 space-y-1 text-sm text-on-dark/70">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt>{h.day}</dt>
                    <dd className="text-on-dark/90">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* ── Services ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-on-dark/50">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {SERVICES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-dark/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Patient Info ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-on-dark/50">
              Patient Info
            </h3>
            <ul className="mt-4 space-y-3">
              {PATIENT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-dark/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Connect ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-on-dark/50">
              Connect With Us
            </h3>
            <div className="mt-4 flex gap-4">
              <a
                href="#"
                className="rounded-lg bg-white/10 p-2.5 text-on-dark/70 transition-all hover:bg-accent hover:text-white"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="#"
                className="rounded-lg bg-white/10 p-2.5 text-on-dark/70 transition-all hover:bg-accent hover:text-white"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                className="rounded-lg bg-white/10 p-2.5 text-on-dark/70 transition-all hover:bg-accent hover:text-white"
                aria-label="Yelp"
              >
                <YelpIcon />
              </a>
            </div>

            <div className="mt-8">
              <Link
                href="/contact#book"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md active:scale-[0.98]"
              >
                Book an Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row lg:px-8">
          <p className="text-xs text-on-dark/50">
            &copy; {currentYear} Sherman Oaks Dental. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-on-dark/50">
            <Link
              href="/privacy"
              className="transition-colors hover:text-on-dark/70"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link
              href="/terms"
              className="transition-colors hover:text-on-dark/70"
            >
              Terms of Use
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link
              href="/accessibility"
              className="transition-colors hover:text-on-dark/70"
            >
              Accessibility
            </Link>
          </div>
          <p className="text-xs text-on-dark/40">
            Designed by{" "}
            <a
              href="https://connexmarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-dark/50 transition-colors hover:text-accent"
            >
              Connex Marketing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
