import type { APIRoute } from 'astro';
import { getMoneiConfig, verifyMoneiWebhookSignature } from '../../../lib/monei';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const config = getMoneiConfig();
  if (!config) {
    return new Response('MONEI not configured', { status: 503 });
  }

  const rawBody = await request.text();
  const signatureHeader = request.headers.get('monei-signature') || '';

  if (!verifyMoneiWebhookSignature(rawBody, signatureHeader, config.webhookSecret)) {
    return new Response('Invalid MONEI signature', { status: 400 });
  }

  try {
    const payload = JSON.parse(rawBody) as {
      id?: string;
      orderId?: string;
      status?: string;
      amount?: number;
      paymentMethod?: { method?: string };
    };

    console.info('[MONEI webhook]', {
      id: payload.id,
      orderId: payload.orderId,
      status: payload.status,
      amount: payload.amount,
      method: payload.paymentMethod?.method,
    });

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response('Invalid JSON body', { status: 400 });
  }
};
