const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Serve static files (CSS, JS, images if placed in "public")
app.use(express.static(path.join(__dirname, 'public')));

// --- Add routes to serve your HTML pages ---
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/teacher', (req, res) => {
  res.sendFile(path.join(__dirname, 'teacher.html'));
});

// Paths for db.json
const dataDir = path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'db.json');

function ensureDb() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(
      dbFile,
      JSON.stringify(
        {
          leaderboard: [],
          materials: [
            { id: 'm1', title: 'Climate Change Basics', topic: 'Climate', url: 'https://climate.nasa.gov/' },
            { id: 'm2', title: 'Reduce, Reuse, Recycle', topic: 'Waste', url: 'https://www.epa.gov/recycle' },
            { id: 'm3', title: 'Renewable Energy 101', topic: 'Energy', url: 'https://www.energy.gov/eere/solar/solar-energy-basics' }
          ],
          challenges: [
            { id: 'c1', title: 'Bring reusable bottle to class', points: 10 },
            { id: 'c2', title: 'Turn off unused lights for a day', points: 10 },
            { id: 'c3', title: 'Recycle 5 items this week', points: 15 }
          ]
        },
        null,
        2
      )
    );
  }
}

function readDb() {
  ensureDb();
  const raw = fs.readFileSync(dbFile, 'utf8');
  return JSON.parse(raw);
}
function writeDb(db) {
  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

// --- API endpoints ---

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ecoquest-backend', time: Date.now() });
});

// Challenges
app.get('/api/challenges', (_req, res) => {
  const db = readDb();
  res.json(db.challenges);
});

app.post('/api/challenges', (req, res) => {
  const { title, points } = req.body || {};
  if (!title || !Number.isFinite(points) || points <= 0) {
    return res.status(400).json({ error: 'Invalid title or points' });
  }
  const db = readDb();
  const id = 'c' + Math.random().toString(36).slice(2, 7);
  const challenge = {
    id,
    title: String(title).slice(0, 120),
    points: Math.min(1000, Math.max(1, Math.floor(points)))
  };
  db.challenges.push(challenge);
  writeDb(db);
  res.status(201).json(challenge);
});

// Leaderboard
app.get('/api/leaderboard', (req, res) => {
  const db = readDb();
  const className = (req.query && req.query.class) ? String(req.query.class) : null;
  let rows = [...db.leaderboard];
  if (className) { rows = rows.filter(r => (r.className || '') === className); }
  const sorted = rows.sort((a, b) => b.points - a.points).slice(0, 50);
  res.json(sorted);
});

app.post('/api/leaderboard', (req, res) => {
  const { name, points, className } = req.body || {};
  if (!name || !Number.isFinite(points)) {
    return res.status(400).json({ error: 'Invalid name or points' });
  }
  const db = readDb();
  db.leaderboard.push({
    name: String(name).slice(0, 40),
    className: className ? String(className).slice(0, 40) : '',
    points: Math.max(0, Math.floor(points)),
    at: Date.now()
  });
  writeDb(db);
  res.status(201).json({ ok: true });
});

app.delete('/api/leaderboard', (_req, res) => {
  const db = readDb();
  db.leaderboard = [];
  writeDb(db);
  res.json({ ok: true });
});

// Study materials
app.get('/api/materials', (_req, res) => {
  const db = readDb();
  res.json(db.materials || []);
});

// Admin authentication
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'teacher123';

function requireAuth(req, res, next) {
  const { password } = req.headers;
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Admin endpoints
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (password === ADMIN_PASSWORD) {
    res.json({ ok: true, token: 'admin_' + Date.now() });
  } else {
    res.status(401).json({ error: 'Invalid password' });
  }
});

app.delete('/api/challenges/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const index = db.challenges.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Challenge not found' });
  }
  db.challenges.splice(index, 1);
  writeDb(db);
  res.json({ ok: true });
});

app.put('/api/challenges/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { title, points } = req.body || {};
  if (!title || !Number.isFinite(points) || points <= 0) {
    return res.status(400).json({ error: 'Invalid title or points' });
  }
  const db = readDb();
  const challenge = db.challenges.find(c => c.id === id);
  if (!challenge) {
    return res.status(404).json({ error: 'Challenge not found' });
  }
  challenge.title = String(title).slice(0, 120);
  challenge.points = Math.min(1000, Math.max(1, Math.floor(points)));
  writeDb(db);
  res.json(challenge);
});

app.post('/api/materials', requireAuth, (req, res) => {
  const { title, topic, url } = req.body || {};
  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL required' });
  }
  const db = readDb();
  const id = 'm' + Math.random().toString(36).slice(2, 7);
  const material = {
    id,
    title: String(title).slice(0, 120),
    topic: String(topic || '').slice(0, 40),
    url: String(url).slice(0, 500)
  };
  db.materials.push(material);
  writeDb(db);
  res.status(201).json(material);
});

app.delete('/api/materials/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const index = db.materials.findIndex(m => m.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Material not found' });
  }
  db.materials.splice(index, 1);
  writeDb(db);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  ensureDb();
  console.log(`EcoQuest backend listening on http://localhost:${PORT}`);
});
