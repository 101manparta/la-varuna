import { ChevronDown, Globe, Search } from 'lucide-react';
import {
  Currency,
  HeroTab,
  HOT_SPRING_SLOTS,
  Language,
  PackageItem,
  SiteCmsConfig,
  UI_COPY,
  VillaItem,
} from '../data/resortData';
import { Navbar } from './Navbar';

export interface SearchCriteria {
  tab: HeroTab;
  villaCategory: 'all' | 'suite' | 'cabin' | 'pavilion';
  guests: string;
  budgetCeiling: 'all' | 'under-1500' | 'luxury';
  hotSpringSlotId: string;
  hotSpringAccess: 'inhouse' | 'daypass';
  packageId: string;
  packageDuration: string;
}

interface HeroGlassStageProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  currency: Currency;
  cms: SiteCmsConfig;
  villas: VillaItem[];
  packages: PackageItem[];
  criteria: SearchCriteria;
  onCriteriaChange: (next: SearchCriteria) => void;
  onExecuteSearch: () => void;
  onReserveClick: () => void;
}

export function HeroGlassStage({
  lang,
  onLangChange,
  currency,
  cms,
  villas,
  packages,
  criteria,
  onCriteriaChange,
  onExecuteSearch,
  onReserveClick,
}: HeroGlassStageProps) {
  const copy = UI_COPY[lang].hero;
  const heroHeadline = lang === 'en' ? cms.heroHeadlineEn : cms.heroHeadlineId;
  const heroSubheadline = lang === 'en' ? cms.heroSubheadlineEn : cms.heroSubheadlineId;
  const minVillaIdr = villas.length ? Math.min(...villas.map((v) => v.priceIdr)) : 900000;
  const maxVillaIdr = villas.length ? Math.max(...villas.map((v) => v.weekendPriceIdr)) : 2150000;
  const minVillaUsd = villas.length ? Math.min(...villas.map((v) => v.priceUsd)) : 58;
  const maxVillaUsd = villas.length ? Math.max(...villas.map((v) => v.weekendPriceUsd)) : 138;

  const tabs: { id: HeroTab; label: string }[] = [
    { id: 'villas', label: copy.tabs.villas },
    { id: 'hotspring', label: copy.tabs.hotspring },
    { id: 'packages', label: copy.tabs.packages },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExecuteSearch();
  };

  return (
    <section
      id="top"
      className="relative w-full pt-3 pb-10 sm:pt-5 sm:pb-14 px-3 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Subtle ambient highland glass backdrop behind the framed hero canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={cms.heroImageUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_60%] scale-110 blur-3xl opacity-35 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E2430]/25 via-[#F4F5F7]/75 to-[#F4F5F7]" />
      </div>

      {/* Main Architectural Glass Frame (matching reference screenshot framing) */}
      <div className="relative mx-auto max-w-[1360px] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-white/70 shadow-[0_28px_80px_-16px_rgba(15,23,42,0.35)] bg-[#0F172A]">
        {/* Hero Background Photo */}
        <div className="absolute inset-0">
          <img
            src={cms.heroImageUrl}
            alt="La Varuna Kintamani glass villa and private sunken hot spring plunge tub at twilight"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_60%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A]/82 via-[#0A0F1A]/46 to-[#0A0F1A]/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/70 via-[#0A0F1A]/10 to-[#0A0F1A]/45"
          />
        </div>

        {/* Integrated Frosted Glass Top Bar */}
        <Navbar lang={lang} logoUrl={cms.logoUrl} onReserveClick={onReserveClick} />

        {/* Hero Foreground Content */}
        <div className="relative z-10 px-5 pt-14 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:px-14 lg:pt-24 lg:pb-14 min-h-[560px] lg:min-h-[630px] flex flex-col justify-between gap-10">
          {/* Headline & Subtitle */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={cms.logoUrl}
                alt="La Varuna Kintamani Emblem"
                className="h-12 w-12 rounded-full object-cover bg-white ring-2 ring-white/50 shadow-md shrink-0"
              />
              <div className="text-xs sm:text-sm font-medium text-white/90 tracking-wide">
                La Varuna Kintamani <span aria-hidden="true" className="mx-1.5 text-white/50">·</span> Songan, Lake Batur, Bali
              </div>
            </div>

            <h1 className="font-display font-semibold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.3vw,3.85rem)] [text-wrap:balance] drop-shadow-sm">
              {heroHeadline}
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-white/85 leading-relaxed font-normal">
              {heroSubheadline}
            </p>
          </div>

          {/* Bottom Row: Signature Stepped-Tab Frosted Glass Search Bar + Language Toggle */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            {/* Frosted Glass Stepped Booking Widget */}
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[820px]"
            >
              {/* Stepped Tabs sitting seamlessly atop the glass bar */}
              <div
                role="tablist"
                aria-label="Booking category"
                className="inline-flex items-end ml-3 sm:ml-4 bg-white/60 backdrop-blur-md rounded-t-2xl p-1 pb-0 border-t border-x border-white/50"
              >
                {tabs.map((tab) => {
                  const active = criteria.tab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() =>
                        onCriteriaChange({
                          ...criteria,
                          tab: tab.id,
                        })
                      }
                      className={`px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white/95 text-[#165DFC] shadow-sm'
                          : 'text-slate-700 hover:text-slate-950 hover:bg-white/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Outer Translucent Glass Rim + Inner Crisp Glass Panel */}
              <div className="glass-shell rounded-[22px] sm:rounded-[26px] rounded-tl-[16px] p-2 sm:p-2.5">
                <div className="glass-surface rounded-[16px] sm:rounded-[18px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.05fr_auto] gap-3.5 sm:gap-4 items-end">
                  {criteria.tab === 'villas' && (
                    <>
                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.villaFields.label1}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.villaCategory}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                villaCategory: e.target.value as SearchCriteria['villaCategory'],
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="all">
                              {lang === 'en' ? 'All Villas (Songan Ridge)' : 'Semua Vila (Songan)'}
                            </option>
                            <option value="suite">Superior Caldera Villa</option>
                            <option value="cabin">Deluxe Thermal Cottage</option>
                            <option value="pavilion">Varuna Infinity Pavilion</option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.villaFields.label2}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.guests}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                guests: e.target.value,
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="2">
                              {lang === 'en' ? '2 Nights · 2 Guests' : '2 Malam · 2 Tamu'}
                            </option>
                            <option value="1">
                              {lang === 'en' ? '1 Night · 2 Guests' : '1 Malam · 2 Tamu'}
                            </option>
                            <option value="4">
                              {lang === 'en' ? '2 Nights · 4 Guests' : '2 Malam · 4 Tamu'}
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.villaFields.label3}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.budgetCeiling}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                budgetCeiling: e.target.value as SearchCriteria['budgetCeiling'],
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 tabular-nums appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="all">
                              {currency === 'USD'
                                ? `$${minVillaUsd} – $${maxVillaUsd} / night`
                                : `IDR ${Math.round(minVillaIdr / 1000)}k – ${(maxVillaIdr / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`}
                            </option>
                            <option value="under-1500">
                              {currency === 'USD' ? 'Under $100 / night' : '≤ IDR 1.50M / malam'}
                            </option>
                            <option value="luxury">
                              {currency === 'USD' ? '$100+ Pavilion' : 'IDR 1.50M+ Pavilion'}
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <button
                        type="submit"
                        className="h-11 px-6 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(22,93,252,0.32)] transition-colors duration-150 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165DFC]"
                      >
                        <Search className="h-4 w-4" />
                        <span>{copy.villaFields.cta}</span>
                      </button>
                    </>
                  )}

                  {criteria.tab === 'hotspring' && (
                    <>
                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.hotspringFields.label1}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.hotSpringSlotId}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                hotSpringSlotId: e.target.value,
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            {HOT_SPRING_SLOTS.map((slot) => (
                              <option key={slot.id} value={slot.id}>
                                {slot.time} · {slot.label[lang]}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.hotspringFields.label2}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.guests}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                guests: e.target.value,
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="2">2 {lang === 'en' ? 'Adults' : 'Dewasa'}</option>
                            <option value="4">4 {lang === 'en' ? 'Guests' : 'Tamu'}</option>
                            <option value="1">1 {lang === 'en' ? 'Guest' : 'Tamu'}</option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.hotspringFields.label3}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.hotSpringAccess}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                hotSpringAccess: e.target.value as 'inhouse' | 'daypass',
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="daypass">
                              {currency === 'USD'
                                ? `Day Pass ($${cms.dayPassUsd})`
                                : `Day Pass (IDR ${Math.round(cms.dayPassIdr / 1000)}k)`}
                            </option>
                            <option value="inhouse">
                              {lang === 'en' ? 'Villa Guest (Included)' : 'Tamu Vila (Gratis)'}
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <button
                        type="submit"
                        className="h-11 px-6 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(22,93,252,0.32)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165DFC]"
                      >
                        {copy.hotspringFields.cta}
                      </button>
                    </>
                  )}

                  {criteria.tab === 'packages' && (
                    <>
                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.packageFields.label1}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.packageId}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                packageId: e.target.value,
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            {packages.map((pkg) => (
                              <option key={pkg.id} value={pkg.id}>
                                {pkg.name[lang]}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.packageFields.label2}
                        </span>
                        <div className="relative">
                          <select
                            value={criteria.packageDuration}
                            onChange={(e) =>
                              onCriteriaChange({
                                ...criteria,
                                packageDuration: e.target.value,
                              })
                            }
                            className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-medium text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#165DFC]/35 focus:border-[#165DFC] cursor-pointer"
                          >
                            <option value="2D1N">2D1N · Sunrise &amp; Soak</option>
                            <option value="3D2N">3D2N · Honeymoon</option>
                            <option value="Day Pass">Day Pass</option>
                          </select>
                          <ChevronDown className="pointer-events-none h-4 w-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </label>

                      <div className="block">
                        <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                          {copy.packageFields.label3}
                        </span>
                        <div className="h-11 px-3.5 rounded-xl bg-[#F2F4F7] border border-slate-200/80 text-sm font-semibold text-slate-800 tabular-nums flex items-center">
                          {(() => {
                            const selected =
                              packages.find((p) => p.id === criteria.packageId) ?? packages[0];
                            if (!selected) return '-';
                            return currency === 'USD'
                              ? `$${selected.priceUsd}`
                              : `IDR ${selected.priceIdr.toLocaleString('id-ID')}`;
                          })()}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="h-11 px-6 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(22,93,252,0.32)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165DFC]"
                      >
                        {copy.packageFields.cta}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </form>

            {/* Quiet Language Switcher (outside Top Bar) */}
            <div className="inline-flex items-center self-start lg:self-end gap-1 p-1 rounded-xl bg-black/35 backdrop-blur-md border border-white/20 text-xs font-medium">
              <Globe className="h-3.5 w-3.5 text-white/70 ml-2 mr-1" />
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en' ? 'bg-white text-slate-900 font-semibold' : 'text-white/80 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLangChange('id')}
                className={`px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'id' ? 'bg-white text-slate-900 font-semibold' : 'text-white/80 hover:text-white'
                }`}
              >
                ID
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
