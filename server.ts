import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import Database from 'better-sqlite3';

const app = express();
const PORT = 3000;
const db = new Database('boutique.db');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS config (
    id TEXT PRIMARY KEY,
    data TEXT
  )
`);

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// API Routes
app.get('/api/config', (req, res) => {
  try {
    const row = db.prepare('SELECT data FROM config WHERE id = ?').get('site_config');
    if (row && typeof row === 'object' && 'data' in row) {
      res.json(JSON.parse(row.data as string));
    } else {
      res.status(404).json({ error: 'Config not found' });
    }
  } catch (error) {
    console.error('Database fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/config', (req, res) => {
  try {
    const data = JSON.stringify(req.body);
    db.prepare('INSERT OR REPLACE INTO config (id, data) VALUES (?, ?)').run('site_config', data);
    res.json({ success: true });
  } catch (error) {
    console.error('Database save error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// Vite Middleware for Development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(process.cwd(), 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Boutique Engine running on http://localhost:${PORT}`);
  });
}

startServer();
