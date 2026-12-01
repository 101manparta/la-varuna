import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Eye, Heart, MessageCircle, Play, X } from 'lucide-react';
import { Language, SiteCmsConfig, TikTokReviewItem, UI_COPY } from '../data/resortData';

interface TikTokGallerySectionProps {
  lang: Language;
  reviews: TikTokReviewItem[];
  cms: SiteCmsConfig;
  onBookExperience: (review: TikTokReviewItem) => void;
}

function extractTikTokVideoId(url: string): string | null {
  const match = url.match(/\/video\/(\d+)/);
  return match ? match[1] : null;
}

export function TikTokGallerySection({
  lang,
  reviews,
  cms,
  onBookExperience,
}: TikTokGallerySectionProps) {
  const copy = UI_COPY[lang].sections;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [spotlight, setSpotlight] = useState<TikTokReviewItem | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<number, boolean>>({});

  const categories = ['all', 'Room Tour', 'Hot Spring', 'Sunrise View', 'Honeymoon', 'Dining'];

  const filtered = reviews.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section
      id="tiktok-reviews"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#9A7422] mb-2">
            {copy.tiktokEyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
            {copy.tiktokTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {copy.tiktokSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat === 'all'
                    ? lang === 'en'
                      ? `All (${reviews.length})`
                      : `Semua (${reviews.length})`
                    : cat}
                </button>
              );
            })}
          </div>

          <a
            href={cms.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{cms.tiktokHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 10-Item TikTok Vertical Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 glass-card-light rounded-2xl p-10 text-center">
          <p className="text-sm text-slate-600">
            {lang === 'en'
              ? 'No TikTok review items in this category yet.'
              : 'Belum ada konten review TikTok pada kategori ini.'}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSpotlight(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.3,
                delay: (idx % 5) * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[3/4] rounded-[20px] overflow-hidden bg-slate-900 border border-white/60 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.28)] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165DFC]"
            >
              {failedThumbs[item.id] ? (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center p-4 text-center text-white text-xs font-medium">
                  {lang === 'en' ? item.titleEn : item.titleId}
                </div>
              ) : (
                <img
                  src={item.thumbnailUrl}
                  alt={lang === 'en' ? item.titleEn : item.titleId}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedThumbs((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
              )}

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D16]/90 via-[#090D16]/25 to-[#090D16]/35"
              />

              {/* Top Overlay Row */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] text-white/90">
                <span className="font-medium truncate">{item.category}</span>
                <span className="tabular-nums text-white/80 shrink-0">
                  {item.durationLabel}
                </span>
              </div>

              {/* Center Play Glass Ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="h-11 w-11 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-4 w-4 fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Caption & Creator */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-[11px] font-medium text-amber-300 truncate">
                  {item.creatorHandle}
                </div>
                <h3 className="mt-0.5 font-display text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                  {lang === 'en' ? item.titleEn : item.titleId}
                </h3>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-white/80 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {item.viewsLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {item.likesLabel}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Spotlight Modal for Selected TikTok Review */}
      <AnimatePresence>
        {spotlight && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tiktok-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSpotlight(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl rounded-[24px] glass-surface border border-white/80 shadow-2xl overflow-hidden text-slate-900 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Left: Vertical Preview or TikTok Embed */}
              <div className="md:col-span-5 relative bg-slate-900 min-h-[280px] md:min-h-[420px]">
                {(() => {
                  const vid = extractTikTokVideoId(spotlight.tiktokUrl);
                  if (vid) {
                    return (
                      <iframe
                        src={`https://www.tiktok.com/embed/v2/${vid}`}
                        title={lang === 'en' ? spotlight.titleEn : spotlight.titleId}
                        className="w-full h-full min-h-[420px] border-0"
                        allow="encrypted-media;"
                      />
                    );
                  }
                  return (
                    <>
                      <img
                        src={spotlight.thumbnailUrl}
                        alt={lang === 'en' ? spotlight.titleEn : spotlight.titleId}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="text-xs font-semibold text-amber-300">
                          {spotlight.creatorHandle}
                        </span>
                        <div className="mt-1 text-xs text-white/80 tabular-nums">
                          {spotlight.viewsLabel} views · {spotlight.likesLabel} likes
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Right: Review Details & Actions */}
              <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-[#9A7422]">
                        {spotlight.category} · {spotlight.creatorHandle}
                      </span>
                      <h3
                        id="tiktok-modal-title"
                        className="mt-1 font-display text-xl font-semibold text-slate-900"
                      >
                        {lang === 'en' ? spotlight.titleEn : spotlight.titleId}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSpotlight(null)}
                      aria-label="Close TikTok review"
                      className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm text-slate-600">
                    {lang === 'en' ? spotlight.captionEn : spotlight.captionId}
                  </p>

                  <div className="mt-5 p-4 rounded-2xl bg-[#F2F4F7] border border-slate-200/80">
                    <div className="text-xs font-semibold text-slate-500 mb-1.5">
                      {lang === 'en' ? 'Visitor Review Highlight' : 'Kutipan Review Tamu'}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      "{lang === 'en' ? spotlight.reviewQuoteEn : spotlight.reviewQuoteId}"
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-200/80">
                  <a
                    href={spotlight.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-11 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>
                      {lang === 'en' ? 'Open on TikTok' : 'Buka di TikTok'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = spotlight;
                      setSpotlight(null);
                      onBookExperience(chosen);
                    }}
                    className="flex-1 h-11 px-4 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Book Similar Stay' : 'Pesan Pengalaman Ini'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
