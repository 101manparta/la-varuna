export type Language = 'en' | 'id';
export type Currency = 'IDR' | 'USD';
export type HeroTab = 'villas' | 'hotspring' | 'packages';

export interface VillaItem {
  id: string;
  dbId?: number;
  category: 'suite' | 'cabin' | 'pavilion';
  name: Record<Language, string>;
  kicker: Record<Language, string>;
  specs: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
  priceIdr: number;
  weekendPriceIdr: number;
  priceUsd: number;
  weekendPriceUsd: number;
  maxGuests: number;
  image: string;
}

export interface PackageItem {
  id: string;
  dbId?: number;
  name: Record<Language, string>;
  duration: string;
  specs: Record<Language, string>;
  description: Record<Language, string>;
  priceIdr: number;
  priceUsd: number;
}

export interface SiteCmsConfig {
  heroImageUrl: string;
  logoUrl: string;
  hotSpringImageUrl: string;
  diningImageUrl: string;
  heroHeadlineEn: string;
  heroHeadlineId: string;
  heroSubheadlineEn: string;
  heroSubheadlineId: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  dayPassIdr: number;
  dayPassUsd: number;
}

export interface TikTokReviewItem {
  id: number;
  titleEn: string;
  titleId: string;
  creatorHandle: string;
  category: string;
  captionEn: string;
  captionId: string;
  reviewQuoteEn: string;
  reviewQuoteId: string;
  tiktokUrl: string;
  thumbnailUrl: string;
  durationLabel: string;
  viewsLabel: string;
  likesLabel: string;
  isPublished: boolean;
}

export interface BookingRecord {
  id: number;
  bookingCode: string;
  guestName: string;
  guestPhone: string;
  itemType: string;
  itemName: string;
  rateTier: string;
  checkInDate: string;
  nights: number;
  guests: number;
  addonsSummary: string;
  totalIdr: number;
  status: string;
  source: string;
  notes: string;
  createdAt: string;
}

export interface HotSpringSlot {
  id: string;
  time: string;
  label: Record<Language, string>;
  temp: string;
  availability: Record<Language, string>;
}

export interface GuestReview {
  id: string;
  guestName: string;
  origin: string;
  stayContext: Record<Language, string>;
  date: string;
  quote: Record<Language, string>;
}

export interface FolderLineItem {
  id: string;
  title: Record<Language, string>;
  detail: Record<Language, string>;
  priceIdr?: number;
  priceUsd?: number;
  unit?: Record<Language, string>;
  bookable?: boolean;
  bookingType?: 'villa' | 'package' | 'hotspring' | 'addon';
  refId?: string;
}

export interface DriveFolder {
  id: string;
  theme: 'cobalt' | 'rose' | 'violet' | 'emerald' | 'obsidian' | 'vermilion';
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  itemCountLabel: Record<Language, string>;
  miniCards: {
    code: string;
    label: Record<Language, string>;
    metric: string;
  }[];
  items: FolderLineItem[];
}

export const DEFAULT_CMS_SETTINGS: SiteCmsConfig = {
  heroImageUrl: '/assets/aistudio/IMG_4163_634cae7d.webp',
  logoUrl: '/assets/lavaruna-logo-round.png',
  hotSpringImageUrl: '/src/assets/images/hot_spring_sanctuary_1796045393500.jpg',
  diningImageUrl: '/src/assets/images/kintamani_dining_lounge_1796045394377.jpg',
  heroHeadlineEn: 'Find your serene caldera sanctuary',
  heroHeadlineId: 'Temukan ketenangan di tepi kaldera Batur',
  heroSubheadlineEn:
    'Timber-and-glass villas suspended above Lake Batur with private volcanic hot springs, transparent rates, and instant WhatsApp booking.',
  heroSubheadlineId:
    'Vila kaca dan kayu jati dengan air panas vulkanik di Songan, Kintamani. Cek daftar harga lengkap dan booking langsung lewat WhatsApp.',
  whatsappNumber: '6281239001234',
  whatsappDisplay: '+62 812-3900-1234',
  instagramHandle: '@lavarunabali',
  instagramUrl: 'https://www.instagram.com/lavarunabali/',
  tiktokHandle: '@lavaruna',
  tiktokUrl: 'https://www.tiktok.com/@lavaruna',
  dayPassIdr: 175000,
  dayPassUsd: 12,
};

