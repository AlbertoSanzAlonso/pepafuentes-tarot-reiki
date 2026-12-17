import type { APIRoute } from 'astro';
import { getMoneiConfig, getMoneiPayment } from '../../../lib/monei';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const paymentId = url.searchParams.get('id')?.trim() || '';
  if (!paymentId) {
    return new Response(
      JSON.stringify({ error: 'Falta el parámetro id del pago.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const config = getMoneiConfig();
  if (!config) {
    return new Response(
      JSON.stringify({ error: 'MONEI no está configurado.' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  try {
    const payment = await getMoneiPayment(config, paymentId);
    return new Response(
      JSON.stringify({
        id: payment.id,
        status: payment.status,
        orderId: payment.orderId,
        amount: payment.amount,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'No se pudo consultar el estado del pago.';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
