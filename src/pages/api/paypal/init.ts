import type { APIRoute } from 'astro';
import { SERVICES, WORKSHOPS_2027 } from '../../../data/catalog';
import { resolveSiteOrigin } from '../../../lib/bookingEmail';
import { getEffectivePriceEur } from '../../../lib/geoPricing';
import {
  createPayPalOrder,
  generatePayPalOrderId,
  getPayPalConfig,
} from '../../../lib/paypal';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const serviceId = typeof body?.serviceId === 'string' ? body.serviceId : '';
    const modality = body?.modality === 'presencial' ? 'presencial' : 'online';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const isInternational = Boolean(body?.isInternational);

    const service = SERVICES.find((s) => s.id === serviceId);
    const workshop =
      !service && serviceId.startsWith('taller-')
        ? WORKSHOPS_2027.find((w) => `taller-${w.id}` === serviceId)
        : undefined;

    if ((!service && !workshop) || !name) {
      return new Response(
        JSON.stringify({ error: 'Faltan datos obligatorios de la reserva.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const amountEur = service
      ? getEffectivePriceEur(service.id, service.price, isInternational, modality)
      : workshop!.earlySpotsLeft > 0
        ? workshop!.priceEarly
        : workshop!.priceRegular;

    const itemName = service
      ? `${service.name} (${modality})`
      : `Taller ${workshop!.title} (${workshop!.dateDisplay})`;

    const orderId = generatePayPalOrderId();
    const config = getPayPalConfig();

    if (!config) {
      return new Response(
        JSON.stringify({ mode: 'paypalme', orderId }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const base = resolveSiteOrigin(request);

    const order = await createPayPalOrder(config, {
      amountEur,
      orderId,
      description: `${itemName} - ${name}`,
      customerEmail: email || undefined,
      returnUrl: `${base}/?pago=ok&provider=paypal&ref=${encodeURIComponent(orderId)}`,
      cancelUrl: `${base}/?pago=ko&provider=paypal&ref=${encodeURIComponent(orderId)}`,
    });

    return new Response(
      JSON.stringify({
        mode: 'paypal',
        orderId,
        paypalOrderId: order.id,
        approveUrl: order.approveUrl,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'No se pudo iniciar el pago con PayPal.';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
