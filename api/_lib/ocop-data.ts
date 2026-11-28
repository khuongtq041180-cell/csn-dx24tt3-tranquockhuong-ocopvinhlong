import fs from 'fs';
import path from 'path';
import bundledCatalog from '../../data/ocop-products.json' with { type: 'json' };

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

export function readCatalogFromJson(): OcopJsonData {
  try {
    const dataPath = path.resolve(process.cwd(), 'data', 'ocop-products.json');
    if (fs.existsSync(dataPath)) {
      const raw = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(raw) as OcopJsonData;
    }
  } catch (err) {
    console.warn('Fallback to bundled OCOP JSON data:', err);
  }
  return bundledCatalog as unknown as OcopJsonData;
}

export function queryCatalog(params: {
  category?: string;
  district?: string;
  stars?: number;
  q?: string;
  page?: number;
  limit?: number;
}) {
  const data = readCatalogFromJson();
  const category = (params.category || '').trim();
  const district = (params.district || '').trim();
  const starsParam = Number(params.stars) || 0;
  const queryText = (params.q || '').trim().toLowerCase();

  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(params.limit) || 8));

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

  return {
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
  };
}

export function saveInquiry(body: Record<string, unknown>) {
  const { customerName, phone, email, organization, note, items } = body ?? {};

  if (
    typeof customerName !== 'string' ||
    customerName.trim().length < 2 ||
    typeof phone !== 'string' ||
    phone.trim().length < 8
  ) {
    return {
      status: 400,
      payload: { error: 'Vui lòng cung cấp họ tên và số điện thoại hợp lệ.' },
    };
  }

  if (!Array.isArray(items) || items.length === 0) {
    return {
      status: 400,
      payload: { error: 'Danh sách sản phẩm quan tâm không được để trống.' },
    };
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
    return {
      status: 400,
      payload: { error: 'Sản phẩm được chọn không hợp lệ.' },
    };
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

  const inquiriesFile = process.env.VERCEL
    ? path.join('/tmp', 'inquiries.json')
    : path.resolve(process.cwd(), 'data', 'inquiries.json');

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

  return {
    status: 201,
    payload: {
      success: true,
      referenceCode,
      submittedAt,
      message: 'Đã tiếp nhận yêu cầu kết nối giao thương OCOP Vĩnh Long.',
    },
  };
}
