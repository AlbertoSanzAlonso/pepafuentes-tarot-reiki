import type { APIRoute } from 'astro';
import { SERVICES } from '../../../data/catalog';
import {
  createRedsysPaymentParams,
  generateRedsysOrderId,
  getRedsysConfig,
} from '../../../lib/redsys';

export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const serviceId = typeof body?.serviceId === 'string' ? body.serviceId : '';
    const modality = body?.modality === 'presencial' ? 'presencial' : 'online';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const date = typeof body?.date === 'string' ? body.date.trim() : '';
    const time = typeof body?.time === 'string' ? body.time.trim() : '';
    const paymentMethod = typeof body?.paymentMethod === 'string' ? body.paymentMethod : 'tarjeta';

    const service = SERVICES.find((s) => s.id === serviceId);
    if (!service || !name) {
      return new Response(
        JSON.stringify({ error: 'Faltan datos obligatorios de la reserva.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const orderId = generateRedsysOrderId();
    const config = getRedsysConfig();

    if (!config) {
      // Fallback when REDSYS_* credentials are not yet configured in environment
      return new Response(
        JSON.stringify({ mode: 'demo', orderId }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const origin =
      import.meta.env.PUBLIC_SITE_URL ||
      process.env.PUBLIC_SITE_URL ||
      url.origin;
    const base = origin.replace(/\/$/, '');
    const scheduleSuffix = date && time ? ` - ${date} ${time}` : ' - Día y hora por WhatsApp';

    const params = createRedsysPaymentParams(config, {
      amountEur: service.price,
      orderId,
      productDescription: `${service.name} (${modality})${scheduleSuffix}`,
      titular: name,
      merchantUrl: `${base}/api/redsys/notify`,
      urlOk: `${base}/?pago=ok&ref=${encodeURIComponent(orderId)}#reservar`,
      urlKo: `${base}/?pago=ko&ref=${encodeURIComponent(orderId)}#reservar`,
      payMethods: paymentMethod === 'bizum' ? 'z' : 'C',
    });

    return new Response(
      JSON.stringify({
        mode: 'redsys',
        orderId,
        ...params,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'No se pudo iniciar el pago con Redsys.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
