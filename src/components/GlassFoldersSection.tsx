import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FolderOpen, MessageCircle, X } from 'lucide-react';
import {
  Currency,
  DriveFolder,
  FolderLineItem,
  formatMoney,
  Language,
  UI_COPY,
} from '../data/resortData';

interface GlassFoldersSectionProps {
  lang: Language;
  currency: Currency;
  folders: DriveFolder[];
  onBookItem: (item: FolderLineItem) => void;
}

const FOLDER_STYLES: Record<
  DriveFolder['theme'],
  {
    back: string;
    tab: string;
    pocket: string;
    dot: string;
    badgeText: string;
  }
> = {
  cobalt: {
    back: 'bg-[#295BFF]',
    tab: 'bg-[#295BFF]',
    pocket:
      'bg-gradient-to-br from-[#9FB6FF]/80 via-[#DCE6FF]/75 to-[#5E84FF]/85',
    dot: 'bg-[#295BFF]',
    badgeText: 'text-[#1D4ED8]',
  },
  rose: {
    back: 'bg-[#FF1E4D]',
    tab: 'bg-[#FF1E4D]',
    pocket:
      'bg-gradient-to-br from-[#FF8AA3]/80 via-[#FFE0E7]/75 to-[#FF4A6E]/85',
    dot: 'bg-[#FF1E4D]',
    badgeText: 'text-[#E11D48]',
  },
  violet: {
    back: 'bg-[#B162FF]',
    tab: 'bg-[#B162FF]',
    pocket:
      'bg-gradient-to-br from-[#D6ACFF]/80 via-[#F2E5FF]/75 to-[#A855F7]/85',
    dot: 'bg-[#B162FF]',
    badgeText: 'text-[#7C3AED]',
  },
  emerald: {
    back: 'bg-[#07965B]',
    tab: 'bg-[#07965B]',
    pocket:
      'bg-gradient-to-br from-[#78DDB3]/80 via-[#E2FBF0]/75 to-[#10B981]/85',
    dot: 'bg-[#07965B]',
    badgeText: 'text-[#047857]',
  },
  obsidian: {
    back: 'bg-[#12141A]',
    tab: 'bg-[#12141A]',
    pocket:
      'bg-gradient-to-br from-[#6B7280]/75 via-[#E5E7EB]/75 to-[#1F2937]/85',
    dot: 'bg-[#12141A]',
    badgeText: 'text-slate-900',
  },
  vermilion: {
    back: 'bg-[#F04413]',
    tab: 'bg-[#F04413]',
    pocket:
      'bg-gradient-to-br from-[#FF997A]/80 via-[#FFE7DF]/75 to-[#F97316]/85',
    dot: 'bg-[#F04413]',
    badgeText: 'text-[#C2410C]',
  },
};

