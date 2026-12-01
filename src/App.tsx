/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingModal, BookingSelection } from './components/BookingModal';
import {
  ConciergeLocationSection,
  type RecordBookingPayload,
} from './components/ConciergeLocationSection';
import { GlassFoldersSection } from './components/GlassFoldersSection';
import { HeroGlassStage, SearchCriteria } from './components/HeroGlassStage';
import { HotSpringDiningSection } from './components/HotSpringDiningSection';
import { TikTokGallerySection } from './components/TikTokGallerySection';
import { VillasSection } from './components/VillasSection';
import {
  buildDriveFolders,
  Currency,
  DEFAULT_CMS_SETTINGS,
  FolderLineItem,
  HOT_SPRING_SLOTS,
  Language,
  PACKAGES,
  PackageItem,
  RESORT_CONTACT,
  SiteCmsConfig,
  TikTokReviewItem,
  VILLAS,
  VillaItem,
} from './data/resortData';

function detectAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const { pathname, hash, search } = window.location;
  const params = new URLSearchParams(search);
  return pathname === '/admin' || hash === '#admin' || params.get('admin') === '1';
}

export default function App() {
  const [isAdminView, setIsAdminView] = useState<boolean>(detectAdminRoute);
  const [lang, setLang] = useState<Language>('id');
  const [currency, setCurrency] = useState<Currency>('IDR');

  const [cms, setCms] = useState<SiteCmsConfig>(DEFAULT_CMS_SETTINGS);
  const [villas, setVillas] = useState<VillaItem[]>(VILLAS);
  const [packages, setPackages] = useState<PackageItem[]>(PACKAGES);
  const [tiktokReviews, setTiktokReviews] = useState<TikTokReviewItem[]>([]);
  const [bookingVillaId, setBookingVillaId] = useState<string>(VILLAS[0].id);

  const [criteria, setCriteria] = useState<SearchCriteria>({
    tab: 'villas',
    villaCategory: 'all',
    guests: '2',
    budgetCeiling: 'all',
    hotSpringSlotId: HOT_SPRING_SLOTS[0].id,
    hotSpringAccess: 'daypass',
    packageId: PACKAGES[0].id,
    packageDuration: '2D1N',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalSelection, setModalSelection] = useState<BookingSelection>({
    type: 'villa',
    item: VILLAS[0],
  });

  const refreshPublicData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/site-data');
      if (!res.ok) return;
      const data = await res.json();

      if (data.settings) {
        setCms({
          ...DEFAULT_CMS_SETTINGS,
          ...data.settings,
        });
      }

      if (Array.isArray(data.villas) && data.villas.length > 0) {
        const mappedVillas: VillaItem[] = data.villas.map((v: any) => ({
          id: v.slug,
          dbId: v.id,
          category: v.category,
          name: { en: v.nameEn, id: v.nameId },
          kicker: { en: v.kickerEn, id: v.kickerId },
          specs: { en: v.specsEn, id: v.specsId },
          description: { en: v.descriptionEn, id: v.descriptionId },
          highlights: {
            en: Array.isArray(v.highlightsEn) ? v.highlightsEn : [],
            id: Array.isArray(v.highlightsId) ? v.highlightsId : [],
          },
          priceIdr: v.priceIdr,
          weekendPriceIdr: v.weekendPriceIdr,
          priceUsd: v.priceUsd,
          weekendPriceUsd: v.weekendPriceUsd,
          maxGuests: v.maxGuests,
          image: v.imageUrl,
        }));
        setVillas(mappedVillas);
        setBookingVillaId((prev) =>
          mappedVillas.some((v) => v.id === prev) ? prev : mappedVillas[0].id
        );
      }

      if (Array.isArray(data.packages) && data.packages.length > 0) {
        const mappedPkgs: PackageItem[] = data.packages.map((p: any) => ({
          id: p.slug,
          dbId: p.id,
          name: { en: p.nameEn, id: p.nameId },
          duration: p.duration,
          specs: { en: p.specsEn, id: p.specsId },
          description: { en: p.descriptionEn, id: p.descriptionId },
          priceIdr: p.priceIdr,
          priceUsd: p.priceUsd,
        }));
        setPackages(mappedPkgs);
        setCriteria((prev) => ({
          ...prev,
          packageId: mappedPkgs.some((p) => p.id === prev.packageId)
            ? prev.packageId
            : mappedPkgs[0].id,
        }));
      }

      if (Array.isArray(data.tiktokReviews)) {
        setTiktokReviews(data.tiktokReviews);
      }
    } catch {
      // Retain graceful default data when offline
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    const syncRoute = () => setIsAdminView(detectAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const enterAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitAdmin = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '#top';
    }
    setIsAdminView(false);
    refreshPublicData();
  };

  const handleRecordBooking = useCallback(async (payload: RecordBookingPayload) => {
    try {
      await fetch('/api/public/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Non-blocking: guest WhatsApp booking continues smoothly
    }
  }, []);

  const folders = useMemo(
    () => buildDriveFolders(villas, packages, cms),
    [villas, packages, cms]
  );

  const handleExecuteSearch = () => {
    if (criteria.tab === 'villas') {
      document.getElementById('villas')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (criteria.tab === 'hotspring') {
      const slot =
        HOT_SPRING_SLOTS.find((s) => s.id === criteria.hotSpringSlotId) ??
        HOT_SPRING_SLOTS[0];
      setModalSelection({ type: 'hotspring', item: slot });
      setModalOpen(true);
      return;
    }
    const pkg = packages.find((p) => p.id === criteria.packageId) ?? packages[0];
    if (pkg) {
      setModalSelection({ type: 'package', item: pkg });
      setModalOpen(true);
    }
  };

  const handleBookFolderItem = (item: FolderLineItem) => {
    if (item.bookingType === 'villa' && item.refId) {
      const found = villas.find((v) => v.id === item.refId) ?? villas[0];
      if (found) {
        setBookingVillaId(found.id);
        setModalSelection({ type: 'villa', item: found });
        setModalOpen(true);
      }
      return;
    }
    if (item.bookingType === 'package' && item.refId) {
      const pkg = packages.find((p) => p.id === item.refId) ?? packages[0];
      if (pkg) {
        setModalSelection({ type: 'package', item: pkg });
        setModalOpen(true);
      }
      return;
    }
    if (item.bookingType === 'hotspring' && item.refId) {
      const slot =
        HOT_SPRING_SLOTS.find((s) => s.id === item.refId) ?? HOT_SPRING_SLOTS[0];
      setModalSelection({ type: 'hotspring', item: slot });
      setModalOpen(true);
      return;
    }
    setModalSelection({ type: 'folderItem', item });
    setModalOpen(true);
  };

  const handleBookTikTokExperience = (review: TikTokReviewItem) => {
    if (review.category === 'Hot Spring') {
      setModalSelection({ type: 'hotspring', item: HOT_SPRING_SLOTS[0] });
      setModalOpen(true);
      return;
    }
    if (review.category === 'Honeymoon' && packages[1]) {
      setModalSelection({ type: 'package', item: packages[1] });
      setModalOpen(true);
      return;
    }
    if (review.category === 'Sunrise View' && packages[0]) {
      setModalSelection({ type: 'package', item: packages[0] });
      setModalOpen(true);
      return;
    }
    const defaultVilla = villas[0];
    if (defaultVilla) {
      setBookingVillaId(defaultVilla.id);
      setModalSelection({ type: 'villa', item: defaultVilla });
      setModalOpen(true);
    }
  };

  if (isAdminView) {
    return (
      <AdminDashboard
        onExitAdmin={exitAdmin}
        onRefreshPublicData={refreshPublicData}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#111827]">
        <main className="flex-1">
          <HeroGlassStage
            lang={lang}
            onLangChange={setLang}
            currency={currency}
            cms={cms}
            villas={villas}
            packages={packages}
            criteria={criteria}
            onCriteriaChange={setCriteria}
            onExecuteSearch={handleExecuteSearch}
            onReserveClick={() => {
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <VillasSection
            lang={lang}
            currency={currency}
            villas={villas}
            packages={packages}
            onCurrencyChange={setCurrency}
            activeCategory={criteria.villaCategory}
            onCategoryChange={(villaCategory) =>
              setCriteria((prev) => ({ ...prev, villaCategory }))
            }
            budgetCeiling={criteria.budgetCeiling}
            onResetBudget={() =>
              setCriteria((prev) => ({ ...prev, budgetCeiling: 'all' }))
            }
            onSelectVilla={(villa) => {
              setBookingVillaId(villa.id);
              setModalSelection({ type: 'villa', item: villa });
              setModalOpen(true);
            }}
            onSelectPackage={(pkg) => {
              setModalSelection({ type: 'package', item: pkg });
              setModalOpen(true);
            }}
          />

          <GlassFoldersSection
            lang={lang}
            currency={currency}
            folders={folders}
            onBookItem={handleBookFolderItem}
          />

          <TikTokGallerySection
            lang={lang}
            reviews={tiktokReviews}
            cms={cms}
            onBookExperience={handleBookTikTokExperience}
          />

          <HotSpringDiningSection
            lang={lang}
            currency={currency}
            cms={cms}
            selectedSlotId={criteria.hotSpringSlotId}
            onSelectSlot={(hotSpringSlotId) =>
              setCriteria((prev) => ({ ...prev, hotSpringSlotId }))
            }
            onBookThermal={(slot) => {
              setModalSelection({ type: 'hotspring', item: slot });
              setModalOpen(true);
            }}
          />

          <ConciergeLocationSection
            lang={lang}
            currency={currency}
            villas={villas}
            cms={cms}
            selectedVillaId={bookingVillaId}
            onSelectVillaId={setBookingVillaId}
            onRecordBooking={handleRecordBooking}
          />
        </main>

        {/* Quiet Hospitality Footer */}
        <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-md">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <img
                src={cms.logoUrl}
                alt="La Varuna Kintamani"
                className="h-11 w-11 rounded-full object-cover bg-white ring-1 ring-slate-200 shadow-xs shrink-0"
              />
              <div>
                <div className="font-display text-sm font-semibold text-slate-900">
                  {RESORT_CONTACT.fullTitle}
                </div>
                <div className="text-xs text-slate-500">
                  Songan A, Kintamani · Bangli, Bali 80652
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
              <a href="#villas" className="hover:text-slate-900 transition-colors">
                {lang === 'en' ? 'Villas' : 'Vila'}
              </a>
              <a href="#folders" className="hover:text-slate-900 transition-colors">
                {lang === 'en' ? 'Price Guide' : 'Daftar Harga'}
              </a>
              <a href="#tiktok-reviews" className="hover:text-slate-900 transition-colors">
                TikTok {cms.tiktokHandle}
              </a>
              <a href="#booking" className="hover:text-slate-900 transition-colors">
                {lang === 'en' ? 'WhatsApp Booking' : 'Booking WhatsApp'}
              </a>
              <a
                href={cms.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                Instagram
              </a>
              <button
                type="button"
                onClick={enterAdmin}
                className="hover:text-[#165DFC] transition-colors cursor-pointer"
              >
                Admin Portal
              </button>
            </div>

            <div className="text-xs text-slate-500">
              © 2026 {RESORT_CONTACT.fullTitle}. {lang === 'en' ? 'All rights reserved.' : 'Hak cipta dilindungi.'}
            </div>
          </div>
        </footer>

        <BookingModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          lang={lang}
          currency={currency}
          villas={villas}
          cms={cms}
          selection={modalSelection}
          onRecordBooking={handleRecordBooking}
        />
      </div>
    </MotionConfig>
  );
}
