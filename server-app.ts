import express from 'express';
import fs from 'fs';
import path from 'path';

export interface RawProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  ocopStars: number;
  certCode: string;
  certYear: number;
  district: string;
  producer: string;
  price: number;
  unit: string;
  weightOrSpec: string;
  image: string;
  shortDesc: string;
  description: string;
  origin: string;
  storage: string;
  phone: string;
  featured: boolean;
}

export interface OcopJsonData {
  siteInfo: Record<string, unknown>;
  categories: string[];
  districts: string[];
  products: RawProduct[];
}

function getDataFilePath(): string {
  return path.resolve(process.cwd(), 'data', 'ocop-products.json');
}

function getInquiriesFilePath(): string {
  if (process.env.VERCEL) {
    return path.join('/tmp', 'inquiries.json');
  }
  return path.resolve(process.cwd(), 'data', 'inquiries.json');
}

export function readCatalogFromJson(): OcopJsonData {
  const raw = fs.readFileSync(getDataFilePath(), 'utf-8');
  return JSON.parse(raw) as OcopJsonData;
}

export function createOcopApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // API: Paginated & filtered OCOP catalog directly from /data/ocop-products.json
  app.get('/api/ocop', (req, res) => {
    try {
      const data = readCatalogFromJson();
      const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
      const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';
      const starsParam = typeof req.query.stars === 'string' ? Number(req.query.stars) : 0;
      const queryText = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 8));

      const allProducts = data.products || [];

      const filtered = allProducts.filter((item) => {
        if (category && category !== 'Tất cả' && item.category !== category) {
          return false;
        }
        if (district && district !== 'Tất cả địa phương' && item.district !== district) {
          return false;
        }
        if (starsParam > 0 && item.ocopStars !== starsParam) {
          return false;
        }
        if (queryText) {
          const haystack = [
            item.name,
            item.producer,
            item.district,
            item.category,
            item.shortDesc,
            item.certCode,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(queryText)) {
            return false;
          }
        }
        return true;
      });

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const safePage = Math.min(page, totalPages);
      const startIndex = (safePage - 1) * limit;
      const paginatedProducts = filtered.slice(startIndex, startIndex + limit);

      res.json({
        siteInfo: data.siteInfo,
        categories: data.categories,
        districts: data.districts,
        products: paginatedProducts,
        pagination: {
          page: safePage,
          limit,
          total,
          totalPages,
          hasMore: safePage * limit < total,
        },
        stats: {
          totalProducts: allProducts.length,
          totalDistricts: Math.max(0, (data.districts?.length || 1) - 1),
          fiveStarCount: allProducts.filter((p) => p.ocopStars === 5).length,
          fourStarCount: allProducts.filter((p) => p.ocopStars === 4).length,
          threeStarCount: allProducts.filter((p) => p.ocopStars === 3).length,
        },
      });
    } catch (error) {
      console.error('Error reading OCOP JSON file:', error);
      res.status(500).json({
        error: 'Không thể đọc dữ liệu từ tệp cấu hình OCOP.',
      });
    }
  });

  // API: Single OCOP product detail by slug or id
  app.get('/api/ocop/:idOrSlug', (req, res) => {
    try {
      const data = readCatalogFromJson();
      const key = req.params.idOrSlug;
      const product = data.products.find((p) => p.id === key || p.slug === key);

      if (!product) {
        res.status(404).json({ error: 'Không tìm thấy sản phẩm OCOP yêu cầu.' });
        return;
      }

      res.json({ product });
    } catch (error) {
      console.error('Error loading OCOP product detail:', error);
      res.status(500).json({ error: 'Lỗi máy chủ khi tải chi tiết sản phẩm.' });
    }
  });

  // API: Submit trade / sample quote inquiry
  app.post('/api/inquiries', (req, res) => {
    try {
      const { customerName, phone, email, organization, note, items } = req.body ?? {};

      if (
        typeof customerName !== 'string' ||
        customerName.trim().length < 2 ||
        typeof phone !== 'string' ||
        phone.trim().length < 8
      ) {
        res.status(400).json({
          error: 'Vui lòng cung cấp họ tên và số điện thoại hợp lệ.',
        });
        return;
      }

      if (!Array.isArray(items) || items.length === 0) {
        res.status(400).json({
          error: 'Danh sách sản phẩm quan tâm không được để trống.',
        });
        return;
      }

      const catalog = readCatalogFromJson();
      const validIds = new Set(catalog.products.map((p) => p.id));
      const sanitizedItems = items
        .filter((it: { id?: unknown; quantity?: unknown }) => typeof it?.id === 'string' && validIds.has(it.id))
        .map((it: { id: string; quantity?: unknown }) => ({
          id: it.id,
          quantity: Math.max(1, Math.min(1000, Number(it.quantity) || 1)),
        }));

      if (sanitizedItems.length === 0) {
        res.status(400).json({ error: 'Sản phẩm được chọn không hợp lệ.' });
        return;
      }

      const referenceCode = `VL-${Date.now().toString().slice(-6)}`;
      const submittedAt = new Date().toISOString();

      const record = {
        referenceCode,
        submittedAt,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: typeof email === 'string' ? email.trim() : '',
        organization: typeof organization === 'string' ? organization.trim() : '',
        note: typeof note === 'string' ? note.trim() : '',
        items: sanitizedItems,
      };

      const inquiriesFile = getInquiriesFilePath();
      let existing: unknown[] = [];
      if (fs.existsSync(inquiriesFile)) {
        try {
          existing = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
          if (!Array.isArray(existing)) existing = [];
        } catch {
          existing = [];
        }
      }
      existing.unshift(record);
      fs.writeFileSync(inquiriesFile, JSON.stringify(existing.slice(0, 100), null, 2), 'utf-8');

      res.status(201).json({
        success: true,
        referenceCode,
        submittedAt,
        message: 'Đã tiếp nhận yêu cầu kết nối giao thương OCOP Vĩnh Long.',
      });
    } catch (error) {
      console.error('Error saving inquiry:', error);
      res.status(500).json({ error: 'Không thể lưu yêu cầu lúc này. Vui lòng thử lại.' });
    }
  });

  return app;
}
