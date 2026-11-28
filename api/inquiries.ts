import type { Request, Response } from 'express';
import { saveInquiry } from './_lib/ocop-data.js';

export default function handler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const result = saveInquiry((req.body ?? {}) as Record<string, unknown>);
    res.status(result.status).json(result.payload);
  } catch (error) {
    console.error('Error serving /api/inquiries:', error);
    res.status(500).json({ error: 'Không thể lưu yêu cầu lúc này. Vui lòng thử lại.' });
  }
}
