import { count } from 'drizzle-orm';
import { db } from './index.ts';
import {
  bookings,
  packages,
  siteSettings,
  tiktokReviews,
  villas,
} from './schema.ts';

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;
  seedPromise = runSeed().catch((err) => {
    seedPromise = null;
    throw err;
  });
  return seedPromise;
}

async function runSeed(): Promise<void> {
  // 1. Seed site_settings
  const existingSettings = await db.select({ value: count() }).from(siteSettings);
  if (Number(existingSettings[0]?.value ?? 0) === 0) {
    await db
      .insert(siteSettings)
      .values({
        key: 'frontend_cms',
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
      })
      .onConflictDoNothing();
  }

  // 2. Seed villas
  const existingVillas = await db.select({ value: count() }).from(villas);
  if (Number(existingVillas[0]?.value ?? 0) === 0) {
    await db
      .insert(villas)
      .values([
        {
          slug: 'caldera-king-suite',
          category: 'suite',
          nameEn: 'Superior Caldera Villa',
          nameId: 'Superior Caldera Villa',
          kickerEn: 'Mount Batur & Lake View',
          kickerId: 'Pemandangan Gunung & Danau Batur',
          specsEn: '48 m² · King Bed · Private Balcony · Breakfast Incl.',
          specsId: '48 m² · King Bed · Balkon Pribadi · Termasuk Sarapan',
          descriptionEn:
            'Architectural timber-and-glass villa with AC, soundproofing, private balcony facing Mount Batur, coffee/tea maker, mini fridge, and complimentary thermal spring access.',
          descriptionId:
            'Vila kaca dan kayu ber-AC dengan peredam suara, balkon pribadi menghadap Gunung Batur, pembuat kopi/teh, kulkas mini, serta akses air panas gratis.',
          highlightsEn: [
            'Direct caldera sunrise view & seating deck',
            'Complimentary volcanic hot spring access',
            'Includes breakfast (Asian / Continental)',
          ],
          highlightsId: [
            'Dek duduk menghadap matahari terbit kaldera',
            'Gratis akses kolam pemandian air panas alami',
            'Sudah termasuk sarapan (Asia / Kontinental)',
          ],
          priceIdr: 900000,
          weekendPriceIdr: 1150000,
          priceUsd: 58,
          weekendPriceUsd: 74,
          maxGuests: 2,
          imageUrl: '/src/assets/images/villa_caldera_suite_1796045392143.jpg',
          isActive: true,
          sortOrder: 1,
        },
        {
          slug: 'lakefront-plunge-cabin',
          category: 'cabin',
          nameEn: 'Deluxe Thermal Cottage',
          nameId: 'Deluxe Thermal Cottage',
          kickerEn: 'Private Volcanic Hot Tub',
          kickerId: 'Kolam Rendam Air Panas Pribadi',
          specsEn: '54 m² · King Bed · Private Warm Plunge · 2 Guests',
          specsId: '54 m² · King Bed · Kolam Air Hangat Privat · 2 Tamu',
          descriptionEn:
            'Intimate lakeside highland cottage with a private outdoor volcanic stone warm plunge tub, lush garden terrace, rain shower, and private bathtub.',
          descriptionId:
            'Pondok tepi danau yang privat dengan kolam batu air panas alami pribadi di teras taman, lengkap dengan bathtub dan kamar mandi air hangat.',
          highlightsEn: [
            'Private outdoor warm mineral plunge tub',
            'Ideal for honeymoon & quiet couple retreats',
            'Optional floating breakfast on request',
          ],
          highlightsId: [
            'Kolam rendam air panas mineral pribadi',
            'Cocok untuk bulan madu & liburan pasangan',
            'Tersedia pilihan sarapan terapung / teras',
          ],
          priceIdr: 1250000,
          weekendPriceIdr: 1450000,
          priceUsd: 80,
          weekendPriceUsd: 92,
          maxGuests: 2,
          imageUrl: '/src/assets/images/villa_lakefront_cabin_1796045393770.jpg',
          isActive: true,
          sortOrder: 2,
        },
        {
          slug: 'varuna-panoramic-pavilion',
          category: 'pavilion',
          nameEn: 'Varuna Infinity Pavilion',
          nameId: 'Varuna Infinity Pavilion',
          kickerEn: 'Two-Bedroom Caldera Residence',
          kickerId: 'Vila Dua Kamar Panorama Kaldera',
          specsEn: '96 m² · 2 King Suites · Infinity Pool Access · 4 Guests',
          specsId: '96 m² · 2 Kamar King · Akses Infinity Pool · 4 Tamu',
          descriptionEn:
            'Cantilevered architectural glass residence designed for families or small groups, combining two king bedrooms, living & dining lounge, and panoramic caldera deck.',
          descriptionId:
            'Hunian kaca utama untuk keluarga atau rombongan kecil dengan dua kamar king, ruang bersantai & makan, serta teras panorama kaldera 270 derajat.',
          highlightsEn: [
            '270-degree Mount & Lake Batur horizon',
            'Spacious family dining & sunset terrace',
            'Priority Mount Batur 4WD jeep pickup',
          ],
          highlightsId: [
            'Panorama 270° Gunung & Danau Batur',
            'Ruang makan keluarga & teras senja luas',
            'Prioritas penjemputan jip sunrise 4WD',
          ],
          priceIdr: 1850000,
          weekendPriceIdr: 2150000,
          priceUsd: 118,
          weekendPriceUsd: 138,
          maxGuests: 4,
          imageUrl: '/src/assets/images/hero_lavaruna_caldera_1796045392411.jpg',
          isActive: true,
          sortOrder: 3,
        },
      ])
      .onConflictDoNothing();
  }

  // 3. Seed packages
  const existingPkgs = await db.select({ value: count() }).from(packages);
  if (Number(existingPkgs[0]?.value ?? 0) === 0) {
    await db
      .insert(packages)
      .values([
        {
          slug: 'batur-sunrise-soak',
          nameEn: 'Batur Sunrise Jeep & Thermal Stay',
          nameId: 'Paket Jip Sunrise Batur & Menginap',
          duration: '2D1N',
          specsEn: 'Superior Villa · 4WD Sunrise Jeep · Hot Spring · Breakfast for 2',
          specsId: 'Superior Villa · Jip Sunrise 4WD · Air Panas · Sarapan 2 Orang',
          descriptionEn:
            'Private 4WD jeep adventure across Mount Batur black lava trails at dawn, returning to steaming natural hot springs and highland breakfast.',
          descriptionId:
            'Petualangan jip 4WD pribadi ke jalur lava hitam Gunung Batur saat fajar, dilanjutkan berendam air panas alami dan sarapan hangat.',
          priceIdr: 1650000,
          priceUsd: 106,
          isActive: true,
          sortOrder: 1,
        },
        {
          slug: 'honeymoon-sanctuary',
          nameEn: 'Honeymoon Caldera Sanctuary',
          nameId: 'Paket Honeymoon Kaldera',
          duration: '3D2N',
          specsEn: 'Deluxe Thermal Cottage · Floral Bath · Romantic Dinner · 2 Guests',
          specsId: 'Deluxe Thermal Cottage · Mandi Bunga · Dinner Romantis · 2 Tamu',
          descriptionEn:
            'Two nights in our private hot-tub cottage with fresh flower plunge setup, romantic lakeside dinner, and late check-out.',
          descriptionId:
            'Dua malam di pondok kolam air panas pribadi lengkap dengan dekorasi mandi bunga segar, makan malam tepi danau, dan late check-out.',
          priceIdr: 3150000,
          priceUsd: 202,
          isActive: true,
          sortOrder: 2,
        },
        {
          slug: 'day-thermal-pass',
          nameEn: 'Volcanic Hot Spring & Coffee Pass',
          nameId: 'Tiket Air Panas & Kopi Kintamani',
          duration: 'Day Pass',
          specsEn: 'Full Thermal Pool Access · Kintamani Pour-Over · Towel & Locker',
          specsId: 'Akses Penuh Kolam Panas · Kopi Kintamani · Handuk & Loker',
          descriptionEn:
            'Enjoy our geothermal basalt pools overlooking Lake Batur paired with single-origin Kintamani coffee on the glass terrace.',
          descriptionId:
            'Nikmati berendam di kolam batu vulkanik alami berlatar Danau Batur lengkap dengan sajian kopi single-origin Kintamani.',
          priceIdr: 175000,
          priceUsd: 12,
          isActive: true,
          sortOrder: 3,
        },
      ])
      .onConflictDoNothing();
  }

  // 4. Seed 10 TikTok Review Gallery Items from @lavaruna
  const existingTikTok = await db.select({ value: count() }).from(tiktokReviews);
  if (Number(existingTikTok[0]?.value ?? 0) === 0) {
    await db.insert(tiktokReviews).values([
      {
        titleEn: 'Glass Villa Dusk & Sunken Hot Tub Tour',
        titleId: 'Room Tour Vila Kaca & Kolam Air Panas Senja',
        creatorHandle: '@lavaruna',
        category: 'Room Tour',
        captionEn: 'Full glass facade with freestanding soaking tub & outdoor thermal plunge.',
        captionId: 'Fasad kaca penuh dengan bathtub estetik & kolam air panas di teras depan.',
        reviewQuoteEn:
          'Checked in right at twilight—seeing the warm interior glow alongside the steaming sunken thermal tub at 19°C felt unreal.',
        reviewQuoteId:
          'Check-in pas senja—melihat lampu vila menyala hangat bersebelahan dengan kolam air panas pribadi di udara 19°C rasanya tenang sekali.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/assets/aistudio/IMG_4163_634cae7d.webp',
        durationLabel: '0:48',
        viewsLabel: '148K',
        likesLabel: '11.2K',
        isPublished: true,
        sortOrder: 1,
      },
      {
        titleEn: 'Waking Up to 18°C Mount Batur Mist',
        titleId: 'Bangun Pagi Ditemani Kabut 18°C Gunung Batur',
        creatorHandle: '@lavaruna',
        category: 'Sunrise View',
        captionEn: 'Open the sliding glass balcony straight to Lake Batur morning clouds.',
        captionId: 'Buka pintu kaca langsung disambut lautan kabut tipis di atas Danau Batur.',
        reviewQuoteEn:
          'No need to drive anywhere for sunrise—just step onto the teak balcony with warm Kintamani coffee in hand.',
        reviewQuoteId:
          'Tidak perlu keluar jauh untuk lihat sunrise—cukup duduk di balkon kayu sambil menikmati kopi hangat Kintamani.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/villa_caldera_suite_1796045392143.jpg',
        durationLabel: '0:36',
        viewsLabel: '94.5K',
        likesLabel: '7.8K',
        isPublished: true,
        sortOrder: 2,
      },
      {
        titleEn: '06:00 AM Natural Songan Hot Spring Soak',
        titleId: 'Berendam Air Panas Alami Songan Jam 6 Pagi',
        creatorHandle: '@balistaycation.id',
        category: 'Hot Spring',
        captionEn: 'Steaming 41°C geothermal volcanic stone pool amid cool highland air.',
        captionId: 'Air panas geotermal alami 41°C yang mengepul di tengah sejuknya pegunungan.',
        reviewQuoteEn:
          'Best way to warm up after watching sunrise—natural mineral water right inside the basalt rock pool with mountain views.',
        reviewQuoteId:
          'Cara terbaik menghangatkan badan di Kintamani—air mineral alami di kolam batu basal langsung menghadap perbukitan.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/hot_spring_sanctuary_1796045393500.jpg',
        durationLabel: '0:54',
        viewsLabel: '112K',
        likesLabel: '9.1K',
        isPublished: true,
        sortOrder: 3,
      },
      {
        titleEn: 'Honeymoon Flower Bath & Candlelight Setup',
        titleId: 'Setup Honeymoon Mandi Bunga Hangat & Lilin',
        creatorHandle: '@lavaruna',
        category: 'Honeymoon',
        captionEn: 'Marigold & rose petals floating in your private lakeside warm plunge.',
        captionId: 'Taburan kelopak mawar & marigold segar di kolam rendam hangat pribadi.',
        reviewQuoteEn:
          'Requested the romantic decor add-on via WhatsApp before arrival—everything was ready and still steaming when we arrived.',
        reviewQuoteId:
          'Pesan dekorasi romantis lewat WhatsApp sebelum tiba—semuanya sudah tertata rapi dan airnya masih hangat saat kami masuk.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/villa_lakefront_cabin_1796045393770.jpg',
        durationLabel: '1:04',
        viewsLabel: '86.2K',
        likesLabel: '6.9K',
        isPublished: true,
        sortOrder: 4,
      },
      {
        titleEn: 'Kintamani Arabica Pour-Over & Caldera Brunch',
        titleId: 'Sarapan Teras Kaca & Seduh Kopi Arabika Kintamani',
        creatorHandle: '@explorekintamani',
        category: 'Dining',
        captionEn: 'Single-origin Songan pour-over paired with fresh highland breakfast.',
        captionId: 'Kopi V60 asli Songan ditemani menu sarapan hangat berlatar kaldera.',
        reviewQuoteEn:
          'The citrus-forward Kintamani pour-over on the glass deck overlooking the volcano is worth the trip alone.',
        reviewQuoteId:
          'Kopi V60 Kintamani di teras kaca sambil memandang gunung berkabut benar-benar juara.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/kintamani_dining_lounge_1796045394377.jpg',
        durationLabel: '0:41',
        viewsLabel: '63.4K',
        likesLabel: '4.7K',
        isPublished: true,
        sortOrder: 5,
      },
      {
        titleEn: '4WD Black Lava Sunrise Jeep From The Villa',
        titleId: 'Jemputan Jip 4WD Lava Hitam Langsung Dari Vila',
        creatorHandle: '@lavaruna',
        category: 'Sunrise View',
        captionEn: '04:30 AM pickup straight from Songan lobby to Mount Batur lava trails.',
        captionId: 'Dijemput pukul 04:30 dari lobi Songan menuju lautan lava hitam Gunung Batur.',
        reviewQuoteEn:
          'Super seamless jeep bundle—went up for golden sunrise at 06:00 and came straight back for hot spring soaking at 08:30.',
        reviewQuoteId:
          'Paket jipnya praktis banget—berangkat subuh lihat sunrise, jam setengah sembilan sudah berendam air panas lagi di vila.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/hero_lavaruna_caldera_1796045392411.jpg',
        durationLabel: '1:12',
        viewsLabel: '78.9K',
        likesLabel: '5.6K',
        isPublished: true,
        sortOrder: 6,
      },
      {
        titleEn: 'Honest Review: Superior Caldera Villa Inside Look',
        titleId: 'Review Jujur Kamar Superior Caldera Villa',
        creatorHandle: '@staybali.notes',
        category: 'Room Tour',
        captionEn: 'King bed, acoustic timber walls, AC, mini fridge & freestanding tub.',
        captionId: 'King bed empuk, dinding kayu kedap suara, AC, kulkas mini & bathtub estetik.',
        reviewQuoteEn:
          'Clean, well-insulated against the chilly Kintamani night air, with fast Wi-Fi and zero outside traffic noise.',
        reviewQuoteId:
          'Kamar bersih, hangat di malam hari, Wi-Fi kencang, dan suasananya super tenang jauh dari bising jalan raya.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/assets/aistudio/IMG_4163_634cae7d.webp',
        durationLabel: '0:59',
        viewsLabel: '54.1K',
        likesLabel: '4.1K',
        isPublished: true,
        sortOrder: 7,
      },
      {
        titleEn: 'Private Stone Plunge Tub at Night Under Stars',
        titleId: 'Berendam Malam di Kolam Batu Privat Bawah Bintang',
        creatorHandle: '@lavaruna',
        category: 'Hot Spring',
        captionEn: 'Lantern-lit volcanic stone terrace with 40°C geothermal water at 20:00.',
        captionId: 'Teras batu vulkanik berteman cahaya lentera hangat pukul delapan malam.',
        reviewQuoteEn:
          'Zero city light pollution in Songan—soaking in warm mineral water while stargazing is pure slow-living.',
        reviewQuoteId:
          'Minim polusi cahaya di Songan—berendam air hangat sambil menatap langit malam rasanya damai sekali.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/villa_lakefront_cabin_1796045393770.jpg',
        durationLabel: '0:39',
        viewsLabel: '69.3K',
        likesLabel: '5.4K',
        isPublished: true,
        sortOrder: 8,
      },
      {
        titleEn: '2-Bedroom Infinity Pavilion Family Weekend',
        titleId: 'Staycation Keluarga di Infinity Pavilion 2 Kamar',
        creatorHandle: '@keluargaliburan.id',
        category: 'Room Tour',
        captionEn: 'Cantilevered glass pavilion for 4 guests with infinity thermal pool.',
        captionId: 'Paviliun kaca 2 kamar untuk 4 orang lengkap dengan akses kolam infinity.',
        reviewQuoteEn:
          'Spacious enough for four adults with private parking right on site and effortless WhatsApp check-in.',
        reviewQuoteId:
          'Luas untuk berempat, area parkir di lokasi nyaman, dan proses booking lewat WhatsApp sangat cepat.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/hero_lavaruna_caldera_1796045392411.jpg',
        durationLabel: '1:08',
        viewsLabel: '49.7K',
        likesLabel: '3.8K',
        isPublished: true,
        sortOrder: 9,
      },
      {
        titleEn: 'Golden Hour Mujair Nyat-Nyat & Herbal Hotpot',
        titleId: 'Makan Malam Mujair Nyat-Nyat & Hotpot Hangat',
        creatorHandle: '@lavaruna',
        category: 'Dining',
        captionEn: 'Fresh Lake Batur catch & ginger-turmeric highland soup for cool evenings.',
        captionId: 'Ikan Danau Batur bumbu Bali & kuah jahe hangat untuk makan malam di puncak.',
        reviewQuoteEn:
          'Dinner on the deck just as the caldera mist rolls in—warm spiced broth tastes ten times better at 1,050m altitude.',
        reviewQuoteId:
          'Makan malam hangat di teras saat kabut turun—kuah rempahnya terasa makin nikmat di ketinggian 1.050 mdpl.',
        tiktokUrl: 'https://www.tiktok.com/@lavaruna',
        thumbnailUrl: '/src/assets/images/kintamani_dining_lounge_1796045394377.jpg',
        durationLabel: '0:46',
        viewsLabel: '41.2K',
        likesLabel: '3.3K',
        isPublished: true,
        sortOrder: 10,
      },
    ]);
  }

  // 5. Seed realistic incoming booking records for Analytics & Order Management
  const existingBookings = await db.select({ value: count() }).from(bookings);
  if (Number(existingBookings[0]?.value ?? 0) === 0) {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    await db
      .insert(bookings)
      .values([
        {
          bookingCode: 'LV-2611-101',
          guestName: 'Nadia Kusumawardhani',
          guestPhone: '+62 812-8811-2301',
          itemType: 'villa',
          itemName: 'Deluxe Thermal Cottage',
          rateTier: 'weekend',
          checkInDate: '2026-12-05',
          nights: 2,
          guests: 2,
          addonsSummary: 'Romantic Flower Thermal Bath',
          totalIdr: 3350000,
          status: 'confirmed',
          source: 'whatsapp_web',
          notes: 'Honeymoon arrival around 15:00 WITA',
          createdAt: new Date(now - 6 * dayMs),
        },
        {
          bookingCode: 'LV-2611-102',
          guestName: 'Made Aditya Pratama',
          guestPhone: '+62 813-3720-4410',
          itemType: 'villa',
          itemName: 'Varuna Infinity Pavilion',
          rateTier: 'weekend',
          checkInDate: '2026-12-06',
          nights: 1,
          guests: 4,
          addonsSummary: 'Sunrise 4WD Jeep Tour',
          totalIdr: 2800000,
          status: 'completed',
          source: 'whatsapp_web',
          notes: 'Family weekend retreat',
          createdAt: new Date(now - 5 * dayMs),
        },
        {
          bookingCode: 'LV-2611-103',
          guestName: 'Henrik Lindqvist',
          guestPhone: '+46 70-412-9018',
          itemType: 'villa',
          itemName: 'Superior Caldera Villa',
          rateTier: 'weekday',
          checkInDate: '2026-12-08',
          nights: 2,
          guests: 2,
          addonsSummary: 'Floating Caldera Breakfast',
          totalIdr: 2080000,
          status: 'checked_in',
          source: 'whatsapp_web',
          notes: 'Arriving from Ubud at 14:30',
          createdAt: new Date(now - 4 * dayMs),
        },
        {
          bookingCode: 'LV-2611-104',
          guestName: 'Siti Rahma Putri',
          guestPhone: '+62 857-9120-7745',
          itemType: 'package',
          itemName: 'Batur Sunrise Jeep & Thermal Stay',
          rateTier: 'weekday',
          checkInDate: '2026-12-10',
          nights: 1,
          guests: 2,
          addonsSummary: '2D1N Bundle',
          totalIdr: 1650000,
          status: 'confirmed',
          source: 'whatsapp_web',
          notes: 'Vegetarian breakfast preference',
          createdAt: new Date(now - 3 * dayMs),
        },
        {
          bookingCode: 'LV-2611-105',
          guestName: 'Daniel Tanoto',
          guestPhone: '+62 811-2901-5532',
          itemType: 'hotspring',
          itemName: 'Sunrise Mist Soak (06:00 – 09:00)',
          rateTier: 'weekday',
          checkInDate: '2026-12-11',
          nights: 1,
          guests: 3,
          addonsSummary: 'Day Pass + Kintamani Coffee',
          totalIdr: 525000,
          status: 'confirmed',
          source: 'whatsapp_web',
          notes: 'Day trip after Mount Batur trek',
          createdAt: new Date(now - 2 * dayMs),
        },
        {
          bookingCode: 'LV-2611-106',
          guestName: 'Clara Wijaya',
          guestPhone: '+62 818-0922-1140',
          itemType: 'package',
          itemName: 'Honeymoon Caldera Sanctuary',
          rateTier: 'weekend',
          checkInDate: '2026-12-18',
          nights: 2,
          guests: 2,
          addonsSummary: '3D2N Floral Bath + Candlelight Dinner',
          totalIdr: 3150000,
          status: 'pending',
          source: 'whatsapp_web',
          notes: 'Waiting DP transfer confirmation',
          createdAt: new Date(now - 1 * dayMs),
        },
        {
          bookingCode: 'LV-2611-107',
          guestName: 'Rizky Ramadhan',
          guestPhone: '+62 812-4490-8821',
          itemType: 'villa',
          itemName: 'Deluxe Thermal Cottage',
          rateTier: 'weekday',
          checkInDate: '2026-12-20',
          nights: 1,
          guests: 2,
          addonsSummary: 'Sunrise 4WD Jeep Tour',
          totalIdr: 1900000,
          status: 'pending',
          source: 'whatsapp_web',
          notes: 'Confirming jeep pickup at 04:30',
          createdAt: new Date(now - 4 * 60 * 60 * 1000),
        },
      ])
      .onConflictDoNothing();
  }
}