export const VILLAS: VillaItem[] = [
  {
    id: 'caldera-king-suite',
    category: 'suite',
    name: {
      en: 'Superior Caldera Villa',
      id: 'Superior Caldera Villa',
    },
    kicker: {
      en: 'Mount Batur & Lake View',
      id: 'Pemandangan Gunung & Danau Batur',
    },
    specs: {
      en: '48 m² · King Bed · Private Balcony · Breakfast Incl.',
      id: '48 m² · King Bed · Balkon Pribadi · Termasuk Sarapan',
    },
    description: {
      en: 'Architectural timber-and-glass villa with AC, soundproofing, private balcony facing Mount Batur, coffee/tea maker, mini fridge, and complimentary thermal spring access.',
      id: 'Vila kaca dan kayu ber-AC dengan peredam suara, balkon pribadi menghadap Gunung Batur, pembuat kopi/teh, kulkas mini, serta akses air panas gratis.',
    },
    highlights: {
      en: [
        'Direct caldera sunrise view & seating deck',
        'Complimentary volcanic hot spring access',
        'Includes breakfast (Asian / Continental)',
      ],
      id: [
        'Dek duduk menghadap matahari terbit kaldera',
        'Gratis akses kolam pemandian air panas alami',
        'Sudah termasuk sarapan (Asia / Kontinental)',
      ],
    },
    priceIdr: 900000,
    weekendPriceIdr: 1150000,
    priceUsd: 58,
    weekendPriceUsd: 74,
    maxGuests: 2,
    image: '/src/assets/images/villa_caldera_suite_1796045392143.jpg',
  },
  {
    id: 'lakefront-plunge-cabin',
    category: 'cabin',
    name: {
      en: 'Deluxe Thermal Cottage',
      id: 'Deluxe Thermal Cottage',
    },
    kicker: {
      en: 'Private Volcanic Hot Tub',
      id: 'Kolam Rendam Air Panas Pribadi',
    },
    specs: {
      en: '54 m² · King Bed · Private Warm Plunge · 2 Guests',
      id: '54 m² · King Bed · Kolam Air Hangat Privat · 2 Tamu',
    },
    description: {
      en: 'Intimate lakeside highland cottage with a private outdoor volcanic stone warm plunge tub, lush garden terrace, rain shower, and private bathtub.',
      id: 'Pondok tepi danau yang privat dengan kolam batu air panas alami pribadi di teras taman, lengkap dengan bathtub dan kamar mandi air hangat.',
    },
    highlights: {
      en: [
        'Private outdoor warm mineral plunge tub',
        'Ideal for honeymoon & quiet couple retreats',
        'Optional floating breakfast on request',
      ],
      id: [
        'Kolam rendam air panas mineral pribadi',
        'Cocok untuk bulan madu & liburan pasangan',
        'Tersedia pilihan sarapan terapung / teras',
      ],
    },
    priceIdr: 1250000,
    weekendPriceIdr: 1450000,
    priceUsd: 80,
    weekendPriceUsd: 92,
    maxGuests: 2,
    image: '/src/assets/images/villa_lakefront_cabin_1796045393770.jpg',
  },
  {
    id: 'varuna-panoramic-pavilion',
    category: 'pavilion',
    name: {
      en: 'Varuna Infinity Pavilion',
      id: 'Varuna Infinity Pavilion',
    },
    kicker: {
      en: 'Two-Bedroom Caldera Residence',
      id: 'Vila Dua Kamar Panorama Kaldera',
    },
    specs: {
      en: '96 m² · 2 King Suites · Infinity Pool Access · 4 Guests',
      id: '96 m² · 2 Kamar King · Akses Infinity Pool · 4 Tamu',
    },
    description: {
      en: 'Cantilevered architectural glass residence designed for families or small groups, combining two king bedrooms, living & dining lounge, and panoramic caldera deck.',
      id: 'Hunian kaca utama untuk keluarga atau rombongan kecil dengan dua kamar king, ruang bersantai & makan, serta teras panorama kaldera 270 derajat.',
    },
    highlights: {
      en: [
        '270-degree Mount & Lake Batur horizon',
        'Spacious family dining & sunset terrace',
        'Priority Mount Batur 4WD jeep pickup',
      ],
      id: [
        'Panorama 270° Gunung & Danau Batur',
        'Ruang makan keluarga & teras senja luas',
        'Prioritas penjemputan jip sunrise 4WD',
      ],
    },
    priceIdr: 1850000,
    weekendPriceIdr: 2150000,
    priceUsd: 118,
    weekendPriceUsd: 138,
    maxGuests: 4,
    image: '/src/assets/images/hero_lavaruna_caldera_1796045392411.jpg',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'batur-sunrise-soak',
    name: {
      en: 'Batur Sunrise Jeep & Thermal Stay',
      id: 'Paket Jip Sunrise Batur & Menginap',
    },
    duration: '2D1N',
    specs: {
      en: 'Superior Villa · 4WD Sunrise Jeep · Hot Spring · Breakfast for 2',
      id: 'Superior Villa · Jip Sunrise 4WD · Air Panas · Sarapan 2 Orang',
    },
    description: {
      en: 'Private 4WD jeep adventure across Mount Batur black lava trails at dawn, returning to steaming natural hot springs and highland breakfast.',
      id: 'Petualangan jip 4WD pribadi ke jalur lava hitam Gunung Batur saat fajar, dilanjutkan berendam air panas alami dan sarapan hangat.',
    },
    priceIdr: 1650000,
    priceUsd: 106,
  },
  {
    id: 'honeymoon-sanctuary',
    name: {
      en: 'Honeymoon Caldera Sanctuary',
      id: 'Paket Honeymoon Kaldera',
    },
    duration: '3D2N',
    specs: {
      en: 'Deluxe Thermal Cottage · Floral Bath · Romantic Dinner · 2 Guests',
      id: 'Deluxe Thermal Cottage · Mandi Bunga · Dinner Romantis · 2 Tamu',
    },
    description: {
      en: 'Two nights in our private hot-tub cottage with fresh flower plunge setup, romantic lakeside dinner, and late check-out.',
      id: 'Dua malam di pondok kolam air panas pribadi lengkap dengan dekorasi mandi bunga segar, makan malam tepi danau, dan late check-out.',
    },
    priceIdr: 3150000,
    priceUsd: 202,
  },
  {
    id: 'day-thermal-pass',
    name: {
      en: 'Volcanic Hot Spring & Coffee Pass',
      id: 'Tiket Air Panas & Kopi Kintamani',
    },
    duration: 'Day Pass',
    specs: {
      en: 'Full Thermal Pool Access · Kintamani Pour-Over · Towel & Locker',
      id: 'Akses Penuh Kolam Panas · Kopi Kintamani · Handuk & Loker',
    },
    description: {
      en: 'Enjoy our geothermal basalt pools overlooking Lake Batur paired with single-origin Kintamani coffee on the glass terrace.',
      id: 'Nikmati berendam di kolam batu vulkanik alami berlatar Danau Batur lengkap dengan sajian kopi single-origin Kintamani.',
    },
    priceIdr: 175000,
    priceUsd: 12,
  },
];

