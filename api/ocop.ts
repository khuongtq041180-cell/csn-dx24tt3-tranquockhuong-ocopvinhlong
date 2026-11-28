import type { Request, Response } from 'express';
import { queryCatalog } from './_lib/ocop-data.js';

export default function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const result = queryCatalog({
      category: typeof req.query.category === 'string' ? req.query.category : undefined,
      district: typeof req.query.district === 'string' ? req.query.district : undefined,
      stars: typeof req.query.stars === 'string' ? Number(req.query.stars) : undefined,
      q: typeof req.query.q === 'string' ? req.query.q : undefined,
      page: typeof req.query.page === 'string' ? Number(req.query.page) : 1,
      limit: typeof req.query.limit === 'string' ? Number(req.query.limit) : 8,
    });
    res.status(200).json(result);
  } catch (error) {
    console.error('Error serving /api/ocop:', error);
    res.status(500).json({ error: 'Không thể đọc dữ liệu từ tệp cấu hình OCOP.' });
  }
}
