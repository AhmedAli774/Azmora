import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Check,
  MapPin,
  Phone,
  Mail,
  X,
  Building2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_METRICS,
  SERVICES,
  CASE_STUDIES,
  ROADMAP_TRACKS,
  TESTIMONIALS,
  type CaseStudyItem,
} from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../components/Header';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string, preselectedService?: string) => void;
}

type ServiceFilter = 'all' | 'development' | 'marketing' | 'design';
type GrowthChannelTab = 'google' | 'meta' | 'seo';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string>(SERVICES[0].id);
  const [activeTrackId, setActiveTrackId] = useState<'website' | 'mobile' | 'growth'>('website');
  const [growthChannel, setGrowthChannel] = useState<GrowthChannelTab>('google');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  const filteredServices =
    serviceFilter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === serviceFilter);

  const activeTrack =
    ROADMAP_TRACKS.find((t) => t.id === activeTrackId) || ROADMAP_TRACKS[0];

  const handleFilterChange = (nextFilter: ServiceFilter) => {
    setServiceFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? SERVICES
        : SERVICES.filter((item) => item.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((s) => s.id === expandedServiceId)) {
      setExpandedServiceId(nextList[0].id);
    }
  };

  return (
    <main>
      {/* 1. HERO SECTION — DARK ARCHITECTURAL EDITORIAL + PANORAMIC SHOWCASE */}
      <section className="bg-[#090D0E] text-white border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#2DD4BF] mb-4">
                Azmora Technologies · Islamabad · {COMPANY_INFO.domain}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                Websites, mobile apps, and search growth engineered to win customers.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                From custom web platforms and iOS/Android apps to page-one SEO and paid ad campaigns—one senior Islamabad team built for measurable revenue.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D9488] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-stone-200 border border-stone-700 hover:border-stone-500 hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
                >
                  {COMPANY_INFO.phoneRaw}
                </a>
              </div>
            </div>
          </div>

          {/* Panoramic 16:9 Studio Frame */}
          <div className="mt-10 sm:mt-12 rounded-2xl overflow-hidden border border-stone-800 bg-[#111819]">
            <div className="aspect-[16/9] max-h-[460px] w-full relative">
              <SafeImage
                src="/src/assets/images/hero_software_studio_1796114678716.jpg"
                alt="Azmora Technologies web developers, mobile engineers, and SEO strategists in Islamabad"
                title="Azmora Technologies — Blue Area, Islamabad"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D0E]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-200">
                <span>Blue Area Engineering & Growth Studio · Islamabad</span>
                <span>Website Development · Mobile Apps · SEO · Digital Marketing</span>
              </div>
            </div>

            {/* Integrated 4-Column Metric Ledger */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-800 border-t border-stone-800 bg-[#0D1314]">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="p-5 sm:p-6">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-stone-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SIDEBAR + INTERACTIVE SERVICE LEDGER */}
      <section id="services" className="py-16 sm:py-24 bg-[#F6F7F6] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Index Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#0F766E] mb-2">
                  Core Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F171A]">
                  What we build, rank, and scale.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                  Select a discipline to inspect deliverables, timelines, and production tools—then request a tailored quote in one click.
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter service disciplines"
                className="flex flex-wrap gap-2"
              >
                {(
                  [
                    { id: 'all', label: 'All (5)' },
                    { id: 'development', label: 'Web & Mobile' },
                    { id: 'marketing', label: 'SEO & Ads' },
                    { id: 'design', label: 'UI/UX' },
                  ] as const
                ).map((tab) => {
                  const active = serviceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => handleFilterChange(tab.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white border-[#0F766E]'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-stone-200 hidden lg:block">
                <p className="text-xs text-stone-500 mb-3">
                  Need a combined package (Website + SEO + Ads)?
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', undefined, 'Custom Website + SEO & Growth Bundle')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                >
                  Request bundled pricing
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Interactive Accordion Ledger */}
            <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl divide-y divide-stone-200">
              {filteredServices.map((service) => {
                const isExpanded = expandedServiceId === service.id;
                return (
                  <div key={service.id} className="p-6 sm:p-8">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedServiceId(isExpanded ? '' : service.id)
                      }
                      className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <span className="font-mono font-semibold text-[#0F766E] tabular-nums">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{service.timeline}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F171A] group-hover:text-[#0F766E] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-stone-500 shrink-0 mt-1 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180 text-[#0F766E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-5 pt-5 border-t border-stone-100 space-y-5">
                        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                          {service.summary}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-stone-700"
                            >
                              <Check
                                className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                          <p className="text-xs font-mono text-stone-500">
                            {service.tools.join(' · ')}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate('contact', undefined, service.title)
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                          >
                            Get Quote
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALTERNATING EDITORIAL CASE STUDY SPREADS */}
      <section id="work" className="py-16 sm:py-24 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F766E] mb-2">
                Selected Client Outcomes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F171A]">
                Proof across web, mobile, and search campaigns.
              </h2>
            </div>
            <p className="text-sm text-stone-600 max-w-sm">
              Every engagement ties engineering quality directly to traffic, downloads, and lower acquisition cost.
            </p>
          </div>

          {/* Spread 1: Image Left / Details Right */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border border-stone-200 rounded-2xl overflow-hidden bg-[#F6F7F6]">
            <div className="lg:col-span-7 min-h-[260px]">
              <SafeImage
                src={CASE_STUDIES[0].image}
                alt={CASE_STUDIES[0].imageAlt || CASE_STUDIES[0].title}
                title={CASE_STUDIES[0].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs text-stone-500 mb-2">
                  {CASE_STUDIES[0].client} · {CASE_STUDIES[0].sector} · {CASE_STUDIES[0].year}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F171A]">
                  {CASE_STUDIES[0].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                  {CASE_STUDIES[0].summary}
                </p>

                <div className="mt-6 pt-6 border-t border-stone-200 grid grid-cols-3 gap-4">
                  {CASE_STUDIES[0].metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-xl font-bold text-[#0F766E] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(CASE_STUDIES[0])}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F171A] border border-stone-300 hover:bg-stone-50 rounded-lg transition-colors cursor-pointer"
                >
                  Inspect Architecture & SEO Brief
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Spread 2: Details Left / Image Right */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border border-stone-200 rounded-2xl overflow-hidden bg-[#F6F7F6]">
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white order-2 lg:order-1">
              <div>
                <p className="text-xs text-stone-500 mb-2">
                  {CASE_STUDIES[1].client} · {CASE_STUDIES[1].sector} · {CASE_STUDIES[1].year}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F171A]">
                  {CASE_STUDIES[1].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                  {CASE_STUDIES[1].summary}
                </p>

                <div className="mt-6 pt-6 border-t border-stone-200 grid grid-cols-3 gap-4">
                  {CASE_STUDIES[1].metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-xl font-bold text-[#0F766E] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(CASE_STUDIES[1])}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F171A] border border-stone-300 hover:bg-stone-50 rounded-lg transition-colors cursor-pointer"
                >
                  Inspect Mobile App Brief
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[260px] order-1 lg:order-2">
              <SafeImage
                src={CASE_STUDIES[1].image}
                alt={CASE_STUDIES[1].imageAlt || CASE_STUDIES[1].title}
                title={CASE_STUDIES[1].title}
                className="w-full h-full object-cover"
              />
            </div>
          </article>

          {/* Spread 3: Full-Width Interactive SEO & Digital Marketing Channel Strip */}
          <article className="border border-stone-800 rounded-2xl bg-[#090D0E] text-white p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs text-stone-400">
                  {CASE_STUDIES[2].client} · {CASE_STUDIES[2].sector} · {CASE_STUDIES[2].year}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {CASE_STUDIES[2].title}
                </h3>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                  {CASE_STUDIES[2].summary}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(CASE_STUDIES[2])}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D9488] rounded-lg transition-colors cursor-pointer"
                  >
                    Read Full Campaign Study
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#111819] border border-stone-800 rounded-xl p-5 sm:p-6 space-y-5">
                <div
                  role="tablist"
                  aria-label="Inspect growth channels"
                  className="inline-flex flex-wrap gap-1 p-1 bg-[#090D0E] rounded-lg"
                >
                  {(
                    [
                      { id: 'google', label: 'Google Search Ads' },
                      { id: 'meta', label: 'Meta Lead Funnels' },
                      { id: 'seo', label: 'Local SEO' },
                    ] as const
                  ).map((tab) => {
                    const active = growthChannel === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setGrowthChannel(tab.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#0F766E] text-white'
                            : 'text-stone-400 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {growthChannel === 'google' && (
                  <div className="grid grid-cols-3 gap-4 pt-2 border-t border-stone-800">
                    <div>
                      <p className="font-display text-2xl font-bold text-[#2DD4BF] tabular-nums">
                        4.2x
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Search Ad ROAS</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        -41%
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Cost per booking</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        9.4%
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Landing conversion</p>
                    </div>
                  </div>
                )}

                {growthChannel === 'meta' && (
                  <div className="grid grid-cols-3 gap-4 pt-2 border-t border-stone-800">
                    <div>
                      <p className="font-display text-2xl font-bold text-[#2DD4BF] tabular-nums">
                        +185%
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Qualified WhatsApp leads</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        3.1x
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Retargeting lift</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        24 hrs
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Creative refresh SLA</p>
                    </div>
                  </div>
                )}

                {growthChannel === 'seo' && (
                  <div className="grid grid-cols-3 gap-4 pt-2 border-t border-stone-800">
                    <div>
                      <p className="font-display text-2xl font-bold text-[#2DD4BF] tabular-nums">
                        Top 3
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Google Map Pack ranks</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        18
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Verified clinic profiles</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        +310%
                      </p>
                      <p className="text-xs text-stone-400 mt-1">Direction & call taps</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. INTERACTIVE DELIVERY ROADMAP MATRIX (#process) */}
      <section id="process" className="py-16 sm:py-24 bg-[#F6F7F6] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F766E] mb-2">
                Execution Blueprint
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F171A]">
                Choose your track and see how we deliver.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select project delivery roadmap"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/80 rounded-lg self-start"
            >
              {ROADMAP_TRACKS.map((track) => {
                const active = activeTrackId === track.id;
                return (
                  <button
                    key={track.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTrackId(track.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F171A] shadow-sm'
                        : 'text-stone-600 hover:text-[#0F171A]'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl">
                {activeTrack.summary}
              </p>
              <div className="shrink-0">
                <span className="text-xs text-stone-500 block">Typical Timeline</span>
                <span className="font-display text-base font-bold text-[#0F766E] tabular-nums">
                  {activeTrack.typicalDuration}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
              {activeTrack.steps.map((item) => (
                <div key={item.step} className="p-6 sm:p-7 space-y-3">
                  <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums block">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F171A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-6 sm:px-8 py-4 bg-[#F6F7F6] border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-stone-600">
                Ready to kick off this roadmap with our Islamabad team?
              </span>
              <button
                type="button"
                onClick={() => onNavigate('contact', undefined, activeTrack.label)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer self-start sm:self-auto"
              >
                Start "{activeTrack.label}" Inquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ISLAMABAD STUDIO, TESTIMONIALS & CONVERSION BAND (#about) */}
      <section id="about" className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#0F766E] mb-2">
                About Azmora Technologies
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F171A]">
                One dedicated studio in Blue Area, Islamabad.
              </h2>
              <p className="mt-4 text-base text-stone-600 leading-relaxed">
                Instead of splitting your brand across separate web freelancers, app contractors, and ad agencies, Azmora Technologies brings website engineering, mobile app development, SEO, and paid marketing together in one Islamabad studio.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-stone-200 text-sm">
                <div className="space-y-1">
                  <span className="text-xs text-stone-500 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    Call / WhatsApp
                  </span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-semibold text-[#0F171A] hover:text-[#0F766E] tabular-nums block"
                  >
                    {COMPANY_INFO.phoneRaw}
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-stone-500 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    Official Email
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#0F171A] hover:text-[#0F766E] block break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="sm:col-span-2 space-y-1 pt-1">
                  <span className="text-xs text-stone-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    Islamabad Headquarters
                  </span>
                  <p className="text-stone-700">{COMPANY_INFO.fullAddress}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-[#090D0E]">
                <SafeImage
                  src="/src/assets/images/about_islamabad_office_1796114680425.jpg"
                  alt="Azmora Technologies office lounge overlooking Islamabad Margalla hills"
                  title="Azmora Technologies — Blue Area Islamabad"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Unboxed Editorial Client Endorsements */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200 border-y border-stone-200 py-10 gap-8 md:gap-0">
            {TESTIMONIALS.map((item, index) => (
              <blockquote
                key={item.name}
                className={`${
                  index === 0 ? 'md:pr-10' : 'pt-8 md:pt-0 md:pl-10'
                } flex flex-col justify-between space-y-5`}
              >
                <p className="text-base text-stone-700 leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <cite className="not-italic font-display text-sm font-bold text-[#0F171A] block">
                      {item.name}
                    </cite>
                    <span className="text-xs text-stone-500">
                      {item.role} · {item.company}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#0F766E]">
                    {item.outcome}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Emerald-Teal Conversion Banner */}
          <div className="rounded-2xl bg-[#0F766E] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Planning a new website, mobile app, or SEO campaign?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-teal-50/90 leading-relaxed">
                Visit our dedicated Contact Us page to submit your brief or call our Islamabad office directly at {COMPANY_INFO.phoneRaw}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#090D0E] bg-white hover:bg-stone-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Go to Contact Us Page
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Case Study Modal */}
      {selectedCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090D0E]/75 backdrop-blur-sm"
          onClick={() => setSelectedCaseStudy(null)}
        >
          <div
            className="bg-white border border-stone-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <p className="text-xs text-stone-500">
                  {selectedCaseStudy.client} · {selectedCaseStudy.sector} ·{' '}
                  {selectedCaseStudy.year}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="font-display text-2xl font-bold text-[#0F171A] mt-1"
                >
                  {selectedCaseStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                aria-label="Close case brief"
                className="w-10 h-10 rounded-lg border border-stone-200 inline-flex items-center justify-center text-stone-600 hover:text-[#0F171A] hover:bg-stone-50 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm sm:text-base text-stone-600 leading-relaxed">
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F171A] mb-1">
                  Business Challenge
                </h4>
                <p>{selectedCaseStudy.challenge}</p>
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F171A] mb-1">
                  Azmora Execution
                </h4>
                <p>{selectedCaseStudy.solution}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-stone-200">
                {selectedCaseStudy.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-[#0F766E] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0F171A] mb-1.5">
                  Tools & Stack
                </h4>
                <p className="text-sm font-mono text-stone-700">
                  {selectedCaseStudy.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedCaseStudy.title;
                  setSelectedCaseStudy(null);
                  onNavigate('contact', undefined, `Similar to: ${title}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4" aria-hidden="true" />
                Start a Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
