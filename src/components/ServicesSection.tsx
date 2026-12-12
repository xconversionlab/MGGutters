import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Droplets,
  Ruler,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { SERVICES, type ServiceItem } from '../data/businessData';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'seamless-gutters': Ruler,
  'gutter-cleaning': Droplets,
  'gutter-repairs': Wrench,
  'leaf-guards': ShieldCheck,
  downspouts: ArrowDownToLine,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleChooseService = (service: ServiceItem) => {
    onSelectService(service.id);
    const estimateEl = document.getElementById('estimate');
    if (estimateEl) {
      estimateEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1E4E79]">Our Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              Complete gutter care for Houston homes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            From custom seamless runs extruded at your driveway to seasonal
            cleaning and storm repairs, select any service below to request a
            tailored estimate.
          </p>
        </div>

        {/* Asymmetric Bento Grid for the 5 Core Services */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Ruler;
            const isFeatured = Boolean(service.featured);

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border p-6 sm:p-8 transition-colors duration-150 ${
                  isFeatured
                    ? 'border-slate-200 bg-[#F8FAFC] lg:col-span-2'
                    : 'border-slate-200 bg-white hover:bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-semibold text-[#1E4E79] tabular-nums">
                      {service.number}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F2942]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0F2942] sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E79]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleChooseService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-sm"
                  >
                    <span>Get Estimate for {service.shortLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
