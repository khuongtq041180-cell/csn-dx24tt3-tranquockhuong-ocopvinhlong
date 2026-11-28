import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { queryCatalog, readCatalogFromJson, saveInquiry } from './api/_lib/ocop-data.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Serve public assets directly when running in custom server mode
  const publicDir = path.resolve(__dirname, 'public');
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  app.get('/api/ocop', (req, res) => {
    try {
      const result = queryCatalog({
        category: typeof req.query.category === 'string' ? req.query.category : undefined,
        district: typeof req.query.district === 'string' ? req.query.district : undefined,
        stars: typeof req.query.stars === 'string' ? Number(req.query.stars) : undefined,
        q: typeof req.query.q === 'string' ? req.query.q : undefined,
        page: typeof req.query.page === 'string' ? Number(req.query.page) : 1,
        limit: typeof req.query.limit === 'string' ? Number(req.query.limit) : 8,
      });
      res.json(result);
    } catch (error) {
      console.error('Error reading OCOP JSON file:', error);
      res.status(500).json({ error: 'Không thể đọc dữ liệu từ tệp cấu hình OCOP.' });
    }
  });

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

  app.post('/api/inquiries', (req, res) => {
    try {
      const result = saveInquiry((req.body ?? {}) as Record<string, unknown>);
      res.status(result.status).json(result.payload);
    } catch (error) {
      console.error('Error saving inquiry:', error);
      res.status(500).json({ error: 'Không thể lưu yêu cầu lúc này. Vui lòng thử lại.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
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
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server OCOP Vinh Long listening on http://0.0.0.0:${port}`);
  });
}

startServer();
