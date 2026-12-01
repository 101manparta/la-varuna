/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingModal, BookingSelection } from './components/BookingModal';
import { ConciergeLocationSection } from './components/ConciergeLocationSection';
import { GlassFoldersSection } from './components/GlassFoldersSection';
import { HeroGlassStage, SearchCriteria } from './components/HeroGlassStage';
import { HotSpringDiningSection } from './components/HotSpringDiningSection';
import { VillasSection } from './components/VillasSection';
import {
  Currency,
  FolderLineItem,
  HOT_SPRING_SLOTS,
  Language,
  PACKAGES,
  RESORT_CONTACT,
  VILLAS,
} from './data/resortData';

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [currency, setCurrency] = useState<Currency>('IDR');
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
    const pkg =
      PACKAGES.find((p) => p.id === criteria.packageId) ?? PACKAGES[0];
    setModalSelection({ type: 'package', item: pkg });
    setModalOpen(true);
  };

  const handleBookFolderItem = (item: FolderLineItem) => {
    if (item.bookingType === 'villa' && item.refId) {
      const found = VILLAS.find((v) => v.id === item.refId) ?? VILLAS[0];
      setBookingVillaId(found.id);
      setModalSelection({ type: 'villa', item: found });
      setModalOpen(true);
      return;
    }
    if (item.bookingType === 'package' && item.refId) {
      const pkg = PACKAGES.find((p) => p.id === item.refId) ?? PACKAGES[0];
      setModalSelection({ type: 'package', item: pkg });
      setModalOpen(true);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#111827]">
        <main className="flex-1">
          <HeroGlassStage
            lang={lang}
            onLangChange={setLang}
            currency={currency}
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
            onBookItem={handleBookFolderItem}
          />

          <HotSpringDiningSection
            lang={lang}
            currency={currency}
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
            selectedVillaId={bookingVillaId}
            onSelectVillaId={setBookingVillaId}
          />
        </main>

        {/* Quiet Hospitality Footer */}
        <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-md">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/lavaruna-logo-round.png"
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
              <a href="#hotspring" className="hover:text-slate-900 transition-colors">
                {lang === 'en' ? 'Hot Spring' : 'Air Panas'}
              </a>
              <a href="#booking" className="hover:text-slate-900 transition-colors">
                {lang === 'en' ? 'WhatsApp Booking' : 'Booking WhatsApp'}
              </a>
              <a
                href={RESORT_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                Instagram
              </a>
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
          selection={modalSelection}
        />
      </div>
    </MotionConfig>
  );
}
