import Stripe from 'stripe';
import { S as SERVICES } from '../../chunks/catalog_C_ialJju.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const POST = async ({ request }) => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || secretKey.startsWith("sk_test_tu_clave")) {
    return new Response(
      JSON.stringify({
        error: "Falta configurar STRIPE_SECRET_KEY en el archivo .env del servidor."
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
  try {
    const body = await request.json();
    const { serviceId, modality, date, time, name, email, phone, birthDate } = body;
    const service = SERVICES.find((s) => s.id === serviceId);
    if (!service) {
      return new Response(JSON.stringify({ error: "Servicio no válido." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const stripe = new Stripe(secretKey);
    const siteUrl = undefined                                || process.env.PUBLIC_SITE_URL || new URL(request.url).origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: service.name,
              description: `${modality === "online" ? "Online (Zoom/Videollamada)" : "Presencial (Alhaurín de la Torre)"} · ${date} a las ${time}`
            },
            unit_amount: Math.round(service.price * 100)
          },
          quantity: 1
        }
      ],
      metadata: {
        serviceId: service.id,
        serviceName: service.name,
        modality,
        date,
        time,
        clientName: name,
        clientPhone: phone,
        birthDate: birthDate || ""
      },
      success_url: `${siteUrl}/?pago=exito&session_id={CHECKOUT_SESSION_ID}#reservar`,
      cancel_url: `${siteUrl}/?pago=cancelado#reservar`
    });
    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error al iniciar el pago con Stripe.";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
