import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { DEFAULT_BUSINESS_CONFIG } from './src/config/business.js';
import { INITIAL_REVIEWS } from './src/data/acData.js';

// Server-side in-memory store (initialized with defaults or loaded state)
let currentConfig = { ...DEFAULT_BUSINESS_CONFIG };
let bookingsList: any[] = [];
let contactMessages: any[] = [];
let reviewsList: any[] = [...INITIAL_REVIEWS];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'KS Power AC Service' });
  });

  // Business Config
  app.get('/api/config', (req, res) => {
    res.json(currentConfig);
  });

  app.post('/api/config', (req, res) => {
    if (req.body && typeof req.body === 'object') {
      currentConfig = { ...currentConfig, ...req.body };
      return res.json(currentConfig);
    }
    res.status(400).json({ error: 'Invalid configuration payload' });
  });

  // Bookings
  app.get('/api/bookings', (req, res) => {
    res.json(bookingsList);
  });

  app.post('/api/bookings', (req, res) => {
    const booking = req.body;
    if (!booking || !booking.customerName || !booking.phone) {
      return res.status(400).json({ error: 'Missing required customer details' });
    }
    bookingsList.unshift(booking);
    res.status(201).json(booking);
  });

  app.put('/api/bookings/:id', (req, res) => {
    const { id } = req.params;
    const { status, notes } = req.body;
    const idx = bookingsList.findIndex((b) => b.id === id);
    if (idx !== -1) {
      if (status) bookingsList[idx].status = status;
      if (notes !== undefined) bookingsList[idx].notes = notes;
      return res.json(bookingsList[idx]);
    }
    res.status(404).json({ error: 'Booking ID not found' });
  });

  // Contact Messages
  app.get('/api/contact', (req, res) => {
    res.json(contactMessages);
  });

  app.post('/api/contact', (req, res) => {
    const msg = req.body;
    if (!msg || !msg.name || !msg.phone) {
      return res.status(400).json({ error: 'Name and Phone required' });
    }
    contactMessages.unshift(msg);
    res.status(201).json(msg);
  });

  // Reviews
  app.get('/api/reviews', (req, res) => {
    res.json(reviewsList);
  });

  app.post('/api/reviews', (req, res) => {
    const rev = req.body;
    if (!rev || !rev.customerName || !rev.comment) {
      return res.status(400).json({ error: 'Name and comment required' });
    }
    reviewsList.unshift(rev);
    res.status(201).json(rev);
  });

  // Admin PIN verification
  app.post('/api/admin/verify', (req, res) => {
    const { pin } = req.body;
    if (pin === currentConfig.adminPin) {
      return res.json({ success: true, token: 'kspower-authenticated-admin' });
    }
    res.status(401).json({ success: false, error: 'Invalid PIN Code' });
  });

  // Vite middleware for dev / express static in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KS Power AC Service server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
