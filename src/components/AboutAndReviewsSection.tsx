import { Mail, MessageSquareQuote, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, REVIEW_PLACEHOLDER_SLOTS } from '../data/businessData';

export function AboutAndReviewsSection() {
  return (
    <>
      {/* About / Trust Section */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-slate-200 bg-[#0F2942] py-20 text-white sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-sky-300">
                About {BUSINESS_INFO.name}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Quality gutters and reliable local service you can count on
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-200">
                At {BUSINESS_INFO.name} ({BUSINESS_INFO.legalNote}), every
                project starts with one goal: protecting your home from water
                damage with properly sized gutters, tight fascia fastening, and
                clean drainage away from your foundation.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We take pride in showing up on time, communicating clearly from
                initial measurement to final walkthrough, and treating every
                Houston-area home with care—whether we are extruding new 5” or
                6” seamless runs, installing leaf guards, or fixing a single
                leaking downspout.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#estimate"
                  className="inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Request Your Free Estimate
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 whitespace-nowrap shrink-0 hover:text-white tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-sky-200">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    What homeowners can expect
                  </h3>
                </div>

                <dl className="mt-6 space-y-5 divide-y divide-white/10">
                  <div className="pt-1">
                    <dt className="text-sm font-semibold text-white">
                      Honest Roofline Assessment
                    </dt>
                    <dd className="mt-1 text-sm text-slate-300">
                      We tell you clearly whether a repair or cleaning will
                      solve the issue before recommending new gutters.
                    </dd>
                  </div>
                  <div className="pt-5">
                    <dt className="text-sm font-semibold text-white">
                      Direct Owner-to-Homeowner Communication
                    </dt>
                    <dd className="mt-1 text-sm text-slate-300">
                      Reach us directly by phone at{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-sky-200 underline-offset-4 hover:underline tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>{' '}
                      or email anytime.
                    </dd>
                  </div>
                  <div className="pt-5">
                    <dt className="text-sm font-semibold text-white">
                      Neat, Thorough Finish
                    </dt>
                    <dd className="mt-1 text-sm text-slate-300">
                      Clean mitered corners, secure downspout brackets, and full
                      debris pickup at completion.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Placeholder Section */}
      <section
        id="reviews"
        className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1E4E79]">Customer Reviews</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                Homeowner feedback slots
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Dedicated review cards ready for verified Houston customer quotes.
              Have we worked on your home?{' '}
              <a
                href={`${BUSINESS_INFO.emailHref}?subject=Customer%20Review%20for%20MG%20Gutters`}
                className="font-semibold text-[#EA580C] underline-offset-4 hover:underline"
              >
                Share your review
              </a>
              .
            </p>
          </div>

          {/* Customer Review Placeholder Comment:
              Replace each slot below with verified homeowner names, neighborhoods, and quotes as reviews are collected */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_PLACEHOLDER_SLOTS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col justify-between rounded-xl border border-dashed border-slate-300 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span>{slot.slotLabel}</span>
                    <MessageSquareQuote
                      className="h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    “{slot.placeholderPrompt}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="font-semibold text-[#0F2942]">
                    Verified Homeowner Placeholder
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{slot.serviceTag}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-4">
            <p className="text-sm text-slate-700">
              Need local references or photos of recent work near your Houston
              neighborhood?
            </p>
            <a
              href={`${BUSINESS_INFO.emailHref}?subject=Reference%20Request%20-%20MG%20Gutters`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4E79] whitespace-nowrap shrink-0 hover:text-[#0F2942]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Email {BUSINESS_INFO.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
