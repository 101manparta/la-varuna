import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  Check,
  ClipboardList,
  LogOut,
  MessageCircle,
  Palette,
  Plus,
  RefreshCw,
  Tag,
  Trash2,
} from 'lucide-react';
import { auth, googleAuthProvider } from '../lib/firebase';
import {
  BookingRecord,
  PackageItem,
  SiteCmsConfig,
  TikTokReviewItem,
  VillaItem,
} from '../data/resortData';

interface AdminDashboardProps {
  onExitAdmin: () => void;
  onRefreshPublicData: () => Promise<void>;
}

type AdminTab = 'overview' | 'orders' | 'pricing' | 'cms';

const LOCAL_IMAGE_PRESETS = [
  { label: 'Glass Villa Dusk (Uploaded)', url: '/assets/aistudio/IMG_4163_634cae7d.webp' },
  { label: 'Caldera Infinity Villa', url: '/src/assets/images/hero_lavaruna_caldera_1796045392411.jpg' },
  { label: 'Superior Caldera Suite', url: '/src/assets/images/villa_caldera_suite_1796045392143.jpg' },
  { label: 'Deluxe Thermal Cottage', url: '/src/assets/images/villa_lakefront_cabin_1796045393770.jpg' },
  { label: 'Songan Hot Spring', url: '/src/assets/images/hot_spring_sanctuary_1796045393500.jpg' },
  { label: 'Kintamani Glass Dining', url: '/src/assets/images/kintamani_dining_lounge_1796045394377.jpg' },
];

