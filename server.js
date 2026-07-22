const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data.json');
const IMAGES_DIR = path.join(__dirname, 'images');

// ── Auth config ──
// ⚠️  IMPORTANT: Change this password after first login!
// For Render/Railway deployment, set ADMIN_PASSWORD as an environment variable in the dashboard.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
// Simple token-based auth for the admin panel
let currentToken = null;

// ── Middleware ──
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
});

// Ensure images directory exists
if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// ── Multer for image uploads ──
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, IMAGES_DIR),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = file.originalname.replace(ext, '').replace(/[^a-zA-Z0-9_-]/g, '_');
        cb(null, `${name}${ext}`);
    }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB limit

// ── Auth helpers ──
function generateToken() {
    return crypto.randomBytes(32).toString('hex');
}

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || authHeader !== `Bearer ${currentToken}`) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
}

// ── Public: Serve static files (excluding sensitive files) ──
app.use(express.static(__dirname, {
    dotfiles: 'ignore',
    setHeaders: (res, filePath) => {
        // Prevent direct access to data.json (use API instead)
        if (path.basename(filePath) === 'data.json') {
            res.status(404).end();
        }
    }
}));

// ── API: Get all data ──
app.get('/api/data', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Failed to read data' });
    }
});

// ── API: Login ──
app.post('/api/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
        currentToken = generateToken();
        res.json({ token: currentToken });
    } else {
        res.status(401).json({ error: 'Invalid password' });
    }
});

// ── API: Check auth status ──
app.get('/api/auth-status', (req, res) => {
    const authHeader = req.headers.authorization;
    res.json({ authenticated: authHeader === `Bearer ${currentToken}` });
});

// ── API: Save all data ──
app.post('/api/data', authMiddleware, (req, res) => {
    try {
        const newData = req.body;
        fs.writeFileSync(DATA_FILE, JSON.stringify(newData, null, 2), 'utf-8');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save data' });
    }
});

// ── API: Upload image ──
app.post('/api/upload', authMiddleware, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({
        success: true,
        filename: req.file.filename,
        path: `images/${req.file.filename}`
    });
});

// ── API: Delete image ──
app.delete('/api/images/:filename', authMiddleware, (req, res) => {
    const filePath = path.join(IMAGES_DIR, req.params.filename);
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            res.json({ success: true });
        } else {
            res.status(404).json({ error: 'File not found' });
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete file' });
    }
});

// ── API: List images ──
app.get('/api/images', authMiddleware, (req, res) => {
    try {
        const files = fs.readdirSync(IMAGES_DIR).filter(f =>
            /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(f)
        );
        res.json(files.map(f => ({
            filename: f,
            path: `images/${f}`,
            size: fs.statSync(path.join(IMAGES_DIR, f)).size
        })));
    } catch (err) {
        res.status(500).json({ error: 'Failed to list images' });
    }
});

// ── Start server (Render requires binding to 0.0.0.0) ──
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  ✦ Portfolio Server running at:`);
    console.log(`  ───────────────────────────────`);
    console.log(`  ➜  Portfolio:  http://localhost:${PORT}`);
    console.log(`  ➜  Admin:      http://localhost:${PORT}/admin.html`);
    console.log(`  ➜  API:        http://localhost:${PORT}/api/data`);
    console.log(`\n  Admin password: ${ADMIN_PASSWORD}`);
    console.log(`  ───────────────────────────────\n`);
});
