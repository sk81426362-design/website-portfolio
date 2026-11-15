import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function appendInquiry(inquiry: ContactInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: ContactInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const organization =
        typeof body.organization === 'string' ? body.organization.trim() : '';
      const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim() : '';

      if (!name || name.length < 2 || name.length > 120) {
        res.status(400).json({ error: 'Please provide your full name (2–120 characters).' });
        return;
      }
      if (!email || !emailRegex.test(email) || email.length > 160) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }
      if (!subject || subject.length < 3 || subject.length > 160) {
        res.status(400).json({ error: 'Please provide a brief subject (3–160 characters).' });
        return;
      }
      if (!message || message.length < 10 || message.length > 3000) {
        res.status(400).json({ error: 'Please include a message (10–3000 characters).' });
        return;
      }

      const inquiry: ContactInquiry = {
        id: `inq_${Date.now().toString(36)}`,
        name,
        email,
        organization: organization.slice(0, 120),
        subject,
        message,
        submittedAt: new Date().toISOString(),
      };

      await appendInquiry(inquiry);

      res.status(201).json({
        ok: true,
        id: inquiry.id,
        submittedAt: inquiry.submittedAt,
        note: 'Inquiry recorded on the portfolio server. For direct inbox delivery, please also use the direct email link if urgent.',
      });
    } catch (error) {
      console.error('Error recording contact inquiry:', error);
      res.status(500).json({
        error: 'Unable to record inquiry right now. Please contact Advocate.suraj.kumar.gupta01@gmail.com directly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