export function AdminDashboard({
  onExitAdmin,
  onRefreshPublicData,
}: AdminDashboardProps) {
  const [fbUser, setFbUser] = useState<User | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [loadError, setLoadError] = useState('');

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [villas, setVillas] = useState<VillaItem[]>([]);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [cms, setCms] = useState<SiteCmsConfig | null>(null);
  const [tiktokList, setTiktokList] = useState<TikTokReviewItem[]>([]);

  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [orderSearch, setOrderSearch] = useState<string>('');

  // New package form state
  const [newPkgNameId, setNewPkgNameId] = useState('');
  const [newPkgDuration, setNewPkgDuration] = useState('2D1N');
  const [newPkgSpecsId, setNewPkgSpecsId] = useState('');
  const [newPkgPriceIdr, setNewPkgPriceIdr] = useState(1450000);

  // New TikTok review form state
  const [newTtTitle, setNewTtTitle] = useState('');
  const [newTtCreator, setNewTtCreator] = useState('@lavaruna');
  const [newTtCategory, setNewTtCategory] = useState('Room Tour');
  const [newTtUrl, setNewTtUrl] = useState('https://www.tiktok.com/@lavaruna');
  const [newTtThumb, setNewTtThumb] = useState('/assets/aistudio/IMG_4163_634cae7d.webp');
  const [newTtQuote, setNewTtQuote] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFbUser(user);
      if (user) {
        try {
          const tok = await user.getIdToken();
          setIdToken(tok);
        } catch {
          setIdToken(null);
        }
      } else {
        setIdToken(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const fetchDashboard = useCallback(async (token: string) => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      const data = await res.json();
      setBookings(data.bookings ?? []);
      setCms(data.settings ?? null);
      setTiktokList(data.tiktokReviews ?? []);
      setVillas(
        (data.villas ?? []).map((v: any) => ({
          id: v.slug,
          dbId: v.id,
          category: v.category,
          name: { en: v.nameEn, id: v.nameId },
          kicker: { en: v.kickerEn, id: v.kickerId },
          specs: { en: v.specsEn, id: v.specsId },
          description: { en: v.descriptionEn, id: v.descriptionId },
          highlights: { en: v.highlightsEn ?? [], id: v.highlightsId ?? [] },
          priceIdr: v.priceIdr,
          weekendPriceIdr: v.weekendPriceIdr,
          priceUsd: v.priceUsd,
          weekendPriceUsd: v.weekendPriceUsd,
          maxGuests: v.maxGuests,
          image: v.imageUrl,
        }))
      );
      setPackages(
        (data.packages ?? []).map((p: any) => ({
          id: p.slug,
          dbId: p.id,
          name: { en: p.nameEn, id: p.nameId },
          duration: p.duration,
          specs: { en: p.specsEn, id: p.specsId },
          description: { en: p.descriptionEn, id: p.descriptionId },
          priceIdr: p.priceIdr,
          priceUsd: p.priceUsd,
        }))
      );
    } catch (err: any) {
      setLoadError(err.message || 'Gagal memuat dashboard admin.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (idToken) {
      fetchDashboard(idToken);
    }
  }, [idToken, fetchDashboard]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      const tok = await cred.user.getIdToken();
      setIdToken(tok);
    } catch (err: any) {
      setAuthError(err.message || 'Login Google gagal.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIdToken(null);
  };

  const handleUpdateBookingStatus = async (bookingId: number, status: string) => {
    if (!idToken) return;
    setSavingId(`bk-${bookingId}`);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Gagal memperbarui status');
      const data = await res.json();
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? data.booking : b))
      );
      showToast('Status pesanan diperbarui');
    } catch {
      showToast('Gagal menyimpan status pesanan');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteBooking = async (bookingId: number) => {
    if (!idToken) return;
    setSavingId(`del-bk-${bookingId}`);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!res.ok) throw new Error('Delete failed');
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      showToast('Pesanan dihapus');
    } catch {
      showToast('Gagal menghapus pesanan');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveVilla = async (villa: VillaItem) => {
    if (!idToken || !villa.dbId) return;
    setSavingId(`villa-${villa.dbId}`);
    try {
      const res = await fetch(`/api/admin/villas/${villa.dbId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          nameEn: villa.name.en,
          nameId: villa.name.id,
          kickerEn: villa.kicker.en,
          kickerId: villa.kicker.id,
          specsEn: villa.specs.en,
          specsId: villa.specs.id,
          descriptionEn: villa.description.en,
          descriptionId: villa.description.id,
          priceIdr: villa.priceIdr,
          weekendPriceIdr: villa.weekendPriceIdr,
          priceUsd: Math.max(1, Math.round(villa.priceIdr / 15600)),
          weekendPriceUsd: Math.max(1, Math.round(villa.weekendPriceIdr / 15600)),
          maxGuests: villa.maxGuests,
          imageUrl: villa.image,
          isActive: true,
        }),
      });
      if (!res.ok) throw new Error('Save villa failed');
      await onRefreshPublicData();
      showToast(`Harga & info ${villa.name.id} tersimpan`);
    } catch {
      showToast('Gagal menyimpan perubahan vila');
    } finally {
      setSavingId(null);
    }
  };

  const handleSavePackage = async (pkg: PackageItem) => {
    if (!idToken || !pkg.dbId) return;
    setSavingId(`pkg-${pkg.dbId}`);
    try {
      const res = await fetch(`/api/admin/packages/${pkg.dbId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          nameEn: pkg.name.en,
          nameId: pkg.name.id,
          duration: pkg.duration,
          specsEn: pkg.specs.en,
          specsId: pkg.specs.id,
          descriptionEn: pkg.description.en,
          descriptionId: pkg.description.id,
          priceIdr: pkg.priceIdr,
          priceUsd: Math.max(1, Math.round(pkg.priceIdr / 15600)),
          isActive: true,
        }),
      });
      if (!res.ok) throw new Error('Save package failed');
      await onRefreshPublicData();
      showToast(`Paket ${pkg.name.id} diperbarui`);
    } catch {
      showToast('Gagal menyimpan paket');
    } finally {
      setSavingId(null);
    }
  };

  const handleCreatePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idToken || !newPkgNameId.trim()) return;
    setSavingId('new-pkg');
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          nameEn: newPkgNameId,
          nameId: newPkgNameId,
          duration: newPkgDuration,
          specsEn: newPkgSpecsId || 'Villa + Hot Spring + Breakfast',
          specsId: newPkgSpecsId || 'Vila + Air Panas + Sarapan',
          descriptionEn: newPkgSpecsId || newPkgNameId,
          descriptionId: newPkgSpecsId || newPkgNameId,
          priceIdr: newPkgPriceIdr,
          priceUsd: Math.max(1, Math.round(newPkgPriceIdr / 15600)),
        }),
      });
      if (!res.ok) throw new Error('Create package failed');
      setNewPkgNameId('');
      setNewPkgSpecsId('');
      await fetchDashboard(idToken);
      await onRefreshPublicData();
      showToast('Paket baru ditambahkan');
    } catch {
      showToast('Gagal menambah paket');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeletePackage = async (pkgDbId?: number) => {
    if (!idToken || !pkgDbId) return;
    setSavingId(`del-pkg-${pkgDbId}`);
    try {
      await fetch(`/api/admin/packages/${pkgDbId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      setPackages((prev) => prev.filter((p) => p.dbId !== pkgDbId));
      await onRefreshPublicData();
      showToast('Paket dihapus');
    } catch {
      showToast('Gagal menghapus paket');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveCms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idToken || !cms) return;
    setSavingId('cms-save');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(cms),
      });
      if (!res.ok) throw new Error('Failed to save CMS');
      await onRefreshPublicData();
      showToast('Konten & gambar frontend berhasil diperbarui');
    } catch {
      showToast('Gagal menyimpan perubahan CMS');
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateTikTok = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idToken || !newTtTitle.trim()) return;
    setSavingId('new-tt');
    try {
      const res = await fetch('/api/admin/tiktok', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          titleEn: newTtTitle,
          titleId: newTtTitle,
          creatorHandle: newTtCreator,
          category: newTtCategory,
          captionEn: newTtQuote || newTtTitle,
          captionId: newTtQuote || newTtTitle,
          reviewQuoteEn: newTtQuote || newTtTitle,
          reviewQuoteId: newTtQuote || newTtTitle,
          tiktokUrl: newTtUrl,
          thumbnailUrl: newTtThumb,
          durationLabel: '0:45',
          viewsLabel: '25.4K',
          likesLabel: '2.1K',
        }),
      });
      if (!res.ok) throw new Error('Create TikTok review failed');
      setNewTtTitle('');
      setNewTtQuote('');
      await fetchDashboard(idToken);
      await onRefreshPublicData();
      showToast('Konten review TikTok ditambahkan');
    } catch {
      showToast('Gagal menambah konten TikTok');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteTikTok = async (id: number) => {
    if (!idToken) return;
    setSavingId(`del-tt-${id}`);
    try {
      await fetch(`/api/admin/tiktok/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      setTiktokList((prev) => prev.filter((item) => item.id !== id));
      await onRefreshPublicData();
      showToast('Item TikTok dihapus');
    } catch {
      showToast('Gagal menghapus item TikTok');
    } finally {
      setSavingId(null);
    }
  };

  // Analytics calculations
  const totalBookings = bookings.length;
  const activeRevenue = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.totalIdr, 0);
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const avgOrder = totalBookings > 0 ? Math.round(activeRevenue / totalBookings) : 0;

  // Chart Data: Group bookings by check-in / created day (7 buckets)
  const chartBuckets = (() => {
    const map = new Map<string, { label: string; revenue: number; count: number }>();
    const ordered = [...bookings].reverse();
    ordered.forEach((b) => {
      const dateStr = (b.checkInDate || '').slice(5) || 'New';
      const existing = map.get(dateStr) ?? { label: dateStr, revenue: 0, count: 0 };
      if (b.status !== 'cancelled') {
        existing.revenue += b.totalIdr;
      }
      existing.count += 1;
      map.set(dateStr, existing);
    });
    const list = Array.from(map.values()).slice(-7);
    const maxRev = Math.max(1, ...list.map((d) => d.revenue));
    return { list, maxRev };
  })();

  const categoryBreakdown = (() => {
    const counts = { villa: 0, package: 0, hotspring: 0, addon: 0 };
    bookings.forEach((b) => {
      if (b.itemType === 'villa') counts.villa += 1;
      else if (b.itemType === 'package') counts.package += 1;
      else if (b.itemType === 'hotspring') counts.hotspring += 1;
      else counts.addon += 1;
    });
    return counts;
  })();

  const filteredOrders = bookings.filter((b) => {
    const statusOk = orderFilter === 'all' || b.status === orderFilter;
    const q = orderSearch.trim().toLowerCase();
    const searchOk =
      !q ||
      b.guestName.toLowerCase().includes(q) ||
      b.bookingCode.toLowerCase().includes(q) ||
      b.itemName.toLowerCase().includes(q);
    return statusOk && searchOk;
  });

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F4F5F7] flex items-center justify-center p-6">
        <div className="text-sm text-slate-600">Memeriksa sesi admin...</div>
      </div>
    );
  }

  if (!fbUser || !idToken) {
    return (
      <div className="min-h-screen bg-[#F4F5F7] flex items-center justify-center p-6">
        <div className="w-full max-w-md glass-surface rounded-[24px] p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/lavaruna-logo-round.png"
              alt="La Varuna"
              className="h-12 w-12 rounded-full object-cover bg-white ring-1 ring-slate-200"
            />
            <div>
              <h1 className="font-display text-xl font-semibold text-slate-900">
                La Varuna Admin Portal
              </h1>
              <p className="text-xs text-slate-500">
                Kelola pesanan masuk, grafik pendapatan, tarif &amp; CMS website
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Masuk menggunakan akun Google Anda untuk mengakses dashboard manajemen reservasi dan pengaturan konten frontend.
          </p>

          {authError && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {authError}
            </p>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full h-11 px-5 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Masuk dengan Google
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              Kembali ke Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-[260px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between shrink-0">
        <div>
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/assets/lavaruna-logo-round.png"
                alt="La Varuna"
                className="h-9 w-9 rounded-full object-cover bg-white ring-1 ring-slate-200 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold text-slate-900 truncate">
                  La Varuna Admin
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {fbUser.email}
                </div>
              </div>
            </div>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {[
              { id: 'overview' as AdminTab, label: 'Ringkasan & Grafik', icon: BarChart3 },
              { id: 'orders' as AdminTab, label: `Pesanan (${bookings.length})`, icon: ClipboardList },
              { id: 'pricing' as AdminTab, label: 'Harga & Paket', icon: Tag },
              { id: 'cms' as AdminTab, label: 'CMS & Galeri TikTok', icon: Palette },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#165DFC] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-200 flex lg:flex-col gap-2">
          <button
            type="button"
            onClick={onExitAdmin}
            className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Lihat Website</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 text-xs font-medium transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-sm font-medium text-slate-500">
            Admin <span className="mx-1.5 text-slate-300">/</span>
            <span className="text-slate-900 font-semibold">
              {tab === 'overview'
                ? 'Grafik & Statistik Pesanan'
                : tab === 'orders'
                ? 'Pesanan Masuk WhatsApp'
                : tab === 'pricing'
                ? 'Manajemen Harga & Paket'
                : 'CMS Frontend & Galeri TikTok'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                <Check className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={() => idToken && fetchDashboard(idToken)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
          </div>
        </header>

        <main className="p-6 lg:p-8 space-y-6 max-w-[1280px]">
          {loadError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {loadError}
            </div>
          )}

          {/* TAB 1: OVERVIEW & CHARTS */}
          {tab === 'overview' && (
            <>
              {/* 4 KPI Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="text-xs font-medium text-slate-500">Total Pesanan Masuk</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums">
                    {totalBookings}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Dari formulir web &amp; WhatsApp
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="text-xs font-medium text-slate-500">Estimasi Omzet Aktif</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums">
                    IDR {activeRevenue.toLocaleString('id-ID')}
                  </div>
                  <div className="mt-1 text-xs text-emerald-700 font-medium">
                    Tidak termasuk pesanan batal
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="text-xs font-medium text-slate-500">Menunggu Konfirmasi</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-amber-600 tabular-nums">
                    {pendingCount}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Perlu tindak lanjut WhatsApp
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="text-xs font-medium text-slate-500">Rata-rata Nilai Booking</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums">
                    IDR {avgOrder.toLocaleString('id-ID')}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Per transaksi masuk
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Bar Chart: Revenue by Check-in Date */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="font-display text-base font-semibold text-slate-900">
                        Grafik Pendapatan &amp; Pesanan Masuk
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Berdasarkan tanggal kedatangan tamu (IDR)
                      </p>
                    </div>
                  </div>

                  {chartBuckets.list.length === 0 ? (
                    <div className="h-52 flex items-center justify-center text-sm text-slate-500">
                      Belum ada data grafik pesanan.
                    </div>
                  ) : (
                    <div className="h-56 flex items-end gap-3 sm:gap-5 pt-6 pb-2 border-b border-slate-200">
                      {chartBuckets.list.map((bucket) => {
                        const pct = Math.max(
                          8,
                          Math.round((bucket.revenue / chartBuckets.maxRev) * 100)
                        );
                        return (
                          <div
                            key={bucket.label}
                            className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
                          >
                            <div className="text-[11px] font-semibold text-slate-700 tabular-nums opacity-90">
                              {(bucket.revenue / 1000000).toFixed(1)}M
                            </div>
                            <div className="w-full max-w-[46px] flex-1 flex items-end">
                              <div
                                style={{ height: `${pct}%` }}
                                className="w-full rounded-t-lg bg-[#165DFC] group-hover:bg-[#1249D6] transition-colors relative"
                                title={`${bucket.label}: IDR ${bucket.revenue.toLocaleString('id-ID')} (${bucket.count} pesanan)`}
                              />
                            </div>
                            <div className="text-[11px] text-slate-500 tabular-nums">
                              {bucket.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Category Distribution */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-slate-900">
                      Komposisi Pesanan
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Distribusi tipe layanan dipesan
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: 'Vila Menginap', count: categoryBreakdown.villa, color: 'bg-[#165DFC]' },
                      { label: 'Paket Retreat / Jip', count: categoryBreakdown.package, color: 'bg-emerald-600' },
                      { label: 'Tiket Air Panas', count: categoryBreakdown.hotspring, color: 'bg-amber-500' },
                      { label: 'Add-ons / Lainnya', count: categoryBreakdown.addon, color: 'bg-slate-600' },
                    ].map((row) => {
                      const pct =
                        totalBookings > 0 ? Math.round((row.count / totalBookings) * 100) : 0;
                      return (
                        <div key={row.label} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-700">{row.label}</span>
                            <span className="font-semibold text-slate-900 tabular-nums">
                              {row.count} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full rounded-full ${row.color}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: INCOMING ORDERS */}
          {tab === 'orders' && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['all', 'pending', 'confirmed', 'checked_in', 'completed', 'cancelled'].map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                          orderFilter === st
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {st === 'all' ? 'Semua' : st.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>

                <input
                  type="search"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Cari nama tamu, kode, atau vila..."
                  className="h-9 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs w-full sm:w-64"
                />
              </div>

              {filteredOrders.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  Tidak ada pesanan yang cocok dengan filter saat ini.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                        <th className="py-3 px-4 font-semibold">Kode</th>
                        <th className="py-3 px-4 font-semibold">Tamu</th>
                        <th className="py-3 px-4 font-semibold">Pesanan</th>
                        <th className="py-3 px-4 font-semibold">Check-in</th>
                        <th className="py-3 px-4 font-semibold text-right">Total</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                        <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredOrders.map((bk) => {
                        const cleanPhone = bk.guestPhone.replace(/[^\d]/g, '');
                        const waReply = `https://wa.me/${
                          cleanPhone.startsWith('0')
                            ? '62' + cleanPhone.slice(1)
                            : cleanPhone || cms?.whatsappNumber || '6281239001234'
                        }?text=${encodeURIComponent(
                          `Halo Kak ${bk.guestName}, terkait reservasi ${bk.bookingCode} (${bk.itemName}) di La Varuna Kintamani...`
                        )}`;

                        return (
                          <tr key={bk.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                              {bk.bookingCode}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-900">{bk.guestName}</div>
                              <div className="text-xs text-slate-500 tabular-nums">
                                {bk.guestPhone}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-medium text-slate-900">{bk.itemName}</div>
                              <div className="text-xs text-slate-500">
                                {bk.nights} malam · {bk.guests} tamu
                                {bk.addonsSummary ? ` · ${bk.addonsSummary}` : ''}
                              </div>
                            </td>
                            <td className="py-3 px-4 tabular-nums text-xs text-slate-700 whitespace-nowrap">
                              {bk.checkInDate}
                            </td>
                            <td className="py-3 px-4 text-right font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                              IDR {bk.totalIdr.toLocaleString('id-ID')}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={bk.status}
                                disabled={savingId === `bk-${bk.id}`}
                                onChange={(e) =>
                                  handleUpdateBookingStatus(bk.id, e.target.value)
                                }
                                className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium cursor-pointer"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="checked_in">Checked In</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <a
                                  href={waReply}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#165DFC] text-white text-xs font-semibold hover:bg-[#1249D6]"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" />
                                  <span>WA</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteBooking(bk.id)}
                                  aria-label="Hapus pesanan"
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PRICING & PACKAGES CRUD */}
          {tab === 'pricing' && (
            <div className="space-y-8">
              {/* Villas Rate Editor */}
              <div className="space-y-4">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Ubah Harga, Foto &amp; Deskripsi Vila
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {villas.map((villa) => (
                    <div
                      key={villa.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4"
                    >
                      <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
                        <img
                          src={villa.image}
                          alt={villa.name.id}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Vila
                        </span>
                        <input
                          type="text"
                          value={villa.name.id}
                          onChange={(e) =>
                            setVillas((prev) =>
                              prev.map((v) =>
                                v.id === villa.id
                                  ? { ...v, name: { en: e.target.value, id: e.target.value } }
                                  : v
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm"
                        />
                      </label>

                      <div className="grid grid-cols-2 gap-3">
                        <label className="block">
                          <span className="block text-xs font-semibold text-slate-700 mb-1">
                            Harga Weekday (IDR)
                          </span>
                          <input
                            type="number"
                            value={villa.priceIdr}
                            onChange={(e) =>
                              setVillas((prev) =>
                                prev.map((v) =>
                                  v.id === villa.id
                                    ? { ...v, priceIdr: Number(e.target.value) }
                                    : v
                                )
                              )
                            }
                            className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-xs font-semibold text-slate-700 mb-1">
                            Harga Weekend (IDR)
                          </span>
                          <input
                            type="number"
                            value={villa.weekendPriceIdr}
                            onChange={(e) =>
                              setVillas((prev) =>
                                prev.map((v) =>
                                  v.id === villa.id
                                    ? { ...v, weekendPriceIdr: Number(e.target.value) }
                                    : v
                                )
                              )
                            }
                            className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
                          />
                        </label>
                      </div>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          URL Gambar Vila
                        </span>
                        <input
                          type="text"
                          value={villa.image}
                          onChange={(e) =>
                            setVillas((prev) =>
                              prev.map((v) =>
                                v.id === villa.id ? { ...v, image: e.target.value } : v
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Spesifikasi Singkat
                        </span>
                        <input
                          type="text"
                          value={villa.specs.id}
                          onChange={(e) =>
                            setVillas((prev) =>
                              prev.map((v) =>
                                v.id === villa.id
                                  ? { ...v, specs: { ...v.specs, id: e.target.value } }
                                  : v
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                        />
                      </label>

                      <button
                        type="button"
                        disabled={savingId === `villa-${villa.dbId}`}
                        onClick={() => handleSaveVilla(villa)}
                        className="w-full h-10 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {savingId === `villa-${villa.dbId}` ? 'Menyimpan...' : 'Simpan Vila'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packages Editor + Add New Package */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Kelola Paket Menginap &amp; Wisata
                </h2>

                <div className="space-y-4">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                    >
                      <label className="md:col-span-4 block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Paket
                        </span>
                        <input
                          type="text"
                          value={pkg.name.id}
                          onChange={(e) =>
                            setPackages((prev) =>
                              prev.map((p) =>
                                p.id === pkg.id
                                  ? { ...p, name: { en: e.target.value, id: e.target.value } }
                                  : p
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                      </label>

                      <label className="md:col-span-2 block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Durasi
                        </span>
                        <input
                          type="text"
                          value={pkg.duration}
                          onChange={(e) =>
                            setPackages((prev) =>
                              prev.map((p) =>
                                p.id === pkg.id ? { ...p, duration: e.target.value } : p
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                      </label>

                      <label className="md:col-span-2 block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Harga (IDR)
                        </span>
                        <input
                          type="number"
                          value={pkg.priceIdr}
                          onChange={(e) =>
                            setPackages((prev) =>
                              prev.map((p) =>
                                p.id === pkg.id
                                  ? { ...p, priceIdr: Number(e.target.value) }
                                  : p
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm tabular-nums"
                        />
                      </label>

                      <label className="md:col-span-2 block">
                        <span className="block text-xs font-semibold text-slate-700 mb-1">
                          Ringkasan
                        </span>
                        <input
                          type="text"
                          value={pkg.specs.id}
                          onChange={(e) =>
                            setPackages((prev) =>
                              prev.map((p) =>
                                p.id === pkg.id
                                  ? { ...p, specs: { ...p.specs, id: e.target.value } }
                                  : p
                              )
                            )
                          }
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                      </label>

                      <div className="md:col-span-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSavePackage(pkg)}
                          className="flex-1 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePackage(pkg.dbId)}
                          aria-label="Hapus paket"
                          className="h-9 w-9 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add New Package Form */}
                <form
                  onSubmit={handleCreatePackage}
                  className="pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <label className="md:col-span-4 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Tambah Paket Baru
                    </span>
                    <input
                      type="text"
                      value={newPkgNameId}
                      onChange={(e) => setNewPkgNameId(e.target.value)}
                      placeholder="Contoh: Paket Wellness Weekend"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
                    />
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Durasi
                    </span>
                    <input
                      type="text"
                      value={newPkgDuration}
                      onChange={(e) => setNewPkgDuration(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
                    />
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Harga (IDR)
                    </span>
                    <input
                      type="number"
                      value={newPkgPriceIdr}
                      onChange={(e) => setNewPkgPriceIdr(Number(e.target.value))}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
                    />
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Fasilitas Termasuk
                    </span>
                    <input
                      type="text"
                      value={newPkgSpecsId}
                      onChange={(e) => setNewPkgSpecsId(e.target.value)}
                      placeholder="Vila + Air Panas + Kopi"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 h-10 px-4 rounded-lg bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: FRONTEND CMS & TIKTOK GALLERY */}
          {tab === 'cms' && cms && (
            <div className="space-y-8">
              <form
                onSubmit={handleSaveCms}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-900">
                      CMS Konten &amp; Gambar Frontend
                    </h2>
                    <p className="text-xs text-slate-500">
                      Ubah foto landing page, headline, logo, nomor WhatsApp, dan harga tiket air panas kapan saja.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={savingId === 'cms-save'}
                    className="h-10 px-5 rounded-xl bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs font-semibold cursor-pointer"
                  >
                    {savingId === 'cms-save' ? 'Menyimpan...' : 'Simpan Semua CMS'}
                  </button>
                </div>

                {/* Quick Local Asset Picker for Hero */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="space-y-3">
                    <label className="block">
                      <span className="block text-xs font-semibold text-slate-700 mb-1">
                        URL Foto Landing Page Utama (Hero)
                      </span>
                      <input
                        type="text"
                        value={cms.heroImageUrl}
                        onChange={(e) =>
                          setCms({ ...cms, heroImageUrl: e.target.value })
                        }
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs"
                      />
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {LOCAL_IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => setCms({ ...cms, heroImageUrl: preset.url })}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-medium text-slate-700 cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="aspect-[16/7] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                    <img
                      src={cms.heroImageUrl}
                      alt="Hero Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      URL Logo Bulat
                    </span>
                    <input
                      type="text"
                      value={cms.logoUrl}
                      onChange={(e) => setCms({ ...cms, logoUrl: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      URL Foto Hot Spring
                    </span>
                    <input
                      type="text"
                      value={cms.hotSpringImageUrl}
                      onChange={(e) =>
                        setCms({ ...cms, hotSpringImageUrl: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      URL Foto Dining
                    </span>
                    <input
                      type="text"
                      value={cms.diningImageUrl}
                      onChange={(e) =>
                        setCms({ ...cms, diningImageUrl: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Judul Hero (Indonesia)
                    </span>
                    <input
                      type="text"
                      value={cms.heroHeadlineId}
                      onChange={(e) =>
                        setCms({ ...cms, heroHeadlineId: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Judul Hero (English)
                    </span>
                    <input
                      type="text"
                      value={cms.heroHeadlineEn}
                      onChange={(e) =>
                        setCms({ ...cms, heroHeadlineEn: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Sub-judul Hero (Indonesia)
                    </span>
                    <textarea
                      rows={2}
                      value={cms.heroSubheadlineId}
                      onChange={(e) =>
                        setCms({ ...cms, heroSubheadlineId: e.target.value })
                      }
                      className="w-full p-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Sub-judul Hero (English)
                    </span>
                    <textarea
                      rows={2}
                      value={cms.heroSubheadlineEn}
                      onChange={(e) =>
                        setCms({ ...cms, heroSubheadlineEn: e.target.value })
                      }
                      className="w-full p-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Nomor WhatsApp (628...)
                    </span>
                    <input
                      type="text"
                      value={cms.whatsappNumber}
                      onChange={(e) =>
                        setCms({ ...cms, whatsappNumber: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Tampilan Nomor WA
                    </span>
                    <input
                      type="text"
                      value={cms.whatsappDisplay}
                      onChange={(e) =>
                        setCms({ ...cms, whatsappDisplay: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Tiket Harian Hot Spring (IDR)
                    </span>
                    <input
                      type="number"
                      value={cms.dayPassIdr}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          dayPassIdr: Number(e.target.value),
                          dayPassUsd: Math.max(1, Math.round(Number(e.target.value) / 15600)),
                        })
                      }
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      URL Profil TikTok
                    </span>
                    <input
                      type="text"
                      value={cms.tiktokUrl}
                      onChange={(e) => setCms({ ...cms, tiktokUrl: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs"
                    />
                  </label>
                </div>
              </form>

              {/* TikTok Review Gallery CMS Manager */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Kelola Galeri Review TikTok ({tiktokList.length} Konten)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tambahkan tautan video spesifik dari https://www.tiktok.com/@lavaruna atau ubah kutipan review pengunjung.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {tiktokList.map((tt) => (
                    <div
                      key={tt.id}
                      className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={tt.thumbnailUrl}
                          alt={tt.titleId}
                          referrerPolicy="no-referrer"
                          className="h-14 w-11 rounded-lg object-cover shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#9A7422]">
                            {tt.category} · {tt.creatorHandle}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {tt.titleId}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {tt.tiktokUrl}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteTikTok(tt.id)}
                        aria-label="Hapus review TikTok"
                        className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleCreateTikTok}
                  className="pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <label className="md:col-span-3 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Judul Video Review
                    </span>
                    <input
                      type="text"
                      value={newTtTitle}
                      onChange={(e) => setNewTtTitle(e.target.value)}
                      placeholder="Contoh: Sunrise Lake Batur Villa"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Kategori
                    </span>
                    <select
                      value={newTtCategory}
                      onChange={(e) => setNewTtCategory(e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    >
                      <option value="Room Tour">Room Tour</option>
                      <option value="Hot Spring">Hot Spring</option>
                      <option value="Sunrise View">Sunrise View</option>
                      <option value="Honeymoon">Honeymoon</option>
                      <option value="Dining">Dining</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Kreator
                    </span>
                    <input
                      type="text"
                      value={newTtCreator}
                      onChange={(e) => setNewTtCreator(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="md:col-span-3 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Link Video TikTok
                    </span>
                    <input
                      type="text"
                      value={newTtUrl}
                      onChange={(e) => setNewTtUrl(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </label>
                  <label className="md:col-span-2 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Thumbnail Preset
                    </span>
                    <select
                      value={newTtThumb}
                      onChange={(e) => setNewTtThumb(e.target.value)}
                      className="w-full h-10 px-2 rounded-lg border border-slate-200 text-xs bg-white"
                    >
                      {LOCAL_IMAGE_PRESETS.map((p) => (
                        <option key={p.url} value={p.url}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="md:col-span-10 block">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Kutipan Review Singkat
                    </span>
                    <input
                      type="text"
                      value={newTtQuote}
                      onChange={(e) => setNewTtQuote(e.target.value)}
                      placeholder="Tulis kesan tamu atau highlight video..."
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </label>
                  <button
                    type="submit"
                    className="md:col-span-2 h-10 px-4 rounded-lg bg-[#165DFC] hover:bg-[#1249D6] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Video</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
