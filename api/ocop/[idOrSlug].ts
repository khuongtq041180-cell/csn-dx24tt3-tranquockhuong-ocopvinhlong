import type { Request, Response } from 'express';
import { readCatalogFromJson } from '../_lib/ocop-data.js';

export default function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const data = readCatalogFromJson();
    const key = typeof req.query.idOrSlug === 'string' ? req.query.idOrSlug : '';
    const product = data.products.find((p) => p.id === key || p.slug === key);

    if (!product) {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm OCOP yêu cầu.' });
      return;
    }

    res.status(200).json({ product });
  } catch (error) {
    console.error('Error serving /api/ocop/[idOrSlug]:', error);
    res.status(500).json({ error: 'Lỗi máy chủ khi tải chi tiết sản phẩm.' });
  }
}
