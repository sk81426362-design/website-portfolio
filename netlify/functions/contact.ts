const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = 'advocate.suraj.kumar.gupta01@gmail.com';

function jsonResponse(status: number, payload: Record<string, unknown>): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed. Use POST.' }), {
      status: 405,
      headers: {
        'Content-Type': 'application/json',
        Allow: 'POST',
      },
    });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization =
      typeof body.organization === 'string' ? body.organization.trim().slice(0, 120) : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 2 || name.length > 120) {
      return jsonResponse(400, {
        error: 'Please provide your full name (2–120 characters).',
      });
    }
    if (!email || !emailRegex.test(email) || email.length > 160) {
      return jsonResponse(400, { error: 'Please provide a valid email address.' });
    }
    if (!subject || subject.length < 3 || subject.length > 160) {
      return jsonResponse(400, {
        error: 'Please provide a brief subject (3–160 characters).',
      });
    }
    if (!message || message.length < 10 || message.length > 3000) {
      return jsonResponse(400, {
        error: 'Please include a message (10–3000 characters).',
      });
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
        return jsonResponse(502, {
          error: `Automated email delivery failed. Please contact ${RECIPIENT_EMAIL} directly.`,
        });
      }

      return jsonResponse(200, {
        ok: true,
        deliveryMode: 'email',
        note: `Your inquiry has been delivered to ${RECIPIENT_EMAIL}.`,
      });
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
        return jsonResponse(502, {
          error: `Webhook delivery failed. Please contact ${RECIPIENT_EMAIL} directly.`,
        });
      }

      return jsonResponse(200, {
        ok: true,
        deliveryMode: 'webhook',
        note: 'Your inquiry has been forwarded successfully.',
      });
    }

    // Signal client to submit via native Netlify Forms (zero-config capture in Netlify Dashboard)
    return jsonResponse(501, {
      useNetlifyForms: true,
      error: `Direct email delivery is not configured yet. Please use "Open in Email Client" or email ${RECIPIENT_EMAIL} directly.`,
    });
  } catch (error) {
    console.error('Netlify contact function error:', error);
    return jsonResponse(400, {
      error: `Invalid request payload. Please email ${RECIPIENT_EMAIL} directly.`,
    });
  }
}
