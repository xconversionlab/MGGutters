import { ArrowRight, Phone } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F2942] text-white"
    >
      {/* Hero Background Photo Placeholder Comment:
          Replace src with a real photograph of an MG Gutters home installation when available */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src="/src/assets/images/hero_houston_home_gutters_1797038504238.jpg"
            alt="Houston residential home protected by clean seamless aluminum gutters and downspouts"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-gradient-to-br from-[#0B1E33] via-[#123558] to-[#1E4E79]"
          />
        )}

        {/* Measured contrast scrim ensuring WCAG AA >= 4.5:1 text legibility over photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09192A]/95 via-[#0F2942]/80 to-[#0F2942]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09192A]/75 via-transparent to-[#09192A]/35"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-200">
            Houston, TX <span aria-hidden="true" className="mx-2 text-sky-400">·</span> 60-Mile Service Radius
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            {BUSINESS_INFO.tagline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            MG Gutters delivers custom 5” and 6” seamless gutters, thorough gutter
            cleaning, dependable repairs, leaf guards, and downspout solutions
            built for heavy Gulf Coast rain across Greater Houston.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#estimate"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942]"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942] tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Clean full-width key facts bar anchored below hero copy */}
      <div className="relative border-t border-white/15 bg-[#09192A]/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="py-4 sm:pr-6">
            <p className="text-xs font-medium text-sky-300">Profiles Available</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              5” Standard &amp; 6” Oversized Seamless
            </p>
          </div>
          <div className="py-4 sm:px-6">
            <p className="text-xs font-medium text-sky-300">Coverage Area</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              Houston, TX + 60-Mile Surrounding Areas
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="text-xs font-medium text-sky-300">Direct Scheduling</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Free On-Site Roofline Estimates
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
