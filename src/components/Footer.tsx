import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1E33] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            {/* MG Gutters Official Logo */}
            <a
              href="#top"
              aria-label="MG Gutters Home"
              className="inline-flex items-center rounded-lg bg-white px-3 py-1.5"
            >
              <div className="h-14 w-[108px] overflow-hidden">
                <img
                  src="/assets/aistudio/930588253_1166912959192866_8025986613439347242_n_03c0a0bc.jpg"
                  alt="MG Gutters"
                  className="h-full w-full object-cover object-[50%_46%]"
                />
              </div>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              {BUSINESS_INFO.tagline}.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {BUSINESS_INFO.legalNote} · Houston, TX
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-white">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#service-area" className="transition-colors hover:text-white">
                  Service Area
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#estimate" className="transition-colors hover:text-white">
                  Get Free Estimate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact &amp; Coverage
            </h3>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-sky-200 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.serviceAreaHeadline} ({BUSINESS_INFO.serviceAreaRadius})
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            5” &amp; 6” Seamless Gutters · Cleaning · Repairs · Leaf Guards · Downspouts
          </p>
        </div>
      </div>
    </footer>
  );
}
