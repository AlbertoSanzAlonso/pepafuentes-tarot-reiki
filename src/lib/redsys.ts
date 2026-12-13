import crypto from 'node:crypto';

export type RedsysEnv = 'test' | 'prod';

export interface RedsysConfig {
  env: RedsysEnv;
  merchantCode: string;
  terminal: string;
  secretKey: string;
}

const REDSYS_URLS: Record<RedsysEnv, string> = {
  test: 'https://sis-t.redsys.es:25443/sis/realizarPago',
  prod: 'https://sis.redsys.es/sis/realizarPago',
};

export function getRedsysConfig(): RedsysConfig | null {
  const merchantCode = import.meta.env.REDSYS_MERCHANT_CODE || process.env.REDSYS_MERCHANT_CODE;
  const terminal = import.meta.env.REDSYS_TERMINAL || process.env.REDSYS_TERMINAL;
  const secretKey = import.meta.env.REDSYS_SECRET_KEY || process.env.REDSYS_SECRET_KEY;
  const rawEnv = (import.meta.env.REDSYS_ENV || process.env.REDSYS_ENV || 'test').toLowerCase();

  if (!merchantCode || !terminal || !secretKey) {
    return null;
  }

  return {
    env: rawEnv === 'prod' || rawEnv === 'production' ? 'prod' : 'test',
    merchantCode: merchantCode.trim(),
    terminal: terminal.trim(),
    secretKey: secretKey.trim(),
  };
}

export function getRedsysActionUrl(env: RedsysEnv): string {
  return REDSYS_URLS[env];
}

/**
 * Generates a valid 12-character Redsys Ds_Merchant_Order (4 digits + 8 alphanumeric chars).
 */
export function generateRedsysOrderId(): string {
  const ts = Date.now().toString().slice(-4);
  const rand = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${ts}${rand}`;
}

/**
 * Derives the per-order 3DES-CBC key and signs Ds_MerchantParameters using HMAC-SHA256.
 */
function signOrder(orderId: string, merchantParamsB64: string, secretKeyB64: string): string {
  const keyBuf = Buffer.from(secretKeyB64, 'base64');
  // Redsys requires zero-padding the order ID to a multiple of 8 bytes (16 bytes for <=12 chars)
  const orderPadded = Buffer.alloc(16, 0);
  orderPadded.write(orderId, 0, 'utf8');

  const iv = Buffer.alloc(8, 0);
  const cipher = crypto.createCipheriv('des-ede3-cbc', keyBuf, iv);
  cipher.setAutoPadding(false);
  const derivedKey = Buffer.concat([cipher.update(orderPadded), cipher.final()]);

  return crypto
    .createHmac('sha256', derivedKey)
    .update(merchantParamsB64)
    .digest('base64');
}

function base64UrlToBase64(input: string): string {
  return input.replace(/-/g, '+').replace(/_/g, '/');
}

export interface CreateRedsysPaymentInput {
  amountEur: number;
  orderId: string;
  productDescription: string;
  titular: string;
  merchantUrl: string;
  urlOk: string;
  urlKo: string;
  payMethods?: 'C' | 'z';
}

export function createRedsysPaymentParams(
  config: RedsysConfig,
  input: CreateRedsysPaymentInput,
) {
  const amountCents = Math.round(input.amountEur * 100);

  const payload = {
    DS_MERCHANT_AMOUNT: String(amountCents),
    DS_MERCHANT_ORDER: input.orderId,
    DS_MERCHANT_MERCHANTCODE: config.merchantCode,
    DS_MERCHANT_CURRENCY: '978', // EUR
    DS_MERCHANT_TRANSACTIONTYPE: '0', // Autorización
    DS_MERCHANT_TERMINAL: config.terminal,
    DS_MERCHANT_MERCHANTURL: input.merchantUrl,
    DS_MERCHANT_URLOK: input.urlOk,
    DS_MERCHANT_URLKO: input.urlKo,
    DS_MERCHANT_PAYMETHODS: input.payMethods ?? 'C', // 'C' = Tarjeta, 'z' = Bizum
    DS_MERCHANT_PRODUCTDESCRIPTION: input.productDescription.slice(0, 125),
    DS_MERCHANT_TITULAR: input.titular.slice(0, 60),
  };

  const merchantParameters = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
  const signature = signOrder(input.orderId, merchantParameters, config.secretKey);

  return {
    actionUrl: getRedsysActionUrl(config.env),
    Ds_SignatureVersion: 'HMAC_SHA256_V1',
    Ds_MerchantParameters: merchantParameters,
    Ds_Signature: signature,
  };
}

export interface VerifiedRedsysNotification {
  valid: boolean;
  authorized: boolean;
  orderId?: string;
  responseCode?: number;
  amountCents?: number;
  raw?: Record<string, string>;
}

export function verifyRedsysNotification(
  config: RedsysConfig,
  merchantParametersB64: string,
  receivedSignature: string,
): VerifiedRedsysNotification {
  try {
    const decodedJson = Buffer.from(merchantParametersB64, 'base64').toString('utf8');
    const data = JSON.parse(decodedJson) as Record<string, string>;
    const orderId = data.Ds_Order || data.DS_ORDER;
    if (!orderId) return { valid: false, authorized: false };

    const expectedSig = signOrder(orderId, merchantParametersB64, config.secretKey);
    const expectedBuf = Buffer.from(base64UrlToBase64(expectedSig), 'base64');
    const receivedBuf = Buffer.from(base64UrlToBase64(receivedSignature), 'base64');

    if (
      expectedBuf.length !== receivedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, receivedBuf)
    ) {
      return { valid: false, authorized: false, orderId };
    }

    const responseCode = Number.parseInt(data.Ds_Response || data.DS_RESPONSE || '-1', 10);
    const authorized = Number.isFinite(responseCode) && responseCode >= 0 && responseCode <= 99;
    const amountCents = Number.parseInt(data.Ds_Amount || data.DS_AMOUNT || '0', 10);

    return {
      valid: true,
      authorized,
      orderId,
      responseCode,
      amountCents,
      raw: data,
    };
  } catch {
    return { valid: false, authorized: false };
  }
}