export const HOT_SPRING_SLOTS: HotSpringSlot[] = [
  {
    id: 'sunrise',
    time: '06:00 – 09:00',
    label: { en: 'Sunrise Mist Soak', id: 'Berendam Kabut Pagi' },
    temp: '41°C',
    availability: { en: '6 spots left', id: 'Tersisa 6 slot' },
  },
  {
    id: 'midday',
    time: '09:30 – 12:30',
    label: { en: 'Highland Mineral Session', id: 'Sesi Mineral Siang' },
    temp: '39°C',
    availability: { en: 'Open', id: 'Tersedia' },
  },
  {
    id: 'sunset',
    time: '16:00 – 19:00',
    label: { en: 'Caldera Dusk Thermal', id: 'Senja Kaldera Hangat' },
    temp: '40°C',
    availability: { en: '4 spots left', id: 'Tersisa 4 slot' },
  },
  {
    id: 'night',
    time: '19:30 – 22:00',
    label: { en: 'Stargazing Quiet Bath', id: 'Berendam Bintang Malam' },
    temp: '42°C',
    availability: { en: 'Open', id: 'Tersedia' },
  },
];

export function buildDriveFolders(
  villasList: VillaItem[],
  packagesList: PackageItem[],
  cms: SiteCmsConfig
): DriveFolder[] {
  const formatK = (val: number) =>
    val >= 1000000
      ? `${(val / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`
      : `${Math.round(val / 1000)}k`;

  const v0 = villasList[0] ?? VILLAS[0];
  const v1 = villasList[1] ?? VILLAS[1];
  const v2 = villasList[2] ?? VILLAS[2];
  const p0 = packagesList[0] ?? PACKAGES[0];
  const p1 = packagesList[1] ?? PACKAGES[1];

  return [
    {
      id: 'villa-rates',
      theme: 'cobalt',
      title: { en: 'Villa Price List', id: 'Daftar Harga Vila' },
      subtitle: {
        en: 'Weekday & Weekend Published Rates',
        id: 'Tarif Resmi Weekday & Weekend',
      },
      itemCountLabel: {
        en: `${villasList.length} villa types`,
        id: `${villasList.length} tipe vila`,
      },
      miniCards: [
        { code: 'RM-01', label: { en: 'Superior', id: 'Superior' }, metric: formatK(v0.priceIdr) },
        { code: 'RM-02', label: { en: 'Deluxe Tub', id: 'Deluxe Tub' }, metric: formatK(v1.priceIdr) },
        { code: 'RM-03', label: { en: 'Pavilion', id: 'Paviliun' }, metric: formatK(v2.priceIdr) },
      ],
      items: villasList.flatMap((v) => [
        {
          id: `rate-${v.id}-wkd`,
          title: {
            en: `${v.name.en} (Weekday / Weekend)`,
            id: `${v.name.id} (Weekday / Weekend)`,
          },
          detail: {
            en: `${v.specs.en} · Weekend ${formatMoney(v.weekendPriceIdr, v.weekendPriceUsd, 'IDR')}`,
            id: `${v.specs.id} · Weekend ${formatMoney(v.weekendPriceIdr, v.weekendPriceUsd, 'IDR')}`,
          },
          priceIdr: v.priceIdr,
          priceUsd: v.priceUsd,
          unit: { en: '/ night (wkd)', id: '/ malam (wkd)' },
          bookable: true,
          bookingType: 'villa' as const,
          refId: v.id,
        },
      ]),
    },
    {
      id: 'hot-spring',
      theme: 'rose',
      title: { en: 'Hot Spring Tickets', id: 'Tiket Air Panas' },
      subtitle: {
        en: 'Geothermal Pools & Private Soak',
        id: 'Kolam Geotermal & Sesi Privat',
      },
      itemCountLabel: { en: '3 access options', id: '3 pilihan akses' },
      miniCards: [
        { code: 'HS-01', label: { en: 'In-House', id: 'Tamu Vila' }, metric: 'Free' },
        { code: 'HS-02', label: { en: 'Day Pass', id: 'Harian' }, metric: formatK(cms.dayPassIdr) },
        { code: 'HS-03', label: { en: 'Sunset VIP', id: 'VIP Senja' }, metric: '350k' },
      ],
      items: [
        {
          id: 'hs-inhouse',
          title: { en: 'Villa Guest Unlimited Thermal Access', id: 'Akses Tak Terbatas Tamu Vila' },
          detail: {
            en: 'Open 06:00 – 22:00 daily for all staying guests · Towels provided',
            id: 'Buka 06:00 – 22:00 setiap hari untuk tamu menginap · Handuk disediakan',
          },
          priceIdr: 0,
          priceUsd: 0,
          unit: { en: 'Included', id: 'Gratis' },
        },
        {
          id: 'hs-daypass',
          title: { en: 'Day Visitor Thermal & Coffee Pass', id: 'Tiket Pengunjung Harian + Kopi' },
          detail: {
            en: '3-hour thermal pool session + 1 Kintamani Arabica pour-over + locker',
            id: 'Sesi berendam 3 jam + 1 kopi Kintamani + handuk & loker pribadi',
          },
          priceIdr: cms.dayPassIdr,
          priceUsd: cms.dayPassUsd,
          unit: { en: '/ person', id: '/ orang' },
          bookable: true,
          bookingType: 'hotspring',
          refId: 'sunrise',
        },
        {
          id: 'hs-private-couple',
          title: { en: 'Private Sunset Soak & Tea Tray (2 Pax)', id: 'Sesi Privat Senja & Teh Hangat (2 Orang)' },
          detail: {
            en: 'Reserved lakeside warm stone tub 16:30 – 18:30 with ginger tea & snacks',
            id: 'Kolam batu hangat privat 16:30 – 18:30 lengkap dengan teh jahe & camilan',
          },
          priceIdr: 350000,
          priceUsd: 23,
          unit: { en: '/ couple', id: '/ pasangan' },
          bookable: true,
          bookingType: 'hotspring',
          refId: 'sunset',
        },
      ],
    },
    {
      id: 'honeymoon-decor',
      theme: 'violet',
      title: { en: 'Honeymoon & Decor', id: 'Honeymoon & Dekorasi' },
      subtitle: {
        en: 'Romantic Add-ons & Celebration',
        id: 'Paket Romantis & Perayaan',
      },
      itemCountLabel: { en: '3 romantic extras', id: '3 paket dekorasi' },
      miniCards: [
        { code: 'HM-01', label: { en: 'Flower Bath', id: 'Mandi Bunga' }, metric: '450k' },
        { code: 'HM-02', label: { en: 'Floating', id: 'Floating' }, metric: '280k' },
        { code: 'HM-03', label: { en: 'Full 3D2N', id: 'Paket 3H2M' }, metric: formatK(p1.priceIdr) },
      ],
      items: [
        {
          id: 'hm-flower-bath',
          title: { en: 'Balinese Marigold & Rose Thermal Bath', id: 'Dekorasi Mandi Bunga Hangat & Lilin' },
          detail: {
            en: 'Fresh petal arrangement in your private warm tub + bed swan towel & welcome note',
            id: 'Taburan bunga segar di kolam air hangat pribadi + dekorasi handuk & kartu ucapan',
          },
          priceIdr: 450000,
          priceUsd: 29,
          unit: { en: '/ setup', id: '/ set' },
          bookable: true,
          bookingType: 'addon',
        },
        {
          id: 'hm-floating',
          title: { en: 'Floating Caldera Breakfast Tray', id: 'Sarapan Terapung Panorama Kaldera' },
          detail: {
            en: 'Two mains, fresh highland fruits, pastries, juice & Kintamani coffee for 2',
            id: '2 menu utama, buah segar, pastry, jus & kopi Kintamani untuk 2 orang',
          },
          priceIdr: 280000,
          priceUsd: 18,
          unit: { en: '/ couple', id: '/ pasangan' },
          bookable: true,
          bookingType: 'addon',
        },
        {
          id: 'hm-full-pkg',
          title: p1.name,
          detail: p1.specs,
          priceIdr: p1.priceIdr,
          priceUsd: p1.priceUsd,
          unit: { en: '/ package', id: '/ paket' },
          bookable: true,
          bookingType: 'package',
          refId: p1.id,
        },
      ],
    },
    {
      id: 'jeep-tours',
      theme: 'emerald',
      title: { en: 'Batur Jeep & Tours', id: 'Jip Batur & Tur' },
      subtitle: {
        en: 'Sunrise 4WD & Black Lava Routes',
        id: 'Rute Sunrise 4WD & Lava Hitam',
      },
      itemCountLabel: { en: '3 tour options', id: '3 pilihan tur' },
      miniCards: [
        { code: 'JP-01', label: { en: 'Sunrise 4WD', id: 'Jip Sunrise' }, metric: '650k' },
        { code: 'JP-02', label: { en: 'Lava + Pine', id: 'Lava + Pinus' }, metric: '800k' },
        { code: 'JP-03', label: { en: '2D1N Bundle', id: 'Paket 2H1M' }, metric: formatK(p0.priceIdr) },
      ],
      items: [
        {
          id: 'jp-sunrise',
          title: { en: 'Private Mount Batur Sunrise 4WD Jeep', id: 'Jip 4WD Privat Sunrise Gunung Batur' },
          detail: {
            en: 'Pickup 04:30 from villa · Sunrise viewpoint + Black Lava field (max 3 pax/jeep)',
            id: 'Jemput pukul 04:30 di vila · Spot sunrise + padang Lava Hitam (maks 3 org/jip)',
          },
          priceIdr: 650000,
          priceUsd: 42,
          unit: { en: '/ jeep', id: '/ jip' },
          bookable: true,
          bookingType: 'addon',
        },
        {
          id: 'jp-extended',
          title: { en: 'Extended Lava & Kintamani Pine Forest Tour', id: 'Tur Jip Lava Hitam & Hutan Pinus' },
          detail: {
            en: '4.5-hour guided route + hot cocoa/coffee stop overlooking caldera',
            id: 'Rute 4.5 jam bersama pemandu lokal + singgah kopi hangat pemandangan kaldera',
          },
          priceIdr: 800000,
          priceUsd: 52,
          unit: { en: '/ jeep', id: '/ jip' },
          bookable: true,
          bookingType: 'addon',
        },
        {
          id: 'jp-stay-bundle',
          title: p0.name,
          detail: p0.specs,
          priceIdr: p0.priceIdr,
          priceUsd: p0.priceUsd,
          unit: { en: '/ package', id: '/ paket' },
          bookable: true,
          bookingType: 'package',
          refId: p0.id,
        },
      ],
    },
    {
      id: 'dining-menu',
      theme: 'obsidian',
      title: { en: 'Dining & Coffee Menu', id: 'Menu Makan & Kopi' },
      subtitle: {
        en: 'Breakfast, Arabica & Dinner',
        id: 'Sarapan, Kopi & Makan Malam',
      },
      itemCountLabel: { en: '4 signature items', id: '4 menu unggulan' },
      miniCards: [
        { code: 'MN-01', label: { en: 'Breakfast', id: 'Sarapan' }, metric: 'Incl.' },
        { code: 'MN-02', label: { en: 'V60 Coffee', id: 'Kopi V60' }, metric: '45k' },
        { code: 'MN-03', label: { en: 'Mujair Grill', id: 'Mujair Bakar' }, metric: '95k' },
      ],
      items: [
        {
          id: 'mn-breakfast',
          title: { en: 'Complimentary Guest Breakfast (07:00 – 10:30)', id: 'Sarapan Tamu Menginap (07:00 – 10:30)' },
          detail: {
            en: 'Choice of Asian Nasi Goreng, American Egg & Toast, or Continental Fruit Bowl',
            id: 'Pilihan Menu Asia (Nasi Goreng), Amerika (Telur & Roti), atau Kontinental',
          },
          priceIdr: 0,
          priceUsd: 0,
          unit: { en: 'In-house', id: 'Termasuk' },
        },
        {
          id: 'mn-coffee',
          title: { en: 'Songan Single-Origin Kintamani Pour-Over', id: 'Seduh Manual Kopi Arabika Songan' },
          detail: {
            en: 'Freshly roasted Kintamani Arabica beans · Served hot or iced on terrace',
            id: 'Biji Arabika Kintamani panggang segar · Disajikan panas atau dingin',
          },
          priceIdr: 45000,
          priceUsd: 3,
          unit: { en: '/ cup', id: '/ cangkir' },
        },
        {
          id: 'mn-mujair',
          title: { en: 'Lake Batur Mujair Nyat-Nyat & Red Rice', id: 'Mujair Nyat-Nyat Khas Danau Batur' },
          detail: {
            en: 'Fresh catch braised in traditional Balinese spices, sambal matah & vegetables',
            id: 'Ikan segar bumbu base genep Bali, sambal matah, plecing kangkung & nasi merah',
          },
          priceIdr: 95000,
          priceUsd: 6,
          unit: { en: '/ portion', id: '/ porsi' },
        },
        {
          id: 'mn-dinner-set',
          title: { en: 'Highland Candlelight Dinner for Two', id: 'Set Makan Malam Romantis (2 Orang)' },
          detail: {
            en: '3-course Balinese & grill platter with warm ginger infusion on private deck',
            id: '3 hidangan pembuka, panggangan utama & pencuci mulut di dek privat',
          },
          priceIdr: 420000,
          priceUsd: 27,
          unit: { en: '/ couple', id: '/ pasangan' },
          bookable: true,
          bookingType: 'addon',
        },
      ],
    },
    {
      id: 'house-guide',
      theme: 'vermilion',
      title: { en: 'Facilities & Rules', id: 'Fasilitas & Panduan' },
      subtitle: {
        en: 'Check-in, Parking & House Policies',
        id: 'Info Check-in, Parkir & Aturan Vila',
      },
      itemCountLabel: { en: '4 essential notes', id: '4 info penting' },
      miniCards: [
        { code: 'GD-01', label: { en: 'Check-In', id: 'Check-In' }, metric: '14:00' },
        { code: 'GD-02', label: { en: 'Check-Out', id: 'Check-Out' }, metric: '12:00' },
        { code: 'GD-03', label: { en: 'Climate', id: 'Suhu' }, metric: '19°C' },
      ],
      items: [
        {
          id: 'gd-times',
          title: { en: 'Check-In 14:00 WITA · Check-Out 12:00 WITA', id: 'Check-In 14:00 WITA · Check-Out 12:00 WITA' },
          detail: {
            en: 'Early baggage drop & hot spring waiting access available from 11:00 upon notice',
            id: 'Titip barang & akses area tunggu air panas tersedia sejak pukul 11:00 dengan konfirmasi',
          },
        },
        {
          id: 'gd-amenities',
          title: { en: 'Included Villa Amenities', id: 'Fasilitas Lengkap di Dalam Vila' },
          detail: {
            en: 'High-speed Wi-Fi, AC, flat-screen TV, mini fridge, hairdryer, bidet & free on-site parking',
            id: 'Wi-Fi gratis, AC, TV, kulkas mini, pengering rambut, bidet & parkir pribadi gratis',
          },
        },
        {
          id: 'gd-weather',
          title: { en: 'Kintamani Highland Packing Tip', id: 'Tips Suhu Sejuk Kintamani' },
          detail: {
            en: 'Evening temperatures range 17°C–20°C; bring a light sweater & swimwear for thermal pools',
            id: 'Suhu malam berkisar 17°C–20°C; disarankan membawa jaket tipis & baju renang',
          },
        },
        {
          id: 'gd-payment',
          title: { en: 'Direct WhatsApp Booking & Reschedule Policy', id: 'Kebijakan Booking WhatsApp & Reschedule' },
          detail: {
            en: 'Lock direct rates with 30% deposit via bank transfer/QRIS · Free reschedule up to H-3',
            id: 'Amankan tarif langsung dengan DP 30% via transfer/QRIS · Gratis ubah jadwal maksimal H-3',
          },
        },
      ],
    },
  ];
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Nadia Kusumawardhani',
    origin: 'Jakarta',
    stayContext: {
      en: 'Stayed in Deluxe Thermal Cottage',
      id: 'Menginap di Deluxe Thermal Cottage',
    },
    date: 'October 2026',
    quote: {
      en: 'Waking up at 19°C with mist rolling right past the glass balcony over Lake Batur felt effortless. Having the private warm volcanic plunge on our terrace after the sunrise jeep tour made the stay unforgettable.',
      id: 'Bangun di suhu 19°C dengan kabut melintas tepat di depan balkon kaca Danau Batur terasa sangat menenangkan. Kolam air hangat pribadi di teras setelah tur jip sunrise membuat liburan kami berkesan.',
    },
  },
  {
    id: 'rev-2',
    guestName: 'Henrik & Maya Lindqvist',
    origin: 'Stockholm · Ubud',
    stayContext: {
      en: 'Stayed in Superior Caldera Villa',
      id: 'Menginap di Superior Caldera Villa',
    },
    date: 'September 2026',
    quote: {
      en: 'Quiet, thoughtfully proportioned timber rooms and zero resort crowds. The Songan hot spring pools are genuinely natural mineral water and the Kintamani pour-over at breakfast was standout.',
      id: 'Kamar kayu yang tenang dengan tata ruang cermat dan jauh dari keramaian. Kolam air panas Songan benar-benar alami dan kopi seduh Kintamani saat sarapan sangat istimewa.',
    },
  },
  {
    id: 'rev-3',
    guestName: 'Made Aditya Pratama',
    origin: 'Denpasar',
    stayContext: {
      en: 'Stayed in Varuna Infinity Pavilion',
      id: 'Menginap di Varuna Infinity Pavilion',
    },
    date: 'November 2026',
    quote: {
      en: 'Booked directly via WhatsApp for a family weekend retreat. Clean architecture, clear upfront prices on the site, and peaceful parking right on the Songan ridge.',
      id: 'Pesan langsung lewat WhatsApp untuk akhir pekan keluarga. Arsitekturnya bersih, daftar harga jelas langsung di website, dan area parkir di Songan sangat nyaman.',
    },
  },
];

