import crypto from 'node:crypto';

export interface MoneiConfig {
  apiKey: string;
  webhookSecret: string;
}

export function getMoneiConfig(): MoneiConfig | null {
  const apiKey = (import.meta.env.MONEI_API_KEY || process.env.MONEI_API_KEY || '').trim();
  if (!apiKey) {
    return null;
  }

  const webhookSecret = (
    import.meta.env.MONEI_WEBHOOK_SECRET ||
    process.env.MONEI_WEBHOOK_SECRET ||
    apiKey
  ).trim();

  return {
    apiKey,
    webhookSecret,
  };
}

export function generateMoneiOrderId(): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `PF-${ts}${rand}`;
}

export interface CreateMoneiPaymentInput {
  amountEur: number;
  orderId: string;
  description: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  callbackUrl: string;
  completeUrl: string;
  cancelUrl: string;
  allowedPaymentMethods?: Array<'bizum' | 'card'>;
}

export interface MoneiPaymentResponse {
  id: string;
  status: string;
  orderId?: string;
  amount?: number;
  nextAction?: {
    type?: string;
    mustRedirect?: boolean;
    redirectUrl?: string;
  };
}

export async function createMoneiPayment(
  config: MoneiConfig,
  input: CreateMoneiPaymentInput,
): Promise<MoneiPaymentResponse> {
  const amountCents = Math.round(input.amountEur * 100);

  const payload: Record<string, unknown> = {
    amount: amountCents,
    currency: 'EUR',
    orderId: input.orderId,
    description: input.description.slice(0, 250),
    callbackUrl: input.callbackUrl,
    completeUrl: input.completeUrl,
    cancelUrl: input.cancelUrl,
    allowedPaymentMethods: input.allowedPaymentMethods ?? ['bizum'],
    customer: {
      name: input.customerName.slice(0, 100),
      ...(input.customerEmail ? { email: input.customerEmail } : {}),
      ...(input.customerPhone ? { phone: input.customerPhone } : {}),
    },
  };

  const res = await fetch('https://api.monei.com/v1/payments', {
    method: 'POST',
    headers: {
      Authorization: config.apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as MoneiPaymentResponse & {
    message?: string;
  };

  if (!res.ok || !data?.id || !data?.nextAction?.redirectUrl) {
    throw new Error(data?.message || `MONEI API error (${res.status})`);
  }

  return data;
}

export async function getMoneiPayment(
  config: MoneiConfig,
  paymentId: string,
): Promise<MoneiPaymentResponse> {
  const res = await fetch(`https://api.monei.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    method: 'GET',
    headers: {
      Authorization: config.apiKey,
      'Content-Type': 'application/json',
    },
  });

  const data = (await res.json().catch(() => ({}))) as MoneiPaymentResponse & {
    message?: string;
  };

  if (!res.ok || !data?.id) {
    throw new Error(data?.message || `MONEI status error (${res.status})`);
  }

  return data;
}

export function verifyMoneiWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  secret: string,
): boolean {
  if (!signatureHeader || !secret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(',').map((part) => {
      const [k, v] = part.split('=');
      return [k?.trim(), v?.trim()];
    }),
  );

  const timestamp = parts.t;
  const receivedSig = parts.v1;
  if (!timestamp || !receivedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedSig, 'hex');
  const receivedBuf = Buffer.from(receivedSig, 'hex');

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
