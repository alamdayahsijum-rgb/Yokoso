import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("desa.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    date TEXT,
    image TEXT,
    category TEXT
  );

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    name TEXT,
    nik TEXT,
    address TEXT,
    phone TEXT,
    description TEXT,
    status TEXT DEFAULT 'diproses',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS complaints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    description TEXT,
    image TEXT,
    status TEXT DEFAULT 'terkirim',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Initial News Data
  INSERT INTO news (title, content, date, image, category) 
  SELECT 'Pembangunan Jembatan Dusun A Selesai', 'Pemerintah desa mengumumkan penyelesaian pembangunan jembatan penghubung antar dusun yang diharapkan dapat meningkatkan mobilitas warga.', '2024-03-12', 'https://picsum.photos/seed/n1/800/500', 'Pembangunan'
  WHERE NOT EXISTS (SELECT 1 FROM news WHERE title = 'Pembangunan Jembatan Dusun A Selesai');

  INSERT INTO news (title, content, date, image, category) 
  SELECT 'Pelatihan Digital Marketing UMKM Desa', 'Sebanyak 50 pelaku UMKM mengikuti pelatihan pemasaran digital untuk meningkatkan jangkauan pasar produk lokal.', '2024-03-10', 'https://picsum.photos/seed/n2/800/500', 'Kegiatan'
  WHERE NOT EXISTS (SELECT 1 FROM news WHERE title = 'Pelatihan Digital Marketing UMKM Desa');
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/news", (req, res) => {
    const news = db.prepare("SELECT * FROM news ORDER BY date DESC").all();
    res.json(news);
  });

  app.post("/api/news", (req, res) => {
    const { title, content, date, image, category } = req.body;
    const info = db.prepare("INSERT INTO news (title, content, date, image, category) VALUES (?, ?, ?, ?, ?)").run(title, content, date, image, category);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/applications", (req, res) => {
    const apps = db.prepare("SELECT * FROM applications ORDER BY created_at DESC").all();
    res.json(apps);
  });

  app.post("/api/applications", (req, res) => {
    const { type, name, nik, address, phone, description } = req.body;
    const info = db.prepare("INSERT INTO applications (type, name, nik, address, phone, description) VALUES (?, ?, ?, ?, ?, ?)").run(type, name, nik, address, phone, description);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/applications/:id", (req, res) => {
    const app = db.prepare("SELECT * FROM applications WHERE id = ?").get(req.params.id);
    if (app) res.json(app);
    else res.status(404).json({ error: "Permohonan tidak ditemukan" });
  });

  app.get("/api/complaints", (req, res) => {
    const complaints = db.prepare("SELECT * FROM complaints ORDER BY created_at DESC").all();
    res.json(complaints);
  });

  app.post("/api/complaints", (req, res) => {
    const { name, category, description, image } = req.body;
    const info = db.prepare("INSERT INTO complaints (name, category, description, image) VALUES (?, ?, ?, ?)").run(name, category, description, image);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