export const RESORT_CONTACT = {
  brand: 'La Varuna',
  fullTitle: 'La Varuna Kintamani',
  whatsappNumber: '6281239001234',
  whatsappDisplay: '+62 812-3900-1234',
  instagramHandle: '@lavarunabali',
  instagramUrl: 'https://www.instagram.com/lavarunabali/',
  tiktokHandle: '@lavaruna',
  tiktokUrl: 'https://www.tiktok.com/@lavaruna',
  email: 'reservations@lavarunabali.com',
  address: 'Jl. Songan / Jl. Jempana No. 2, Songan A, Kec. Kintamani, Kab. Bangli, Bali 80652',
  coordinates: '-8.2345, 115.4052',
  mapsUrl: 'https://maps.google.com/?q=-8.2345,115.4052',
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      villas: string;
      folders: string;
      tiktok: string;
      booking: string;
      location: string;
      reserve: string;
    };
    hero: {
      headline: string;
      subheadline: string;
      tabs: { villas: string; hotspring: string; packages: string };
      villaFields: {
        label1: string;
        label2: string;
        label3: string;
        cta: string;
      };
      hotspringFields: {
        label1: string;
        label2: string;
        label3: string;
        cta: string;
      };
      packageFields: {
        label1: string;
        label2: string;
        label3: string;
        cta: string;
      };
    };
    sections: {
      villasEyebrow: string;
      villasTitle: string;
      villasSub: string;
      filterAll: string;
      filterSuite: string;
      filterCabin: string;
      filterPavilion: string;
      perNight: string;
      reserveVilla: string;
      foldersEyebrow: string;
      foldersTitle: string;
      foldersSub: string;
      tiktokEyebrow: string;
      tiktokTitle: string;
      tiktokSub: string;
      hotspringEyebrow: string;
      hotspringTitle: string;
      hotspringDesc: string;
      bookSlot: string;
      diningEyebrow: string;
      diningTitle: string;
      diningDesc: string;
      bookingEyebrow: string;
      bookingTitle: string;
      bookingSub: string;
      locationEyebrow: string;
      locationTitle: string;
    };
  }
