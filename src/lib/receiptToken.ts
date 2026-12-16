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
