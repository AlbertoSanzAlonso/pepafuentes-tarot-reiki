import type { APIRoute } from 'astro';
import { capturePayPalOrder, getPayPalConfig } from '../../../lib/paypal';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const paypalOrderId =
      typeof body?.orderId === 'string' ? body.orderId.trim() : '';

    if (!paypalOrderId) {
      return new Response(
        JSON.stringify({ error: 'Falta el identificador de la orden de PayPal.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const config = getPayPalConfig();
    if (!config) {
      return new Response(
        JSON.stringify({ error: 'PayPal Business no está configurado.' }),
        { status: 503, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const result = await capturePayPalOrder(config, paypalOrderId);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'No se pudo capturar el pago de PayPal.';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
