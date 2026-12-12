import { Camera } from 'lucide-react';
import { useState } from 'react';
import { BENEFITS, PROJECT_PHOTO_SLOTS } from '../data/businessData';

export function WhyChooseUsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="why-us"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Why Choose Us Benefits */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1E4E79]">Why Choose MG Gutters</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              Dependable workmanship built for Gulf Coast weather
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Properly pitched gutters and oversized downspouts prevent standing
              water against your home’s slab, protect fascia boards from rot,
              and keep walkways clear during sudden Houston storms.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="font-display text-xs font-semibold text-[#1E4E79] tabular-nums">
                  {benefit.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F2942]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Photo Showcase Slots */}
        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1E4E79]">Workmanship Showcase</p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
                Recent installations &amp; drainage details
              </h3>
            </div>
            <p className="text-sm text-slate-500">
              Project photo slots ready for your completed Houston job-site photos
            </p>
          </div>

          {/* Project Photo Placeholder Comment:
              Update imageSrc in src/data/businessData.ts to swap in real MG Gutters job-site photographs */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECT_PHOTO_SLOTS.map((slot) => {
              const isBroken = Boolean(failedImages[slot.id]);

              return (
                <figure
                  key={slot.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    {!isBroken ? (
                      <img
                        src={slot.imageSrc}
                        alt={slot.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(slot.id)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                        <Camera
                          className="h-8 w-8 text-slate-400"
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-xs font-medium text-slate-600">
                          {slot.title}
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {slot.serviceLabel} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                      {slot.locationLabel}
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-[#0F2942]">
                      {slot.title}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
