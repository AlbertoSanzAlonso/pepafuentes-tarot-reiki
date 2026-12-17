import { createHmac, timingSafeEqual } from 'node:crypto';
import { deflateRawSync, inflateRawSync } from 'node:zlib';

export interface ReceiptData {
  ref: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  modality: string;
  price: string;
  payment: string;
  status: string;
  birthdate?: string;
  workshopId?: string;
  date?: string;
}

export function encodeReceiptToken(data: ReceiptData): string {
  const compact = [
    data.ref,
    data.name,
    data.email,
    data.phone,
    data.service,
    data.modality,
    data.price,
    data.payment,
    data.status,
    data.birthdate || '',
    data.workshopId || '',
    data.date || '',
  ];
  return deflateRawSync(Buffer.from(JSON.stringify(compact), 'utf8')).toString('base64url');
}

export function decodeReceiptToken(token: string): ReceiptData | null {
  try {
    const raw = inflateRawSync(Buffer.from(token, 'base64url')).toString('utf8');
    const arr = JSON.parse(raw) as unknown[];
    if (!Array.isArray(arr) || arr.length < 9) return null;
    return {
      ref: String(arr[0] || ''),
      name: String(arr[1] || ''),
      email: String(arr[2] || ''),
      phone: String(arr[3] || ''),
      service: String(arr[4] || ''),
      modality: String(arr[5] || ''),
      price: String(arr[6] || ''),
      payment: String(arr[7] || ''),
      status: String(arr[8] || ''),
      birthdate: arr[9] ? String(arr[9]) : '',
      workshopId: arr[10] ? String(arr[10]) : '',
      date: arr[11] ? String(arr[11]) : '',
    };
  } catch {
    return null;
  }
}

function getBookingSigningSecret(): string {
  return (
    import.meta.env.BOOKING_SECRET ||
    process.env.BOOKING_SECRET ||
    import.meta.env.SMTP_PASS ||
    process.env.SMTP_PASS ||
    import.meta.env.REDSYS_SECRET_KEY ||
    process.env.REDSYS_SECRET_KEY ||
    'pepa-tarot-reiki-booking-secret'
  );
}

/** Signs an encoded booking token with HMAC-SHA256 so appointment links cannot be forged. */
export function signBookingToken(token: string): string {
  return createHmac('sha256', getBookingSigningSecret()).update(token).digest('base64url');
}

/** Verifies an encoded booking token against its HMAC-SHA256 signature. */
export function verifyBookingToken(token: string, signature: string): boolean {
  if (!token || !signature) return false;
  const expected = signBookingToken(token);
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
