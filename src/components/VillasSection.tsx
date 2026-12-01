import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import {
  Currency,
  formatMoney,
  Language,
  PackageItem,
  UI_COPY,
  VillaItem,
} from '../data/resortData';

interface VillasSectionProps {
  lang: Language;
  currency: Currency;
  villas: VillaItem[];
  packages: PackageItem[];
  onCurrencyChange: (currency: Currency) => void;
  activeCategory: 'all' | 'suite' | 'cabin' | 'pavilion';
  onCategoryChange: (category: 'all' | 'suite' | 'cabin' | 'pavilion') => void;
  budgetCeiling: 'all' | 'under-1500' | 'luxury';
  onResetBudget: () => void;
  onSelectVilla: (villa: VillaItem) => void;
  onSelectPackage: (pkg: PackageItem) => void;
}

export function VillasSection({
  lang,
  currency,
  villas,
  packages,
  onCurrencyChange,
  activeCategory,
  onCategoryChange,
  budgetCeiling,
  onResetBudget,
  onSelectVilla,
  onSelectPackage,
}: VillasSectionProps) {
  const copy = UI_COPY[lang].sections;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredVillas = villas.filter((villa) => {
    const categoryMatch = activeCategory === 'all' || villa.category === activeCategory;
    const budgetMatch =
      budgetCeiling === 'all' ||
      (budgetCeiling === 'under-1500' && villa.priceIdr <= 1500000) ||
      (budgetCeiling === 'luxury' && villa.priceIdr > 1500000);
    return categoryMatch && budgetMatch;
  });

  const filters: { id: 'all' | 'suite' | 'cabin' | 'pavilion'; label: string }[] = [
    { id: 'all', label: copy.filterAll },
    { id: 'suite', label: copy.filterSuite },
    { id: 'cabin', label: copy.filterCabin },
    { id: 'pavilion', label: copy.filterPavilion },
  ];

  return (
    <section id="villas" className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
      {/* Section Header + Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#9A7422] mb-2">
            {copy.villasEyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
            {copy.villasTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {copy.villasSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs">
            {filters.map((item) => {
              const active = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onCategoryChange(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs">
            <button
              type="button"
              onClick={() => onCurrencyChange('IDR')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currency === 'IDR' ? 'bg-[#165DFC] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IDR
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currency === 'USD' ? 'bg-[#165DFC] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              USD
            </button>
          </div>
        </div>
      </div>

      {budgetCeiling !== 'all' && (
        <div className="mt-5 flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl bg-white/75 border border-slate-200/80 text-xs sm:text-sm text-slate-700">
          <span>
            {lang === 'en'
              ? `Showing sanctuaries matching your budget filter (${filteredVillas.length} available).`
              : `Menampilkan vila sesuai filter anggaran Anda (${filteredVillas.length} tersedia).`}
          </span>
          <button
            type="button"
            onClick={onResetBudget}
            className="text-[#165DFC] font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'Show all rates' : 'Tampilkan semua tarif'}
          </button>
        </div>
      )}

      {filteredVillas.length === 0 ? (
        <div className="mt-10 glass-card-light rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            {lang === 'en'
              ? 'No sanctuaries match that exact combination'
              : 'Belum ada vila yang cocok dengan kombinasi tersebut'}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {lang === 'en'
              ? 'Reset the category or rate filter to view all Lake Batur villas.'
              : 'Atur ulang filter kategori atau tarif untuk melihat semua vila Danau Batur.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onResetBudget();
            }}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#165DFC] text-white text-sm font-semibold hover:bg-[#1249D6] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Reset Filters' : 'Atur Ulang Filter'}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredVillas.map((villa, idx) => (
            <motion.article
              key={villa.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="glass-card-light rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_20px_44px_-12px_rgba(15,23,42,0.12)]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-800">
                  {failedImages[villa.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-white p-6 text-center">
                      <span className="font-display text-lg font-semibold">{villa.name[lang]}</span>
                      <span className="mt-1 text-xs text-white/70">{villa.kicker[lang]}</span>
                    </div>
                  ) : (
                    <img
                      src={villa.image}
                      alt={villa.name[lang]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [villa.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="p-6">
                  <p className="text-xs font-medium text-[#9A7422]">{villa.kicker[lang]}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 tracking-tight">
                    {villa.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                    {villa.specs[lang]}
                  </p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {villa.description[lang]}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {villa.highlights[lang].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#165DFC] mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-200/70 bg-white/45 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-display text-lg font-semibold text-slate-900 tabular-nums">
                    {formatMoney(villa.priceIdr, villa.priceUsd, currency)}
                  </span>
                  <span className="text-[11px] text-slate-500 tabular-nums">
                    Weekday {copy.perNight} · Weekend{' '}
                    {formatMoney(villa.weekendPriceIdr, villa.weekendPriceUsd, currency)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectVilla(villa)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{copy.reserveVilla}</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Curated Retreat Packages Strip */}
      <div className="mt-14 pt-10 border-t border-slate-200/80">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
            {lang === 'en' ? 'Curated Kintamani Stay & Thermal Packages' : 'Paket Menginap & Wisata Pilihan'}
          </h3>
          <span className="text-xs text-slate-500">
            {lang === 'en' ? 'Published direct WhatsApp rates' : 'Harga resmi pemesanan WhatsApp'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card-light rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                  <span className="font-semibold text-[#9A7422]">{pkg.duration}</span>
                  <span className="tabular-nums font-semibold text-slate-900">
                    {formatMoney(pkg.priceIdr, pkg.priceUsd, currency)}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-semibold text-slate-900">
                  {pkg.name[lang]}
                </h4>
                <p className="mt-1 text-xs text-slate-500">{pkg.specs[lang]}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {pkg.description[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-slate-900/5 hover:bg-[#165DFC] text-slate-900 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'Book Package via WhatsApp' : 'Pesan Paket via WhatsApp'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
