import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import {
  Currency,
  FolderLineItem,
  formatMoney,
  HotSpringSlot,
  Language,
  PackageItem,
  SiteCmsConfig,
  VillaItem,
} from '../data/resortData';
import type { RecordBookingPayload } from './ConciergeLocationSection';

export type BookingSelection =
  | { type: 'villa'; item: VillaItem }
  | { type: 'package'; item: PackageItem }
  | { type: 'hotspring'; item: HotSpringSlot }
  | { type: 'folderItem'; item: FolderLineItem };

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  currency: Currency;
  villas: VillaItem[];
  cms: SiteCmsConfig;
  selection: BookingSelection;
  onRecordBooking: (payload: RecordBookingPayload) => void;
}

export function BookingModal({
  open,
  onClose,
  lang,
  currency,
  villas,
  cms,
  selection,
  onRecordBooking,
}: BookingModalProps) {
  const [selectedVillaId, setSelectedVillaId] = useState(
    selection.type === 'villa' ? selection.item.id : (villas[0]?.id ?? '')
  );
  const [rateTier, setRateTier] = useState<'weekday' | 'weekend'>('weekday');
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState('2026-12-14');
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (selection.type === 'villa') {
      setSelectedVillaId(selection.item.id);
    } else if (!selectedVillaId && villas[0]) {
      setSelectedVillaId(villas[0].id);
    }
  }, [selection, open, villas, selectedVillaId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeVilla = villas.find((v) => v.id === selectedVillaId) ?? villas[0];

  const computeTotals = () => {
    if (selection.type === 'villa' && activeVilla) {
      const rateIdr =
        rateTier === 'weekend' ? activeVilla.weekendPriceIdr : activeVilla.priceIdr;
      const rateUsd =
        rateTier === 'weekend' ? activeVilla.weekendPriceUsd : activeVilla.priceUsd;
      return {
        itemType: 'villa',
        title: `${activeVilla.name[lang]} (${rateTier === 'weekend' ? 'Weekend' : 'Weekday'})`,
        unitIdr: rateIdr * nights,
        unitUsd: rateUsd * nights,
        summaryLine:
          lang === 'en'
            ? `${nights} night(s) · ${guests} guest(s) · Check-in ${checkIn}`
            : `${nights} malam · ${guests} tamu · Check-in ${checkIn}`,
      };
    }
    if (selection.type === 'package') {
      return {
        itemType: 'package',
        title: selection.item.name[lang],
        unitIdr: selection.item.priceIdr,
        unitUsd: selection.item.priceUsd,
        summaryLine: `${selection.item.duration} · ${guests} ${lang === 'en' ? 'guests' : 'tamu'} · ${checkIn}`,
      };
    }
    if (selection.type === 'folderItem') {
      const qty = selection.item.bookingType === 'addon' ? 1 : nights;
      return {
        itemType: selection.item.bookingType ?? 'addon',
        title: selection.item.title[lang],
        unitIdr: (selection.item.priceIdr ?? 0) * qty,
        unitUsd: (selection.item.priceUsd ?? 0) * qty,
        summaryLine:
          lang === 'en'
            ? `${guests} guest(s) · Date ${checkIn}`
            : `${guests} tamu · Tanggal ${checkIn}`,
      };
    }
    const slotItem = selection.type === 'hotspring' ? selection.item : null;
    return {
      itemType: 'hotspring',
      title: slotItem ? `${slotItem.label[lang]} (${slotItem.time})` : 'Thermal Day Pass',
      unitIdr: cms.dayPassIdr * guests,
      unitUsd: cms.dayPassUsd * guests,
      summaryLine:
        lang === 'en'
          ? `${guests} visitor(s) · Thermal Day Pass · ${checkIn}`
          : `${guests} pengunjung · Tiket Harian Air Panas · ${checkIn}`,
    };
  };

  const totals = computeTotals();
  const whatsappText = encodeURIComponent(
    lang === 'en'
      ? `Hello La Varuna Kintamani,\nI would like to book via WhatsApp:\n• Item: ${totals.title}\n• Schedule: ${totals.summaryLine}\n• Estimated Total: ${formatMoney(totals.unitIdr, totals.unitUsd, currency)}\n• Guest: ${guestName || 'Guest'} (${guestContact || '-'})${note ? `\n• Note: ${note}` : ''}`
      : `Halo La Varuna Kintamani,\nSaya ingin booking langsung via WhatsApp:\n• Pilihan: ${totals.title}\n• Jadwal: ${totals.summaryLine}\n• Estimasi Total: ${formatMoney(totals.unitIdr, totals.unitUsd, currency)}\n• Nama Tamu: ${guestName || 'Tamu'} (${guestContact || '-'})${note ? `\n• Catatan: ${note}` : ''}`
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-[24px] glass-surface border border-white/80 shadow-[0_32px_80px_rgba(10,14,23,0.45)] overflow-hidden text-slate-900"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between gap-4 bg-white/60">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={cms.logoUrl}
                  alt="La Varuna"
                  className="h-8 w-8 rounded-full object-cover bg-white ring-1 ring-slate-200 shrink-0"
                />
                <h2
                  id="booking-modal-title"
                  className="font-display text-base font-semibold text-slate-900 truncate"
                >
                  {lang === 'en' ? 'Direct WhatsApp Booking' : 'Booking Langsung WhatsApp'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-2xl bg-[#F2F4F7] border border-slate-200/80">
                <div className="text-xs font-medium text-[#9A7422]">
                  {lang === 'en' ? 'Selected Booking Item' : 'Pilihan Reservasi'}
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-slate-900">
                  {totals.title}
                </div>
                <div className="mt-1 text-xs text-slate-500 tabular-nums">
                  {totals.summaryLine}
                </div>
              </div>

              {selection.type === 'villa' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'en' ? 'Villa Type' : 'Tipe Vila'}
                    </span>
                    <select
                      value={selectedVillaId}
                      onChange={(e) => setSelectedVillaId(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900 cursor-pointer"
                    >
                      {villas.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name[lang]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'en' ? 'Rate Period' : 'Tarif'}
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F4F5F7] border border-slate-200 h-10">
                      <button
                        type="button"
                        onClick={() => setRateTier('weekday')}
                        className={`rounded-lg text-xs font-semibold cursor-pointer ${
                          rateTier === 'weekday' ? 'bg-slate-900 text-white' : 'text-slate-600'
                        }`}
                      >
                        Weekday
                      </button>
                      <button
                        type="button"
                        onClick={() => setRateTier('weekend')}
                        className={`rounded-lg text-xs font-semibold cursor-pointer ${
                          rateTier === 'weekend' ? 'bg-slate-900 text-white' : 'text-slate-600'
                        }`}
                      >
                        Weekend
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                <label className="block col-span-1">
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    {selection.type === 'hotspring'
                      ? lang === 'en'
                        ? 'Visitors'
                        : 'Tamu'
                      : lang === 'en'
                      ? 'Nights'
                      : 'Malam'}
                  </span>
                  <select
                    value={selection.type === 'hotspring' ? guests : nights}
                    onChange={(e) =>
                      selection.type === 'hotspring'
                        ? setGuests(Number(e.target.value))
                        : setNights(Number(e.target.value))
                    }
                    className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900 tabular-nums cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block col-span-2">
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'Arrival Date' : 'Tanggal Kedatangan'}
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900 tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'Guest Name' : 'Nama Pemesan'}
                  </span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={lang === 'en' ? 'Your full name' : 'Nama lengkap'}
                    className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'WhatsApp Number' : 'Nomor WhatsApp'}
                  </span>
                  <input
                    type="tel"
                    value={guestContact}
                    onChange={(e) => setGuestContact(e.target.value)}
                    placeholder="+62 812..."
                    className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Note (optional)' : 'Catatan (opsional)'}
                </span>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Add 4WD sunrise jeep, honeymoon bath...'
                      : 'Tambah jip sunrise, dekorasi honeymoon...'
                  }
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F5F7] border border-slate-200 text-sm text-slate-900"
                />
              </label>

              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-slate-500">
                    {lang === 'en' ? 'Estimated total' : 'Estimasi total'}
                  </span>
                  <span className="font-display text-lg font-semibold text-slate-900 tabular-nums">
                    {formatMoney(totals.unitIdr, totals.unitUsd, currency)}
                  </span>
                </div>
                <a
                  href={`https://wa.me/${cms.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onRecordBooking({
                      guestName: guestName.trim() || 'Website Guest',
                      guestPhone: guestContact.trim() || '-',
                      itemType: totals.itemType,
                      itemName: totals.title,
                      rateTier,
                      checkInDate: checkIn,
                      nights: selection.type === 'hotspring' ? 1 : nights,
                      guests,
                      addonsSummary: totals.summaryLine,
                      totalIdr: totals.unitIdr,
                      notes: note,
                    })
                  }
                  className="h-11 px-5 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(22,93,252,0.3)] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Book via WhatsApp' : 'Kirim ke WhatsApp'}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
