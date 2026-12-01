import * as dotenv from 'dotenv';
import express from 'express';
import { asc, desc, eq } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { db } from './src/db/index.ts';
import {
  bookings,
  packages,
  siteSettings,
  tiktokReviews,
  villas,
} from './src/db/schema.ts';
import { ensureSeeded } from './src/db/seed.ts';
import { type AuthRequest, requireAuth } from './src/middleware/auth.ts';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function asNonEmptyString(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val.trim() : fallback;
}

function asPositiveInt(val: unknown, fallback = 0): number {
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public Endpoint: Fetch all live CMS content, villas, packages, and 10+ TikTok reviews
  app.get('/api/public/site-data', async (_req, res) => {
    try {
      await ensureSeeded();
      const [settingsRows, villaRows, packageRows, tiktokRows] = await Promise.all([
        db
          .select()
          .from(siteSettings)
          .where(eq(siteSettings.key, 'frontend_cms'))
          .limit(1),
        db
          .select()
          .from(villas)
          .where(eq(villas.isActive, true))
          .orderBy(asc(villas.sortOrder), asc(villas.id)),
        db
          .select()
          .from(packages)
          .where(eq(packages.isActive, true))
          .orderBy(asc(packages.sortOrder), asc(packages.id)),
        db
          .select()
          .from(tiktokReviews)
          .where(eq(tiktokReviews.isPublished, true))
          .orderBy(asc(tiktokReviews.sortOrder), asc(tiktokReviews.id)),
      ]);

      res.json({
        settings: settingsRows[0] ?? null,
        villas: villaRows,
        packages: packageRows,
        tiktokReviews: tiktokRows,
      });
    } catch (error) {
      console.error('Failed to load public site data:', error);
      res.status(500).json({ error: 'Unable to load resort data right now.' });
    }
  });

  // Public Endpoint: Log incoming WhatsApp booking into PostgreSQL before opening WhatsApp
  app.post('/api/public/bookings', async (req, res) => {
    try {
      await ensureSeeded();
      const body = req.body ?? {};
      const guestName = asNonEmptyString(body.guestName, 'Website Guest');
      const guestPhone = asNonEmptyString(body.guestPhone, '-');
      const itemType = asNonEmptyString(body.itemType, 'villa');
      const itemName = asNonEmptyString(body.itemName);
      const rateTier = body.rateTier === 'weekend' ? 'weekend' : 'weekday';
      const checkInDate = asNonEmptyString(body.checkInDate, '2026-12-14');
      const nights = Math.max(1, asPositiveInt(body.nights, 1));
      const guests = Math.max(1, asPositiveInt(body.guests, 2));
      const addonsSummary = asNonEmptyString(body.addonsSummary);
      const totalIdr = asPositiveInt(body.totalIdr, 0);
      const notes = asNonEmptyString(body.notes);

      if (!itemName) {
        return res.status(400).json({ error: 'Item name is required.' });
      }

      const code = `LV-${new Date().getFullYear().toString().slice(-2)}${String(
        new Date().getMonth() + 1
      ).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

      const inserted = await db
        .insert(bookings)
        .values({
          bookingCode: code,
          guestName,
          guestPhone,
          itemType,
          itemName,
          rateTier,
          checkInDate,
          nights,
          guests,
          addonsSummary,
          totalIdr,
          status: 'pending',
          source: 'whatsapp_web',
          notes,
        })
        .returning();

      res.status(201).json({ booking: inserted[0] });
    } catch (error) {
      console.error('Failed to record booking:', error);
      res.status(500).json({ error: 'Unable to save booking request.' });
    }
  });

  // Admin Endpoint: Verify session + load full Admin Dashboard state (orders, charts, villas, packages, CMS, TikTok)
  app.get('/api/admin/dashboard', requireAuth, async (req: AuthRequest, res) => {
    try {
      await ensureSeeded();
      const [settingsRows, villaRows, packageRows, bookingRows, tiktokRows] =
        await Promise.all([
          db
            .select()
            .from(siteSettings)
            .where(eq(siteSettings.key, 'frontend_cms'))
            .limit(1),
          db.select().from(villas).orderBy(asc(villas.sortOrder), asc(villas.id)),
          db
            .select()
            .from(packages)
            .orderBy(asc(packages.sortOrder), asc(packages.id)),
          db
            .select()
            .from(bookings)
            .orderBy(desc(bookings.createdAt), desc(bookings.id)),
          db
            .select()
            .from(tiktokReviews)
            .orderBy(asc(tiktokReviews.sortOrder), asc(tiktokReviews.id)),
        ]);

      res.json({
        admin: req.dbUser,
        settings: settingsRows[0] ?? null,
        villas: villaRows,
        packages: packageRows,
        bookings: bookingRows,
        tiktokReviews: tiktokRows,
      });
    } catch (error) {
      console.error('Failed to load admin dashboard:', error);
      res.status(500).json({ error: 'Failed to load admin dashboard data.' });
    }
  });

  // Admin Endpoint: Update booking status or create manual booking
  app.patch('/api/admin/bookings/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid booking ID.' });
      }
      const allowedStatuses = [
        'pending',
        'confirmed',
        'checked_in',
        'completed',
        'cancelled',
      ];
      const status = asNonEmptyString(req.body?.status);
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid booking status.' });
      }
      const updated = await db
        .update(bookings)
        .set({ status })
        .where(eq(bookings.id, id))
        .returning();
      if (updated.length === 0) {
        return res.status(404).json({ error: 'Booking not found.' });
      }
      res.json({ booking: updated[0] });
    } catch (error) {
      console.error('Failed to update booking:', error);
      res.status(500).json({ error: 'Unable to update booking status.' });
    }
  });

  app.delete('/api/admin/bookings/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid booking ID.' });
      }
      await db.delete(bookings).where(eq(bookings.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Failed to delete booking:', error);
      res.status(500).json({ error: 'Unable to delete booking.' });
    }
  });

  // Admin Endpoint: Update Villa price, details, image, or active status
  app.put('/api/admin/villas/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid villa ID.' });
      }
      const b = req.body ?? {};
      const imageUrl = asNonEmptyString(b.imageUrl);
      if (!isSafeUrl(imageUrl)) {
        return res.status(400).json({ error: 'Invalid villa image URL.' });
      }
      const updated = await db
        .update(villas)
        .set({
          nameEn: asNonEmptyString(b.nameEn),
          nameId: asNonEmptyString(b.nameId),
          kickerEn: asNonEmptyString(b.kickerEn),
          kickerId: asNonEmptyString(b.kickerId),
          specsEn: asNonEmptyString(b.specsEn),
          specsId: asNonEmptyString(b.specsId),
          descriptionEn: asNonEmptyString(b.descriptionEn),
          descriptionId: asNonEmptyString(b.descriptionId),
          priceIdr: asPositiveInt(b.priceIdr, 900000),
          weekendPriceIdr: asPositiveInt(b.weekendPriceIdr, 1150000),
          priceUsd: asPositiveInt(b.priceUsd, 58),
          weekendPriceUsd: asPositiveInt(b.weekendPriceUsd, 74),
          maxGuests: Math.max(1, asPositiveInt(b.maxGuests, 2)),
          imageUrl,
          isActive: Boolean(b.isActive),
          updatedAt: new Date(),
        })
        .where(eq(villas.id, id))
        .returning();

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Villa not found.' });
      }
      res.json({ villa: updated[0] });
    } catch (error) {
      console.error('Failed to update villa:', error);
      res.status(500).json({ error: 'Unable to save villa updates.' });
    }
  });

  // Admin Endpoint: Add new Villa
  app.post('/api/admin/villas', requireAuth, async (req, res) => {
    try {
      const b = req.body ?? {};
      const imageUrl = asNonEmptyString(
        b.imageUrl,
        '/src/assets/images/villa_caldera_suite_1796045392143.jpg'
      );
      if (!isSafeUrl(imageUrl)) {
        return res.status(400).json({ error: 'Invalid villa image URL.' });
      }
      const nameEn = asNonEmptyString(b.nameEn);
      if (!nameEn) {
        return res.status(400).json({ error: 'Villa name is required.' });
      }
      const slug =
        nameEn
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') +
        '-' +
        Math.floor(100 + Math.random() * 900);

      const inserted = await db
        .insert(villas)
        .values({
          slug,
          category: asNonEmptyString(b.category, 'suite'),
          nameEn,
          nameId: asNonEmptyString(b.nameId, nameEn),
          kickerEn: asNonEmptyString(b.kickerEn, 'Caldera View'),
          kickerId: asNonEmptyString(b.kickerId, 'Panorama Kaldera'),
          specsEn: asNonEmptyString(b.specsEn, '45 m² · King Bed · Breakfast Incl.'),
          specsId: asNonEmptyString(b.specsId, '45 m² · King Bed · Termasuk Sarapan'),
          descriptionEn: asNonEmptyString(b.descriptionEn, nameEn),
          descriptionId: asNonEmptyString(b.descriptionId, nameEn),
          highlightsEn: Array.isArray(b.highlightsEn)
            ? b.highlightsEn
            : ['Volcanic hot spring access', 'Highland breakfast included'],
          highlightsId: Array.isArray(b.highlightsId)
            ? b.highlightsId
            : ['Akses kolam air panas alami', 'Termasuk sarapan pagi'],
          priceIdr: asPositiveInt(b.priceIdr, 950000),
          weekendPriceIdr: asPositiveInt(b.weekendPriceIdr, 1200000),
          priceUsd: asPositiveInt(b.priceUsd, 62),
          weekendPriceUsd: asPositiveInt(b.weekendPriceUsd, 78),
          maxGuests: Math.max(1, asPositiveInt(b.maxGuests, 2)),
          imageUrl,
          isActive: true,
          sortOrder: 10,
        })
        .returning();

      res.status(201).json({ villa: inserted[0] });
    } catch (error) {
      console.error('Failed to add villa:', error);
      res.status(500).json({ error: 'Unable to add villa.' });
    }
  });

  // Admin Endpoint: Packages CRUD
  app.post('/api/admin/packages', requireAuth, async (req, res) => {
    try {
      const b = req.body ?? {};
      const nameEn = asNonEmptyString(b.nameEn);
      if (!nameEn) {
        return res.status(400).json({ error: 'Package name is required.' });
      }
      const slug =
        nameEn
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') +
        '-' +
        Math.floor(100 + Math.random() * 900);

      const inserted = await db
        .insert(packages)
        .values({
          slug,
          nameEn,
          nameId: asNonEmptyString(b.nameId, nameEn),
          duration: asNonEmptyString(b.duration, '2D1N'),
          specsEn: asNonEmptyString(b.specsEn, 'Villa + Breakfast + Hot Spring'),
          specsId: asNonEmptyString(b.specsId, 'Vila + Sarapan + Air Panas'),
          descriptionEn: asNonEmptyString(b.descriptionEn, nameEn),
          descriptionId: asNonEmptyString(b.descriptionId, nameEn),
          priceIdr: asPositiveInt(b.priceIdr, 1500000),
          priceUsd: asPositiveInt(b.priceUsd, 96),
          isActive: true,
          sortOrder: 10,
        })
        .returning();

      res.status(201).json({ pkg: inserted[0] });
    } catch (error) {
      console.error('Failed to create package:', error);
      res.status(500).json({ error: 'Unable to create package.' });
    }
  });

  app.put('/api/admin/packages/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid package ID.' });
      }
      const b = req.body ?? {};
      const updated = await db
        .update(packages)
        .set({
          nameEn: asNonEmptyString(b.nameEn),
          nameId: asNonEmptyString(b.nameId),
          duration: asNonEmptyString(b.duration, '2D1N'),
          specsEn: asNonEmptyString(b.specsEn),
          specsId: asNonEmptyString(b.specsId),
          descriptionEn: asNonEmptyString(b.descriptionEn),
          descriptionId: asNonEmptyString(b.descriptionId),
          priceIdr: asPositiveInt(b.priceIdr, 1500000),
          priceUsd: asPositiveInt(b.priceUsd, 96),
          isActive: Boolean(b.isActive),
          updatedAt: new Date(),
        })
        .where(eq(packages.id, id))
        .returning();

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Package not found.' });
      }
      res.json({ pkg: updated[0] });
    } catch (error) {
      console.error('Failed to update package:', error);
      res.status(500).json({ error: 'Unable to update package.' });
    }
  });

  app.delete('/api/admin/packages/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid package ID.' });
      }
      await db.delete(packages).where(eq(packages.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Failed to delete package:', error);
      res.status(500).json({ error: 'Unable to delete package.' });
    }
  });

  // Admin Endpoint: Update Frontend CMS Settings (images, headlines, WhatsApp, Day Pass)
  app.put('/api/admin/settings', requireAuth, async (req, res) => {
    try {
      const b = req.body ?? {};
      const urls = [
        asNonEmptyString(b.heroImageUrl),
        asNonEmptyString(b.logoUrl),
        asNonEmptyString(b.hotSpringImageUrl),
        asNonEmptyString(b.diningImageUrl),
        asNonEmptyString(b.instagramUrl),
        asNonEmptyString(b.tiktokUrl),
      ];
      if (urls.some((u) => !isSafeUrl(u))) {
        return res.status(400).json({ error: 'All media & social URLs must be valid.' });
      }

      const updated = await db
        .update(siteSettings)
        .set({
          heroImageUrl: urls[0],
          logoUrl: urls[1],
          hotSpringImageUrl: urls[2],
          diningImageUrl: urls[3],
          instagramUrl: urls[4],
          tiktokUrl: urls[5],
          heroHeadlineEn: asNonEmptyString(b.heroHeadlineEn),
          heroHeadlineId: asNonEmptyString(b.heroHeadlineId),
          heroSubheadlineEn: asNonEmptyString(b.heroSubheadlineEn),
          heroSubheadlineId: asNonEmptyString(b.heroSubheadlineId),
          whatsappNumber: asNonEmptyString(b.whatsappNumber).replace(/[^\d]/g, ''),
          whatsappDisplay: asNonEmptyString(b.whatsappDisplay),
          instagramHandle: asNonEmptyString(b.instagramHandle),
          tiktokHandle: asNonEmptyString(b.tiktokHandle),
          dayPassIdr: asPositiveInt(b.dayPassIdr, 175000),
          dayPassUsd: asPositiveInt(b.dayPassUsd, 12),
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.key, 'frontend_cms'))
        .returning();

      res.json({ settings: updated[0] });
    } catch (error) {
      console.error('Failed to update site settings:', error);
      res.status(500).json({ error: 'Unable to save frontend settings.' });
    }
  });

  // Admin Endpoint: TikTok Reviews Gallery CRUD
  app.post('/api/admin/tiktok', requireAuth, async (req, res) => {
    try {
      const b = req.body ?? {};
      const tiktokUrl = asNonEmptyString(
        b.tiktokUrl,
        'https://www.tiktok.com/@lavaruna'
      );
      const thumbnailUrl = asNonEmptyString(
        b.thumbnailUrl,
        '/assets/aistudio/IMG_4163_634cae7d.webp'
      );
      if (!isSafeUrl(tiktokUrl) || !isSafeUrl(thumbnailUrl)) {
        return res.status(400).json({ error: 'Invalid TikTok or thumbnail URL.' });
      }
      const titleEn = asNonEmptyString(b.titleEn);
      if (!titleEn) {
        return res.status(400).json({ error: 'Review title is required.' });
      }
      const inserted = await db
        .insert(tiktokReviews)
        .values({
          titleEn,
          titleId: asNonEmptyString(b.titleId, titleEn),
          creatorHandle: asNonEmptyString(b.creatorHandle, '@lavaruna'),
          category: asNonEmptyString(b.category, 'Room Tour'),
          captionEn: asNonEmptyString(b.captionEn, titleEn),
          captionId: asNonEmptyString(b.captionId, titleEn),
          reviewQuoteEn: asNonEmptyString(b.reviewQuoteEn, titleEn),
          reviewQuoteId: asNonEmptyString(b.reviewQuoteId, titleEn),
          tiktokUrl,
          thumbnailUrl,
          durationLabel: asNonEmptyString(b.durationLabel, '0:45'),
          viewsLabel: asNonEmptyString(b.viewsLabel, '45.0K'),
          likesLabel: asNonEmptyString(b.likesLabel, '3.4K'),
          isPublished: true,
          sortOrder: 20,
        })
        .returning();

      res.status(201).json({ review: inserted[0] });
    } catch (error) {
      console.error('Failed to add TikTok review:', error);
      res.status(500).json({ error: 'Unable to add TikTok review.' });
    }
  });

  app.put('/api/admin/tiktok/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid TikTok review ID.' });
      }
      const b = req.body ?? {};
      const tiktokUrl = asNonEmptyString(b.tiktokUrl);
      const thumbnailUrl = asNonEmptyString(b.thumbnailUrl);
      if (!isSafeUrl(tiktokUrl) || !isSafeUrl(thumbnailUrl)) {
        return res.status(400).json({ error: 'Invalid TikTok or thumbnail URL.' });
      }
      const updated = await db
        .update(tiktokReviews)
        .set({
          titleEn: asNonEmptyString(b.titleEn),
          titleId: asNonEmptyString(b.titleId),
          creatorHandle: asNonEmptyString(b.creatorHandle, '@lavaruna'),
          category: asNonEmptyString(b.category, 'Room Tour'),
          captionEn: asNonEmptyString(b.captionEn),
          captionId: asNonEmptyString(b.captionId),
          reviewQuoteEn: asNonEmptyString(b.reviewQuoteEn),
          reviewQuoteId: asNonEmptyString(b.reviewQuoteId),
          tiktokUrl,
          thumbnailUrl,
          durationLabel: asNonEmptyString(b.durationLabel, '0:45'),
          viewsLabel: asNonEmptyString(b.viewsLabel, '45.0K'),
          likesLabel: asNonEmptyString(b.likesLabel, '3.4K'),
          isPublished: Boolean(b.isPublished),
        })
        .where(eq(tiktokReviews.id, id))
        .returning();

      if (updated.length === 0) {
        return res.status(404).json({ error: 'TikTok review not found.' });
      }
      res.json({ review: updated[0] });
    } catch (error) {
      console.error('Failed to update TikTok review:', error);
      res.status(500).json({ error: 'Unable to update TikTok review.' });
    }
  });

  app.delete('/api/admin/tiktok/:id', requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid TikTok review ID.' });
      }
      await db.delete(tiktokReviews).where(eq(tiktokReviews.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Failed to delete TikTok review:', error);
      res.status(500).json({ error: 'Unable to delete TikTok review.' });
    }
  });

  // Mount Vite middlewares in dev OR serve built dist/ in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`La Varuna Kintamani server listening on http://localhost:${PORT}`);
  });
}

startServer();
