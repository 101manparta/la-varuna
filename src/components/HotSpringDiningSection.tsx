import { useState } from 'react';
import { Flame, Coffee } from 'lucide-react';
import {
  Currency,
  HOT_SPRING_SLOTS,
  HotSpringSlot,
  Language,
  SiteCmsConfig,
  UI_COPY,
} from '../data/resortData';

interface HotSpringDiningSectionProps {
  lang: Language;
  currency: Currency;
  cms: SiteCmsConfig;
  selectedSlotId: string;
  onSelectSlot: (slotId: string) => void;
  onBookThermal: (slot: HotSpringSlot) => void;
}

type DiningTab = 'breakfast' | 'coffee' | 'dinner';

const DINING_MENU: Record<
  DiningTab,
  {
    label: Record<Language, string>;
    hours: string;
    items: Record<Language, { title: string; detail: string }[]>;
  }
> = {
  breakfast: {
    label: { en: 'Sunrise Breakfast', id: 'Sarapan Pagi' },
    hours: '07:00 – 10:30',
    items: {
      en: [
        {
          title: 'Caldera Avocado & Poached Farm Eggs',
          detail: 'Sourdough toast, smoked Bali trout, roasted cherry tomatoes',
        },
        {
          title: 'Highland Tropical Bowl',
          detail: 'Bedugul strawberries, dragon fruit, toasted coconut granola, honey',
        },
      ],
      id: [
        {
          title: 'Roti Sourdough Alpukat & Telur Rebus',
          detail: 'Ikan trout asap Bali, tomat ceri panggang, rempah lokal',
        },
        {
          title: 'Mangkuk Buah Segar Dataran Tinggi',
          detail: 'Stroberi Bedugul, buah naga, granola kelapa panggang, madu hutan',
        },
      ],
    },
  },
  coffee: {
    label: { en: 'Kintamani Arabica', id: 'Kopi Kintamani' },
    hours: '06:30 – 20:00',
    items: {
      en: [
        {
          title: 'Single-Origin Songan V60 Pour-Over',
          detail: 'Washed Kintamani Arabica · Citrus blossom, cane sugar, clean finish',
        },
        {
          title: 'Volcanic Ginger & Lemongrass Brew',
          detail: 'Warm highland herbal infusion served in stoneware',
        },
      ],
      id: [
        {
          title: 'Seduh Manual V60 Single-Origin Songan',
          detail: 'Arabika Kintamani · Aroma jeruk segar, gula aren, bersih di tenggorokan',
        },
        {
          title: 'Wedang Jahe Vulkanik & Serai',
          detail: 'Infusi herbal hangat dataran tinggi untuk udara pagi Kintamani',
        },
      ],
    },
  },
  dinner: {
    label: { en: 'Lakeside Dinner', id: 'Makan Malam' },
    hours: '17:30 – 21:30',
    items: {
      en: [
        {
          title: 'Grilled Lake Batur Mujair Nyat-Nyat',
          detail: 'Slow-simmered Balinese base genep, steamed red rice, sambal matah',
        },
        {
          title: 'Highland Vegetable & Herb Hotpot',
          detail: 'Rich ginger-turmeric broth for cool 19°C caldera evenings',
        },
      ],
      id: [
        {
          title: 'Mujair Nyat-Nyat Khas Danau Batur',
          detail: 'Bumbu base genep Bali, nasi beras merah, sambal matah segar',
        },
        {
          title: 'Hotpot Sayur & Rempah Hangat',
          detail: 'Kuah jahe kunyit hangat yang pas untuk malam sejuk 19°C',
        },
      ],
    },
  },
};

