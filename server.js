const express = require('express');
const fetch   = require('node-fetch');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3031;

const MEWS_BASE = 'https://api.mews.com';
const HOTEL_ID  = process.env.HOTEL_ID || 'd7de8bf1-aa38-4c24-86d8-836f8d91e7e3';

const ALLOWED = new Set([
  '/api/distributor/v1/hotels/get',
  '/api/distributor/v1/availability/get',
  '/api/distributor/v1/roomCategories/get',
  '/api/distributor/v1/products/get',
  '/api/distributor/v1/rates/get',
]);

app.use(express.json({ limit: '1mb' }));

// Serve static files from public dir (robust absolute path)
const publicDir = path.resolve(__dirname, 'public');
console.log('Serving static from:', publicDir);
console.log('index.html exists:', fs.existsSync(path.join(publicDir, 'index.html')));
app.use(express.static(publicDir));

// Config
app.get('/config', (req, res) => {
  res.json({ hotelId: HOTEL_ID });
});

// Mews proxy
app.post('/proxy/*', async (req, res) => {
  const mewsPath = '/' + req.params[0];
  if (!ALLOWED.has(mewsPath)) {
    return res.status(403).json({ error: 'Path not allowed.' });
  }
  const body = { ...req.body, HotelId: HOTEL_ID, Client: 'MewsRateChecker/2.0' };
  try {
    const upstream = await fetch(`${MEWS_BASE}${mewsPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await upstream.json();
    console.log(`[${new Date().toISOString()}] ${upstream.status} ${mewsPath}`);
    res.status(upstream.status).json(data);
  } catch (err) {
    console.error('Proxy error:', err.message);
    res.status(502).json({ error: 'Upstream request failed.', detail: err.message });
  }
});

// Fallback — always serve index.html
app.get('*', (req, res) => {
  const indexPath = path.resolve(__dirname, 'public', 'index.html');
  console.log('Serving index from:', indexPath, '| exists:', fs.existsSync(indexPath));
  res.sendFile(indexPath);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  ✅  Mews Rate Checker running on port ${PORT}\n`);
  console.log('  __dirname:', __dirname);
});
