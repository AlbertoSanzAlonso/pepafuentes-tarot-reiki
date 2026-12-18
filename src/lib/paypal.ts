import crypto from 'node:crypto';

export type PayPalEnv = 'live' | 'sandbox';

export interface PayPalConfig {
  env: PayPalEnv;
  clientId: string;
  clientSecret: string;
}

const PAYPAL_API_BASE: Record<PayPalEnv, string> = {
  live: 'https://api-m.paypal.com',
  sandbox: 'https://api-m.sandbox.paypal.com',
};

export function getPayPalConfig(): PayPalConfig | null {
  const clientId = (
    import.meta.env.PAYPAL_CLIENT_ID ||
    process.env.PAYPAL_CLIENT_ID ||
    ''
  ).trim();
  const clientSecret = (
    import.meta.env.PAYPAL_CLIENT_SECRET ||
    process.env.PAYPAL_CLIENT_SECRET ||
    ''
  ).trim();
  const rawEnv = (
    import.meta.env.PAYPAL_ENV ||
    process.env.PAYPAL_ENV ||
    'live'
  )
    .trim()
    .toLowerCase();

  if (!clientId || !clientSecret || clientId === clientSecret) {
    return null;
  }

  return {
    env: rawEnv === 'sandbox' || rawEnv === 'test' ? 'sandbox' : 'live',
    clientId,
    clientSecret,
  };
}

export function generatePayPalOrderId(): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `PP-${ts}${rand}`;
}

async function getPayPalAccessToken(config: PayPalConfig): Promise<string> {
  const baseUrl = PAYPAL_API_BASE[config.env];
  const auth = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');

  const res = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || `PayPal OAuth error (${res.status})`);
  }

  return data.access_token;
}

export interface CreatePayPalOrderInput {
  amountEur: number;
  orderId: string;
  description: string;
  customerEmail?: string;
  returnUrl: string;
  cancelUrl: string;
}

export interface PayPalCreateOrderResult {
  id: string;
  status: string;
  approveUrl: string;
}

export async function createPayPalOrder(
  config: PayPalConfig,
  input: CreatePayPalOrderInput,
): Promise<PayPalCreateOrderResult> {
  const token = await getPayPalAccessToken(config);
  const baseUrl = PAYPAL_API_BASE[config.env];
  const validEmail =
    input.customerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.customerEmail)
      ? input.customerEmail.slice(0, 254)
      : undefined;

  const payload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: input.orderId,
        custom_id: input.orderId,
        description: input.description.slice(0, 127),
        amount: {
          currency_code: 'EUR',
          value: input.amountEur.toFixed(2),
        },
      },
    ],
    payment_source: {
      paypal: {
        ...(validEmail ? { email_address: validEmail } : {}),
        experience_context: {
          brand_name: 'Pepa Fuentes · Tarot y Reiki',
          locale: 'es-ES',
          landing_page: 'LOGIN',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          return_url: input.returnUrl,
          cancel_url: input.cancelUrl,
        },
      },
    },
  };

  const res = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'PayPal-Request-Id': input.orderId,
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json()) as {
    id?: string;
    status?: string;
    message?: string;
    links?: Array<{ rel?: string; href?: string }>;
  };

  if (!res.ok || !data.id) {
    throw new Error(data.message || `PayPal create order error (${res.status})`);
  }

  const approveLink =
    data.links?.find((l) => l.rel === 'payer-action')?.href ||
    data.links?.find((l) => l.rel === 'approve')?.href ||
    '';

  if (!approveLink) {
    throw new Error('PayPal no devolvió URL de aprobación.');
  }

  return {
    id: data.id,
    status: data.status || 'PAYER_ACTION_REQUIRED',
    approveUrl: approveLink,
  };
}

export interface PayPalCaptureResult {
  id: string;
  status: string;
  orderId?: string;
  captureId?: string;
}

export async function capturePayPalOrder(
  config: PayPalConfig,
  paypalOrderId: string,
): Promise<PayPalCaptureResult> {
  const token = await getPayPalAccessToken(config);
  const baseUrl = PAYPAL_API_BASE[config.env];

  const res = await fetch(
    `${baseUrl}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    },
  );

  const data = (await res.json()) as {
    id?: string;
    status?: string;
    message?: string;
    details?: Array<{ issue?: string }>;
    purchase_units?: Array<{
      reference_id?: string;
      payments?: { captures?: Array<{ id?: string; status?: string }> };
    }>;
  };

  if (
    !res.ok &&
    data.details?.some((d) => d.issue === 'ORDER_ALREADY_CAPTURED')
  ) {
    const getRes = await fetch(
      `${baseUrl}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const existing = (await getRes.json()) as typeof data;
    if (getRes.ok && existing.id) {
      return {
        id: existing.id,
        status: existing.status || 'COMPLETED',
        orderId: existing.purchase_units?.[0]?.reference_id,
        captureId: existing.purchase_units?.[0]?.payments?.captures?.[0]?.id,
      };
    }
  }

  if (!res.ok || !data.id) {
    throw new Error(data.message || `PayPal capture error (${res.status})`);
  }

  return {
    id: data.id,
    status: data.status || 'UNKNOWN',
    orderId: data.purchase_units?.[0]?.reference_id,
    captureId: data.purchase_units?.[0]?.payments?.captures?.[0]?.id,
  };
}
