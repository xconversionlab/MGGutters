import { MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, SERVICE_AREAS, type ServiceAreaCommunity } from '../data/businessData';

type RegionFilter = 'All' | ServiceAreaCommunity['region'];

const REGION_FILTERS: RegionFilter[] = [
  'All',
  'West & Southwest',
  'North',
  'South & Bay Area',
  'East',
];

export function ServiceAreaSection() {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('All');

  const visibleCommunities =
    activeRegion === 'All'
      ? SERVICE_AREAS
      : SERVICE_AREAS.filter((item) => item.region === activeRegion);

  return (
    <section
      id="service-area"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Clean SVG 60-Mile Houston Service Radius Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Greater Houston Coverage</span>
                <span className="tabular-nums">~60-Mile Radius</span>
              </div>

              <div className="mt-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 320"
                  className="h-64 w-64 sm:h-72 sm:w-72"
                  role="img"
                  aria-label="Diagram showing Houston TX and surrounding communities within an approximate 60 mile service radius"
                >
                  {/* Concentric 60-mile / 40-mile / 20-mile coverage rings */}
                  <circle
                    cx="160"
                    cy="160"
                    r="138"
                    fill="#EFF6FF"
                    stroke="#93C5FD"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="94"
                    fill="#DBEAFE"
                    fillOpacity="0.45"
                    stroke="#60A5FA"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="48"
                    fill="#1E4E79"
                    fillOpacity="0.12"
                    stroke="#1E4E79"
                    strokeWidth="1.5"
                  />

                  {/* Cardinal axis hairlines */}
                  <line x1="160" y1="22" x2="160" y2="298" stroke="#CBD5E1" strokeWidth="1" />
                  <line x1="22" y1="160" x2="298" y2="160" stroke="#CBD5E1" strokeWidth="1" />

                  {/* Center Houston pin */}
                  <circle cx="160" cy="160" r="8" fill="#EA580C" />
                  <text
                    x="160"
                    y="144"
                    textAnchor="middle"
                    className="fill-[#0F2942] text-[12px] font-bold"
                  >
                    Houston, TX
                  </text>

                  {/* Regional community markers */}
                  <circle cx="162" cy="70" r="4" fill="#0F2942" />
                  <text x="162" y="59" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
                    The Woodlands / Conroe
                  </text>

                  <circle cx="72" cy="158" r="4" fill="#0F2942" />
                  <text x="72" y="147" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
                    Katy
                  </text>

                  <circle cx="100" cy="222" r="4" fill="#0F2942" />
                  <text x="98" y="238" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
                    Sugar Land
                  </text>

                  <circle cx="240" cy="164" r="4" fill="#0F2942" />
                  <text x="244" y="153" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
                    Baytown
                  </text>

                  <circle cx="176" cy="236" r="4" fill="#0F2942" />
                  <text x="180" y="252" textAnchor="middle" className="fill-slate-700 text-[10px] font-medium">
                    Pearland / League City
                  </text>

                  <text
                    x="160"
                    y="311"
                    textAnchor="middle"
                    className="fill-[#1E4E79] text-[10px] font-semibold"
                  >
                    60-Mile Service Boundary
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Service Area Details & Filter */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#1E4E79]">Service Area</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              Serving Houston, TX and communities within 60 miles
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Based in the Greater Houston area, MG Gutters travels across the
              metro and surrounding suburbs for seamless installations, gutter
              cleanings, repairs, leaf guards, and downspout upgrades.
            </p>

            {/* Interactive Region Filter */}
            <div
              role="group"
              aria-label="Filter communities by Houston region"
              className="mt-6 flex flex-wrap gap-2"
            >
              {REGION_FILTERS.map((region) => {
                const isActive = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setActiveRegion(region)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      isActive
                        ? 'bg-[#0F2942] text-white'
                        : 'border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {visibleCommunities.map((community) => (
                <div
                  key={community.name}
                  className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-3"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E79]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0F2942]">
                      {community.name}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {community.distanceNote}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-slate-600">
              Outside these cities but within roughly 60 miles of Houston? Call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#EA580C] underline-offset-4 hover:underline tabular-nums"
              >
                <Phone className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              to confirm scheduling in your neighborhood.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