> = {
  en: {
    nav: {
      villas: 'Villas',
      folders: 'Price Guide',
      tiktok: 'TikTok Reviews',
      booking: 'WhatsApp Book',
      location: 'Location',
      reserve: 'Book WhatsApp',
    },
    hero: {
      headline: 'Find your serene caldera sanctuary',
      subheadline:
        'Timber-and-glass villas suspended above Lake Batur with private volcanic hot springs, transparent rates, and instant WhatsApp booking.',
      tabs: {
        villas: 'Villas',
        hotspring: 'Hot Spring',
        packages: 'Packages',
      },
      villaFields: {
        label1: 'Accommodation',
        label2: 'Duration & Guests',
        label3: 'Nightly Budget',
        cta: 'Search Villas',
      },
      hotspringFields: {
        label1: 'Thermal Session',
        label2: 'Visitors',
        label3: 'Access Option',
        cta: 'Book via WA',
      },
      packageFields: {
        label1: 'Curated Retreat',
        label2: 'Length of Stay',
        label3: 'Published Rate',
        cta: 'Book via WA',
      },
    },
    sections: {
      villasEyebrow: 'Architectural Highland Stays',
      villasTitle: 'Private villas framed by Mount Batur',
      villasSub:
        'View real published rates upfront and book directly with our Songan front desk via WhatsApp—no external redirects required.',
      filterAll: 'All Sanctuaries',
      filterSuite: 'Superior',
      filterCabin: 'Deluxe Tub',
      filterPavilion: 'Pavilion',
      perNight: '/ night',
      reserveVilla: 'Book via WhatsApp',
      foldersEyebrow: 'Complete Resort Information & Price Folders',
      foldersTitle: 'Everything you need, organized in glass folders',
      foldersSub:
        'Open any folder below to inspect complete room rates, hot spring tickets, dining menus, 4WD jeep tours, and house guidelines right here.',
      tiktokEyebrow: 'TikTok Review Gallery · @lavaruna',
      tiktokTitle: '10 Guest & Creator Stories from Kintamani',
      tiktokSub:
        'Explore room tours, natural volcanic hot spring mornings, 4WD sunrise jeeps, and verified stay reviews from @lavaruna on TikTok.',
      hotspringEyebrow: 'Natural Volcanic Geothermal',
      hotspringTitle: 'Songan Mineral Hot Spring',
      hotspringDesc:
        'Fed naturally by Mount Batur geothermal springs, our basalt stone pools maintain 39°C–42°C mineral-rich water amid crisp 19°C highland air.',
      bookSlot: 'Book Thermal Session',
      diningEyebrow: 'Caldera Glass Terrace',
      diningTitle: 'Kintamani Arabica & Highland Dining',
      diningDesc:
        'Savor single-origin Kintamani pour-over coffee, warm Balinese broth bowls, and sunrise breakfast platters overlooking the volcanic ridge.',
      bookingEyebrow: 'Instant Direct Reservation',
      bookingTitle: 'Build & Send Your WhatsApp Booking',
      bookingSub:
        'Customize your villa, weekday/weekend dates, nights, and optional jeep or honeymoon extras to send a verified booking summary straight to our WhatsApp desk.',
      locationEyebrow: 'Songan A · Kintamani, Bali',
      locationTitle: 'Above the Lake Batur Ridge',
    },
  },
  id: {
    nav: {
      villas: 'Vila',
      folders: 'Daftar Harga',
      tiktok: 'Galeri TikTok',
      booking: 'Booking WA',
      location: 'Lokasi',
      reserve: 'Pesan WhatsApp',
    },
    hero: {
      headline: 'Temukan ketenangan di tepi kaldera Batur',
      subheadline:
        'Vila kaca dan kayu jati dengan air panas vulkanik di Songan, Kintamani. Cek daftar harga lengkap dan booking langsung lewat WhatsApp.',
      tabs: {
        villas: 'Vila',
        hotspring: 'Air Panas',
        packages: 'Paket',
      },
      villaFields: {
        label1: 'Tipe Akomodasi',
        label2: 'Durasi & Tamu',
        label3: 'Kisaran Tarif',
        cta: 'Cari Vila',
      },
      hotspringFields: {
        label1: 'Sesi Berendam',
        label2: 'Jumlah Tamu',
        label3: 'Jenis Akses',
        cta: 'Pesan via WA',
      },
      packageFields: {
        label1: 'Pilihan Paket',
        label2: 'Durasi Menginap',
        label3: 'Harga Paket',
        cta: 'Pesan via WA',
      },
    },
    sections: {
      villasEyebrow: 'Akomodasi Arsitektural Kintamani',
      villasTitle: 'Vila privat berlatar Gunung Batur',
      villasSub:
        'Lihat tarif resmi secara transparan dan pesan langsung ke admin Songan melalui WhatsApp tanpa perlu berpindah ke tautan luar.',
      filterAll: 'Semua Vila',
      filterSuite: 'Superior',
      filterCabin: 'Deluxe Tub',
      filterPavilion: 'Paviliun',
      perNight: '/ malam',
      reserveVilla: 'Pesan via WhatsApp',
      foldersEyebrow: 'Arsip Informasi & Daftar Harga Resmi',
      foldersTitle: 'Semua harga & panduan lengkap di dalam folder',
      foldersSub:
        'Klik salah satu folder di bawah untuk melihat rincian tarif kamar, tiket air panas, menu makanan, sewa jip sunrise, hingga aturan menginap secara langsung.',
      tiktokEyebrow: 'Galeri Review TikTok · @lavaruna',
      tiktokTitle: '10 Konten Review & Suasana Menginap di La Varuna',
      tiktokSub:
        'Tonton rangkuman room tour vila kaca, berendam air panas pagi, tur jip sunrise, dan ulasan jujur pengunjung dari TikTok @lavaruna.',
      hotspringEyebrow: 'Sumber Geotermal Alami',
      hotspringTitle: 'Pemandian Air Panas Songan',
      hotspringDesc:
        'Bersumber langsung dari mata air panas vulkanik Gunung Batur bersuhu 39°C–42°C di tengah sejuknya udara pegunungan 19°C.',
      bookSlot: 'Pesan Sesi Air Panas',
      diningEyebrow: 'Teras Kaca Kaldera',
      diningTitle: 'Kopi Arabika Kintamani & Sajian Hangat',
      diningDesc:
        'Nikmati kopi seduh manual single-origin Kintamani dan sarapan hangat dengan panorama kaldera yang diselimuti kabut pagi.',
      bookingEyebrow: 'Sistem Reservasi Langsung',
      bookingTitle: 'Atur & Kirim Booking Langsung ke WhatsApp',
      bookingSub:
        'Pilih tipe vila, tanggal menginap, jumlah malam, dan tambahan tur jip atau dekorasi untuk langsung mengirim format reservasi otomatis ke WhatsApp kami.',
      locationEyebrow: 'Songan A · Kintamani, Bali',
      locationTitle: 'Di Atas Punggung Kaldera Batur',
    },
  },
};

export function formatMoney(idr: number, usd: number, currency: Currency): string {
  if (idr === 0 && usd === 0) {
    return currency === 'USD' ? 'Included' : 'Gratis';
  }
  if (currency === 'USD') {
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `IDR ${idr.toLocaleString('id-ID')}`;
}
