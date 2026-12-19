import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { enquirySchema } from './validation.js';
import { saveEnquiry, listEnquiries } from './enquiryStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Basic in-memory rate limiter for enquiry submissions
const rateLimitMap = new Map();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 15;

function enquiryRateLimiter(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: 'Too many enquiry requests from this device. Please wait a few minutes and try again.',
    });
  }

  entry.count += 1;
  return next();
}

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);

app.use(express.json({ limit: '50kb' }));

// Security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'adams-tuitions-api',
    timestamp: new Date().toISOString(),
  });
});

// Submit admission enquiry
app.post('/api/enquiries', enquiryRateLimiter, async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);

  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] || 'form';
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return res.status(400).json({
      success: false,
      message: 'Please review the highlighted fields and try again.',
      errors: fieldErrors,
    });
  }

  try {
    const record = await saveEnquiry(parsed.data);
    return res.status(201).json({
      success: true,
      message: 'Thank you! Your admission enquiry has been received. Our team will contact you shortly.',
      referenceId: record.referenceId,
      createdAt: record.createdAt,
    });
  } catch (error) {
    console.error('Failed to persist enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'We could not save your enquiry right now. Please try again later or reach us directly.',
    });
  }
});

// Protected admin endpoint (never exposed publicly)
app.get('/api/admin/enquiries', async (req, res) => {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey) {
    return res.status(503).json({
      success: false,
      message: 'Admin access is not configured on this server. Set ADMIN_API_KEY in your environment.',
    });
  }

  const headerKey = req.headers['x-admin-api-key'];
  const authHeader = req.headers.authorization;
  const bearerToken =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : undefined;

  const providedKey = typeof headerKey === 'string' ? headerKey.trim() : bearerToken;

  if (!providedKey || providedKey !== configuredKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized access.',
    });
  }

  try {
    const enquiries = await listEnquiries();
    return res.json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    console.error('Failed to read enquiries:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve enquiries.',
    });
  }
});

// Serve built frontend in production
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Adams Tuitions API server running on http://localhost:${PORT}`);
});
