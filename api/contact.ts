import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = 'Advocate.suraj.kumar.gupta01@gmail.com';

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function readBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  try {
    const body = await readBody(req);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization =
      typeof body.organization === 'string' ? body.organization.trim().slice(0, 120) : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 2 || name.length > 120) {
      sendJson(res, 400, { error: 'Please provide your full name (2–120 characters).' });
      return;
    }
    if (!email || !emailRegex.test(email) || email.length > 160) {
      sendJson(res, 400, { error: 'Please provide a valid email address.' });
      return;
    }
    if (!subject || subject.length < 3 || subject.length > 160) {
      sendJson(res, 400, { error: 'Please provide a brief subject (3–160 characters).' });
      return;
    }
    if (!message || message.length < 10 || message.length > 3000) {
      sendJson(res, 400, { error: 'Please include a message (10–3000 characters).' });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Organization: ${organization || 'Not specified'}`,
            '',
            message,
          ].join('\n'),
        }),
      });

      if (!emailResponse.ok) {
        const errText = await emailResponse.text();
        console.error('Resend API error:', errText);
        sendJson(res, 502, {
          error: `Automated email delivery failed. Please contact ${RECIPIENT_EMAIL} directly.`,
        });
        return;
      }

      sendJson(res, 200, {
        ok: true,
        deliveryMode: 'email',
        note: `Your inquiry has been delivered to ${RECIPIENT_EMAIL}.`,
      });
      return;
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const hookResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          organization,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!hookResponse.ok) {
        sendJson(res, 502, {
          error: `Webhook delivery failed. Please contact ${RECIPIENT_EMAIL} directly.`,
        });
        return;
      }

      sendJson(res, 200, {
        ok: true,
        deliveryMode: 'webhook',
        note: 'Your inquiry has been forwarded successfully.',
      });
      return;
    }

    sendJson(res, 501, {
      fallbackRequired: true,
      error: `Direct email delivery is not configured on this Vercel deployment yet. Please use "Open in Email Client" below or email ${RECIPIENT_EMAIL} directly.`,
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    sendJson(res, 400, {
      error: `Invalid request payload. Please email ${RECIPIENT_EMAIL} directly.`,
    });
  }
}
