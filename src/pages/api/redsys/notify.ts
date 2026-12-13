import type { APIRoute } from 'astro';
import { getRedsysConfig, verifyRedsysNotification } from '../../../lib/redsys';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const config = getRedsysConfig();
  if (!config) {
    return new Response('Redsys not configured', { status: 503 });
  }

  let merchantParams = '';
  let signature = '';

  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
    const form = await request.formData();
    merchantParams = String(form.get('Ds_MerchantParameters') || '');
    signature = String(form.get('Ds_Signature') || '');
  } else {
    const body = await request.json().catch(() => ({}));
    merchantParams = String(body?.Ds_MerchantParameters || '');
    signature = String(body?.Ds_Signature || '');
  }

  if (!merchantParams || !signature) {
    return new Response('Missing Redsys parameters', { status: 400 });
  }

  const result = verifyRedsysNotification(config, merchantParams, signature);
  if (!result.valid) {
    return new Response('Invalid signature', { status: 400 });
  }

  console.info('[Redsys notify]', {
    orderId: result.orderId,
    authorized: result.authorized,
    responseCode: result.responseCode,
    amountCents: result.amountCents,
  });

  return new Response('OK', { status: 200 });
};
