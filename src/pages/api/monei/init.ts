import type { APIRoute } from 'astro';
import { SERVICES, WORKSHOPS_2027 } from '../../../data/catalog';
import {
  createMoneiPayment,
  generateMoneiOrderId,
  getMoneiConfig,
} from '../../../lib/monei';

export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const serviceId = typeof body?.serviceId === 'string' ? body.serviceId : '';
    const modality = body?.modality === 'presencial' ? 'presencial' : 'online';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const paymentMethod = body?.paymentMethod === 'tarjeta' ? 'card' : 'bizum';

    const service = SERVICES.find((s) => s.id === serviceId);
    const workshop = !service && serviceId.startsWith('taller-')
      ? WORKSHOPS_2027.find((w) => `taller-${w.id}` === serviceId)
      : undefined;

    if ((!service && !workshop) || !name) {
      return new Response(
        JSON.stringify({ error: 'Faltan datos obligatorios de la reserva.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const amountEur = service
      ? service.price
      : workshop!.earlySpotsLeft > 0
        ? workshop!.priceEarly
        : workshop!.priceRegular;

    const itemName = service
      ? `${service.name} (${modality})`
      : `Taller ${workshop!.title} (${workshop!.dateDisplay})`;

    const orderId = generateMoneiOrderId();
    const config = getMoneiConfig();

    if (!config) {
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

    const payment = await createMoneiPayment(config, {
      amountEur,
      orderId,
      description: `${itemName} - Día y hora por WhatsApp`,
      customerName: name,
      customerEmail: email || undefined,
      customerPhone: phone || undefined,
      callbackUrl: `${base}/api/monei/webhook`,
      completeUrl: `${base}/?pago=ok&provider=monei&ref=${encodeURIComponent(orderId)}#reservar-formulario`,
      cancelUrl: `${base}/?pago=ko&provider=monei&ref=${encodeURIComponent(orderId)}#reservar-formulario`,
      allowedPaymentMethods: [paymentMethod],
    });

    return new Response(
      JSON.stringify({
        mode: 'monei',
        orderId,
        paymentId: payment.id,
        redirectUrl: payment.nextAction!.redirectUrl,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'No se pudo iniciar el pago con MONEI.';
    console.error('[MONEI init]', message);
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