export function GlassFoldersSection({
  lang,
  currency,
  folders,
  onBookItem,
}: GlassFoldersSectionProps) {
  const copy = UI_COPY[lang].sections;
  const [openFolderId, setOpenFolderId] = useState<string>(folders[0]?.id ?? 'villa-rates');

  const activeFolder =
    folders.find((f) => f.id === openFolderId) ?? null;

  return (
    <section
      id="folders"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16"
    >
      {/* Section Header */}
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold tracking-wide text-[#9A7422] mb-2">
          {copy.foldersEyebrow}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
          {copy.foldersTitle}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {copy.foldersSub}
        </p>
      </div>

      {/* 6 Layered Frosted-Glass Folder Grid (inspired by attachment) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {folders.map((folder, index) => {
          const style = FOLDER_STYLES[folder.theme];
          const isOpen = openFolderId === folder.id;

          return (
            <motion.button
              key={folder.id}
              type="button"
              onClick={() =>
                setOpenFolderId((prev) => (prev === folder.id ? '' : folder.id))
              }
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover="hover"
              animate={isOpen ? 'hover' : 'rest'}
              aria-expanded={isOpen}
              className={`group relative text-left pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165DFC] rounded-[24px] cursor-pointer transition-transform duration-200 ${
                isOpen ? 'ring-2 ring-[#165DFC] ring-offset-4 ring-offset-[#F4F5F7]' : ''
              }`}
            >
              {/* Stepped Top-Left Folder Tab */}
              <div
                className={`relative z-0 ml-0 w-28 h-6 rounded-t-[14px] ${style.tab} shadow-sm`}
              />

              {/* Colored Folder Backplate */}
              <div
                className={`relative z-0 -mt-1.5 rounded-[22px] rounded-tl-none ${style.back} pt-8 pb-0 overflow-hidden shadow-[0_18px_38px_-12px_rgba(15,23,42,0.22)]`}
              >
                {/* 3 Fanned Mini Price / Document Cards Peeking Out */}
                <div className="relative h-20 px-4 flex items-end justify-center gap-2 pointer-events-none">
                  {/* Left Tilted Mini Card */}
                  <motion.div
                    variants={{
                      rest: { y: 8, rotate: -7 },
                      hover: { y: -4, rotate: -10 },
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="w-[31%] h-24 rounded-xl bg-white p-2.5 shadow-md border border-white/80 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                      <span className="text-[9px] font-semibold text-slate-400">
                        {folder.miniCards[0].code}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-slate-500 truncate">
                        {folder.miniCards[0].label[lang]}
                      </div>
                      <div className="text-xs font-bold text-slate-900 tabular-nums">
                        {folder.miniCards[0].metric}
                      </div>
                    </div>
                  </motion.div>

                  {/* Center Upright Mini Card */}
                  <motion.div
                    variants={{
                      rest: { y: 0, rotate: 0 },
                      hover: { y: -12, rotate: 0 },
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="w-[34%] h-26 rounded-xl bg-white p-2.5 shadow-lg border border-white/90 flex flex-col justify-between z-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                      <span className={`text-[9px] font-bold ${style.badgeText}`}>
                        {folder.miniCards[1].code}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-slate-500 truncate">
                        {folder.miniCards[1].label[lang]}
                      </div>
                      <div className="text-sm font-bold text-slate-900 tabular-nums">
                        {folder.miniCards[1].metric}
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Tilted Mini Card */}
                  <motion.div
                    variants={{
                      rest: { y: 8, rotate: 7 },
                      hover: { y: -4, rotate: 10 },
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="w-[31%] h-24 rounded-xl bg-white p-2.5 shadow-md border border-white/80 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                      <span className="text-[9px] font-semibold text-slate-400">
                        {folder.miniCards[2].code}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-slate-500 truncate">
                        {folder.miniCards[2].label[lang]}
                      </div>
                      <div className="text-xs font-bold text-slate-900 tabular-nums">
                        {folder.miniCards[2].metric}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Frosted Glass Front Pocket */}
                <div
                  className={`relative z-20 -mt-5 rounded-[20px] ${style.pocket} backdrop-blur-xl border-t border-white/70 px-5 pt-7 pb-5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]`}
                >
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium text-white/90 drop-shadow-xs">
                        {folder.itemCountLabel[lang]}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-semibold text-white tracking-tight drop-shadow-xs truncate">
                        {folder.title[lang]}
                      </h3>
                      <p className="mt-0.5 text-xs text-white/90 truncate drop-shadow-xs">
                        {folder.subtitle[lang]}
                      </p>
                    </div>

                    {/* Subtle Signature Wave Glyph (echoing the folder motif & La Varuna waves) */}
                    <div className="shrink-0 flex flex-col items-end gap-1.5">
                      <svg
                        viewBox="0 0 44 14"
                        className="w-10 h-3.5 text-white/85"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 7C6 2 10 2 14 7C18 12 22 12 26 7C30 2 34 2 42 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[11px] font-semibold text-white/95">
                        {isOpen
                          ? lang === 'en'
                            ? 'Opened'
                            : 'Terbuka'
                          : lang === 'en'
                          ? 'Open'
                          : 'Buka'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Expanded Folder Contents Drawer */}
      <AnimatePresence mode="wait">
        {activeFolder && (
          <motion.div
            key={activeFolder.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 glass-card-light rounded-[24px] p-6 sm:p-8 border border-white/90"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
              <div className="flex items-center gap-3.5">
                <div
                  className={`h-10 w-10 rounded-xl ${FOLDER_STYLES[activeFolder.theme].back} text-white flex items-center justify-center shrink-0`}
                >
                  <FolderOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {activeFolder.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {activeFolder.subtitle[lang]} · {activeFolder.itemCountLabel[lang]}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpenFolderId('')}
                aria-label="Close folder details"
                className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 divide-y divide-slate-200/70">
              {activeFolder.items.map((item) => (
                <div
                  key={item.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <h4 className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.title[lang]}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.detail[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    {item.priceIdr !== undefined && item.priceUsd !== undefined && (
                      <div className="text-left sm:text-right">
                        <span className="block font-display text-base sm:text-lg font-semibold text-slate-900 tabular-nums">
                          {formatMoney(item.priceIdr, item.priceUsd, currency)}
                        </span>
                        {item.unit && (
                          <span className="text-xs text-slate-500">
                            {item.unit[lang]}
                          </span>
                        )}
                      </div>
                    )}

                    {item.bookable && (
                      <button
                        type="button"
                        onClick={() => onBookItem(item)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{lang === 'en' ? 'Book WA' : 'Pesan WA'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