export function HotSpringDiningSection({
  lang,
  currency,
  cms,
  selectedSlotId,
  onSelectSlot,
  onBookThermal,
}: HotSpringDiningSectionProps) {
  const copy = UI_COPY[lang].sections;
  const [diningTab, setDiningTab] = useState<DiningTab>('coffee');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeSlot =
    HOT_SPRING_SLOTS.find((s) => s.id === selectedSlotId) ?? HOT_SPRING_SLOTS[0];

  const dayPassLabel =
    currency === 'USD'
      ? `$${cms.dayPassUsd} / visitor`
      : `IDR ${cms.dayPassIdr.toLocaleString('id-ID')} / tamu`;

  return (
    <section
      id="hotspring"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 sm:py-16 space-y-10"
    >
      {/* Block 1: Natural Volcanic Hot Spring (2-column stretched layout) */}
      <div className="glass-card-light rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 relative min-h-[300px] bg-slate-900">
          {imgErrors.hotspring ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-white p-8">
              <Flame className="h-8 w-8 text-amber-400 mb-3" />
              <span className="font-display text-xl font-semibold">
                {copy.hotspringTitle}
              </span>
            </div>
          ) : (
            <img
              src={cms.hotSpringImageUrl}
              alt="La Varuna Kintamani natural volcanic basalt hot spring pool"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((p) => ({ ...p, hotspring: true }))}
              className="w-full h-full lg:h-full object-cover"
            />
          )}
        </div>

        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#9A7422]">
              {copy.hotspringEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              {copy.hotspringTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.hotspringDesc}
            </p>

            {/* Interactive Thermal Time-Slot Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                <span className="font-semibold text-slate-800">
                  {lang === 'en' ? 'Select thermal soak session' : 'Pilih sesi berendam'}
                </span>
                <span className="tabular-nums">
                  {lang === 'en' ? 'Free for Villa Guests' : 'Gratis bagi Tamu Vila'} · {dayPassLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HOT_SPRING_SLOTS.map((slot) => {
                  const active = slot.id === activeSlot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => onSelectSlot(slot.id)}
                      className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white/75 text-slate-800 border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className={active ? 'text-white/80' : 'text-slate-500'}>
                          {slot.time}
                        </span>
                        <span className={active ? 'text-amber-300 font-semibold' : 'text-[#9A7422] font-semibold'}>
                          {slot.temp}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-semibold">
                        {slot.label[lang]}
                      </div>
                      <div className={`mt-0.5 text-xs ${active ? 'text-white/70' : 'text-slate-500'}`}>
                        {slot.availability[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{activeSlot.label[lang]}</span>
              <span className="mx-1.5 text-slate-400">·</span>
              <span className="tabular-nums">{activeSlot.time}</span>
            </div>
            <button
              type="button"
              onClick={() => onBookThermal(activeSlot)}
              className="px-5 py-2.5 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.bookSlot}
            </button>
          </div>
        </div>
      </div>

      {/* Block 2: Caldera Glass Terrace Dining & Kintamani Coffee */}
      <div
        id="dining"
        className="glass-card-light rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6 order-2 lg:order-1">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#9A7422]">
              {copy.diningEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              {copy.diningTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.diningDesc}
            </p>

            {/* Dining Highlight Tabs */}
            <div className="mt-6 inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900/5 border border-slate-200/80">
              {(['breakfast', 'coffee', 'dinner'] as DiningTab[]).map((tabKey) => {
                const active = diningTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setDiningTab(tabKey)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {DINING_MENU[tabKey].label[lang]}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-4">
              {DINING_MENU[diningTab].items[lang].map((dish) => (
                <div
                  key={dish.title}
                  className="pb-4 border-b border-slate-200/70 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      {dish.title}
                    </h3>
                    <span className="text-xs text-slate-500 tabular-nums shrink-0">
                      {DINING_MENU[diningTab].hours}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {dish.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-600">
            <span>
              {lang === 'en'
                ? 'In-villa floating & terrace breakfast available upon check-in'
                : 'Sarapan teras atau terapung tersedia saat check-in'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[300px] bg-slate-900 order-1 lg:order-2">
          {imgErrors.dining ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-white p-8">
              <Coffee className="h-8 w-8 text-amber-400 mb-3" />
              <span className="font-display text-xl font-semibold">
                {copy.diningTitle}
              </span>
            </div>
          ) : (
            <img
              src={cms.diningImageUrl}
              alt="Kintamani glass terrace dining with single-origin pour-over coffee overlooking Mount Batur"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((p) => ({ ...p, dining: true }))}
              className="w-full h-full lg:h-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}
