import { e as createComponent, r as renderTemplate, k as renderScript, l as renderSlot, n as renderHead, g as addAttribute, h as createAstro, m as maybeRenderHead, o as renderComponent, p as Fragment } from '../chunks/astro/server_CtUFC_y8.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$2 = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Pepa Fuentes \xB7 Tarot y Reiki | Consultas Online, Presenciales y Talleres",
    description = "Una identidad que une la sabidur\xEDa del Tarot con la energ\xEDa sanadora del Reiki. Reserva tu consulta online o presencial en Alhaur\xEDn de la Torre y descubre los talleres 2027."
  } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', '</title><meta name="description"', `><link rel="icon" type="image/png" href="/images/logo-pepa-fuentes.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"><script>
      if (!window.location.hash) {
        if ('scrollRestoration' in history) {
          history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
      }
    <\/script>`, `</head> <body class="min-h-screen flex flex-col bg-crema paper-texture text-verde antialiased selection:bg-dorado/30 selection:text-verde"> <!-- Header --> <header id="main-header" class="sticky top-0 z-40 bg-verde/95 backdrop-blur-md border-b border-dorado/25 shadow-sm transition-all duration-300"> <div class="absolute inset-0 overflow-hidden pointer-events-none"> <img src="/images/watermarks/watermark-4.jpeg" alt="" aria-hidden="true" class="w-full h-full object-cover opacity-[0.12] mix-blend-luminosity select-none"> </div> <div class="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-2 relative z-10"> <a href="#inicio" class="flex items-center gap-2 sm:gap-3 group min-w-0"> <img src="/images/logo-pepa-fuentes.png" alt="Pepa Fuentes Tarot y Reiki" class="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"> <img src="/images/letras-pepa-fuentes.png" alt="Pepa Fuentes - Tarot y Reiki" class="h-8 sm:h-9 w-auto object-contain block"> </a> <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-crema/90"> <a href="#servicios" class="nav-link-glow hover:text-dorado transition-colors duration-300">Servicios</a> <a href="#reservar" class="nav-link-glow hover:text-dorado transition-colors duration-300">Reservar</a> <a href="#talleres" class="nav-link-glow hover:text-dorado transition-colors duration-300">Talleres 2027</a> <a href="#sobre-mi" class="nav-link-glow hover:text-dorado transition-colors duration-300">Sobre m\xED</a> <a href="#faq" class="nav-link-glow hover:text-dorado transition-colors duration-300">Preguntas</a> </nav> <div class="flex items-center gap-2 shrink-0"> <a href="#reservar" class="inline-flex items-center gap-2 bg-dorado hover:bg-dorado-light text-verde text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 ease-out shadow-sm hover:shadow-md hover:-translate-y-0.5">
Reservar<span class="hidden sm:inline"> cita</span> </a> <button id="mobile-menu-btn" type="button" aria-label="Abrir men\xFA" aria-expanded="false" class="md:hidden p-2 rounded-lg text-crema hover:bg-crema/10 transition-colors duration-300 cursor-pointer"> <span class="w-6 h-5 flex flex-col justify-between items-center py-0.5"> <span id="burger-top" class="block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-out origin-center"></span> <span id="burger-mid" class="block w-6 h-0.5 bg-current rounded-full transition-all duration-200 ease-out"></span> <span id="burger-bot" class="block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-out origin-center"></span> </span> </button> </div> </div> <!-- Mobile Navigation Drawer (overlay) --> <nav id="mobile-menu" class="mobile-drawer md:hidden absolute top-full left-0 right-0 bg-verde-dark/98 backdrop-blur-md shadow-2xl z-30"> <div class="mobile-drawer-inner"> <div class="px-4 py-4 space-y-1 text-sm font-medium text-crema/90 border-t border-b border-dorado/25"> <a href="#servicios" class="mobile-nav-link group flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-crema/10 hover:text-dorado hover:translate-x-1.5 transition-all duration-300"> <svg class="w-5 h-5 text-dorado shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"> <path d="M4 16 Q16 7 28 16 Q16 25 4 16 Z"></path> <circle cx="16" cy="16" r="4"></circle> <circle cx="16" cy="16" r="1.5" fill="currentColor"></circle> </svg> <span>Servicios</span> </a> <a href="#reservar" class="mobile-nav-link group flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-crema/10 hover:text-dorado hover:translate-x-1.5 transition-all duration-300"> <svg class="w-5 h-5 text-dorado shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"> <path d="M16 2 L17.8 12.2 L26 6 L19.8 14.2 L30 16 L19.8 17.8 L26 26 L17.8 19.8 L16 30 L14.2 19.8 L6 26 L12.2 17.8 L2 16 L12.2 14.2 L6 6 L14.2 12.2 Z"></path> </svg> <span>Reservar</span> </a> <a href="#talleres" class="mobile-nav-link group flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-crema/10 hover:text-dorado hover:translate-x-1.5 transition-all duration-300"> <span class="w-5 h-5 bg-dorado shrink-0 transition-transform duration-300 group-hover:scale-110" style="-webkit-mask-image: url('/images/luna.png'); mask-image: url('/images/luna.png'); -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; -webkit-mask-position: center; mask-position: center;" aria-hidden="true"></span> <span>Talleres 2027</span> </a> <a href="#sobre-mi" class="mobile-nav-link group flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-crema/10 hover:text-dorado hover:translate-x-1.5 transition-all duration-300"> <span class="w-5 h-5 bg-dorado shrink-0 transition-transform duration-300 group-hover:scale-110" style="-webkit-mask-image: url('/images/arbol-vida.png'); mask-image: url('/images/arbol-vida.png'); -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; -webkit-mask-position: center; mask-position: center;" aria-hidden="true"></span> <span>Sobre m\xED</span> </a> <a href="#faq" class="mobile-nav-link group flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-crema/10 hover:text-dorado hover:translate-x-1.5 transition-all duration-300"> <span class="w-5 h-5 flex items-center justify-center text-dorado text-base shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">\u2726</span> <span>Preguntas frecuentes</span> </a> </div> </div> </nav> </header> <main class="flex-1"> `, ' </main> <!-- Footer --> <footer class="relative overflow-hidden bg-verde text-crema pt-16 pb-10 border-t-4 border-dorado"> <img src="/images/watermarks/watermark-4.jpeg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-luminosity pointer-events-none select-none"> <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10"> <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-crema/15"> <div class="flex flex-col items-start gap-4"> <div class="flex items-center gap-3"> <img src="/images/logo-pepa-fuentes.png" alt="Pepa Fuentes Tarot y Reiki" class="w-14 h-14 rounded-full object-contain"> <div> <p class="font-serif text-2xl font-semibold text-crema leading-none">Pepa Fuentes</p> <p class="text-[11px] tracking-[0.2em] uppercase text-dorado mt-1">Tarot y Reiki</p> </div> </div> <p class="text-sm text-crema/75 leading-relaxed max-w-sm">\nUna identidad que une la sabidur\xEDa del Tarot con la energ\xEDa sanadora del Reiki, transmitiendo confianza, equilibrio y bienestar.\n</p> <div class="flex flex-wrap items-center gap-4"> <a href="https://www.instagram.com/pepafuentes_tarotyreiki/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram: @pepafuentes_tarotyreiki" class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dorado/30 text-dorado hover:text-dorado-light hover:border-dorado transition-colors"> <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect> <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path> <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line> </svg> </a> <a href="https://www.facebook.com/p/Pepa-Fuentes-Tarot-y-Reiki-61591848389953/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dorado/30 text-dorado hover:text-dorado-light hover:border-dorado transition-colors"> <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path> </svg> </a> <a href="mailto:hola@pepafuentes.es" aria-label="Email" title="Email: hola@pepafuentes.es" class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dorado/30 text-dorado hover:text-dorado-light hover:border-dorado transition-colors"> <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <rect width="20" height="16" x="2" y="4" rx="2"></rect> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path> </svg> </a> </div> </div> <div> <h3 class="font-serif text-xl font-semibold text-dorado mb-4">Horario y Ubicaci\xF3n</h3> <ul class="space-y-2 text-sm text-crema/80"> <li><strong class="text-crema">Lunes a Viernes:</strong> 9:00 \u2013 14:00 y 17:00 \u2013 21:00</li> <li><strong class="text-crema">S\xE1bados:</strong> 10:00 \u2013 14:00</li> <li class="pt-2"><strong class="text-crema">Sesiones presenciales:</strong> Cuesta del Palmar, Sol Andalus\xED, 29130 Alhaur\xEDn de la Torre, M\xE1laga</li> <li><strong class="text-crema">Talleres 2027:</strong> Viveros de Empresas, Sala 9 \xB7 C. Isaac Alb\xE9niz, 1</li> </ul> </div> <div> <h3 class="font-serif text-xl font-semibold text-dorado mb-4">Pagos y Cancelaciones</h3> <p class="text-sm text-crema/80 mb-3">\nPagos seguros en el mismo paso de la reserva mediante <strong class="text-crema">Bizum</strong>, <strong class="text-crema">PayPal</strong> y <strong class="text-crema">Tarjeta (Redsys TPV)</strong>.\n</p> <p class="text-xs text-crema/65 leading-relaxed">\nCambio de d\xEDa gratuito hasta 24 horas antes. Con menos de 24 horas, o si no te presentas, no se devuelve el importe.\n</p> </div> </div> <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-crema/60"> <p>\xA9 ', ' Pepa Fuentes \xB7 Tarot y Reiki. Todos los derechos reservados.</p> <div class="flex items-center gap-4"> <a href="#servicios" class="hover:text-dorado transition-colors">Servicios</a> <a href="#talleres" class="hover:text-dorado transition-colors">Talleres 2027</a> <a href="#faq" class="hover:text-dorado transition-colors">FAQ</a> </div> </div> </div> </footer> <!-- Floating WhatsApp Button --> <a href="https://wa.me/34663885683?text=Hola%20Pepa%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20una%20sesi%C3%B3n" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp" class="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-verde text-dorado border-2 border-dorado shadow-xl hover:scale-110 transition-transform flex items-center justify-center"> <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"> <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375h.578c.188 0 .438-.063.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.5.125.688-.078.188-.219.797-.938 1.016-1.25.203-.313.422-.266.703-.156.281.094 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"></path> </svg> </a> <!-- Cookie Notice Banner --> <div id="cookie-banner" class="hidden fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-verde-dark/95 backdrop-blur-md text-crema border border-dorado/40 rounded-2xl p-5 shadow-2xl overflow-hidden"> <div class="absolute inset-0 overflow-hidden pointer-events-none"> <img src="/images/watermarks/watermark-4.jpeg" alt="" aria-hidden="true" class="w-full h-full object-cover opacity-[0.12] mix-blend-luminosity select-none"> </div> <div class="relative z-10"> <p class="text-xs sm:text-sm text-crema/90 leading-relaxed mb-4">\nUtilizamos cookies t\xE9cnicas necesarias para el funcionamiento de la web y recordar tus preferencias de reserva.\n</p> <div class="flex items-center justify-end gap-3"> <button id="cookie-reject" type="button" class="px-4 py-2 rounded-full text-xs font-semibold text-crema/80 hover:text-crema border border-crema/25 hover:border-crema/50 transition-colors cursor-pointer">\nRechazar\n</button> <button id="cookie-accept" type="button" class="px-5 py-2 rounded-full text-xs font-bold bg-dorado hover:bg-dorado-light text-verde transition-colors cursor-pointer">\nAceptar\n</button> </div> </div> </div> ', " </body> </html>"])), title, addAttribute(description, "content"), renderHead(), renderSlot($$result, $$slots["default"]), (/* @__PURE__ */ new Date()).getFullYear(), renderScript($$result, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts"));
}, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro", void 0);

const $$TarotOracle = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="relative py-20 bg-crema-dark/40 border-b border-cobre/15 overflow-hidden"> <div class="max-w-5xl mx-auto px-4 sm:px-6 relative z-10"> <div class="text-center max-w-2xl mx-auto mb-12 reveal"> <span class="text-xs font-semibold tracking-[0.24em] uppercase text-cobre">
Un instante de pausa
</span> <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-verde mt-2 mb-3">
Escucha tu mensaje de hoy
</h2> <p class="text-sm sm:text-base text-verde/80">
Respira hondo, piensa en lo que necesitas aclarar y elige una de las tres cartas. El tarot no se domina: se escucha.
</p> </div> <!-- Desktop 3-Column 3D Flip Cards --> <div class="hidden sm:grid sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto reveal" id="oracle-cards"> ${[0, 1, 2].map((index) => renderTemplate`<div class="tarot-scene h-80 sm:h-96"> <button type="button"${addAttribute(index, "data-card-index")}${addAttribute(`Elegir carta ${index + 1}`, "aria-label")} class="oracle-card-btn tarot-card-inner w-full h-full text-left cursor-pointer group focus:outline-none"> <!-- Front (Back of Tarot Card) --> <div class="tarot-face rounded-2xl bg-verde border-2 border-dorado/70 p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl flex flex-col"> <div class="w-full h-full rounded-xl border border-dorado/40 relative flex flex-col items-center justify-between py-6 px-4 bg-gradient-to-b from-verde-light/40 via-verde to-verde-dark/80"> <!-- Corner ornaments --> <span class="absolute top-2 left-2 w-3 h-3 border-t border-l border-dorado/70"></span> <span class="absolute top-2 right-2 w-3 h-3 border-t border-r border-dorado/70"></span> <span class="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-dorado/70"></span> <span class="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-dorado/70"></span> <span class="text-[10px] tracking-[0.3em] uppercase text-dorado/80 font-semibold"> ${index === 0 ? "I" : index === 1 ? "II" : "III"} </span> <div class="flex flex-col items-center gap-4"> <img src="/images/logo-pepa-fuentes.png" alt="" aria-hidden="true" class="w-24 h-24 rounded-full object-contain opacity-90 group-hover:scale-105 transition-transform duration-500"> <span class="font-serif italic text-crema/85 text-sm">Pulsa para revelar</span> </div> <span class="text-dorado/70 text-xs">✦</span> </div> </div> <!-- Back (Revealed Message) --> <div class="tarot-face tarot-face-back rounded-2xl bg-crema border-2 border-dorado p-3 shadow-2xl flex flex-col"> <div class="w-full h-full rounded-xl border border-cobre/30 relative flex flex-col items-center justify-between py-6 px-5 text-center card-texture"> <span class="absolute top-2 left-2 w-3 h-3 border-t border-l border-cobre/60"></span> <span class="absolute top-2 right-2 w-3 h-3 border-t border-r border-cobre/60"></span> <span class="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-cobre/60"></span> <span class="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-cobre/60"></span> <span class="oracle-roman text-[11px] font-bold tracking-[0.25em] uppercase text-cobre">
XVII
</span> <div class="space-y-3 my-auto"> <h3 class="oracle-title font-serif text-2xl sm:text-3xl font-semibold text-verde">
La Estrella
</h3> <div class="w-10 h-px bg-dorado mx-auto"></div> <p class="oracle-message text-xs sm:text-sm text-verde/85 leading-relaxed">
Mensaje de la carta.
</p> </div> <span class="oracle-keyword text-[10px] tracking-[0.22em] uppercase text-cobre font-semibold">
Claridad · Calma
</span> </div> </div> </button> </div>`)} </div> <!-- Mobile Stacked Deck (FAQ-style) --> <div class="sm:hidden reveal pt-2 max-w-md mx-auto" id="oracle-mobile-deck"> ${[0, 1, 2].map((index) => renderTemplate`<div class="faq-card group bg-verde rounded-2xl p-1.5 border border-dorado/70 shadow-[0_-8px_22px_-8px_rgba(15,53,33,0.32)] transition-all duration-300"> <div class="rounded-xl border border-dorado/35 bg-gradient-to-r from-verde-light/35 via-verde to-verde-dark/80 relative overflow-hidden"> <span class="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-dorado/70 pointer-events-none"></span> <span class="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-dorado/70 pointer-events-none"></span> <button type="button"${addAttribute(index, "data-card-index")}${addAttribute(`Elegir carta ${index + 1}`, "aria-label")} class="oracle-mobile-card-btn w-full flex items-center justify-between gap-4 px-5 pt-5 pb-7 text-left cursor-pointer"> <span class="flex items-center gap-3.5"> <span class="text-xs font-sans font-bold tracking-[0.2em] text-dorado"> ${index === 0 ? "I" : index === 1 ? "II" : "III"} </span> <img src="/images/logo-pepa-fuentes.png" alt="" aria-hidden="true" class="w-9 h-9 rounded-full object-contain opacity-90 shrink-0"> <span class="font-serif italic text-xl text-crema group-hover:text-dorado transition-colors">
Carta ${index === 0 ? "I" : index === 1 ? "II" : "III"} · Pulsa para revelar
</span> </span> <span class="text-dorado text-lg shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">✦</span> </button> </div> </div>`)} </div> <!-- Action Bar after revealing --> <div id="oracle-actions" class="hidden mt-10 text-center space-y-4"> <p class="font-serif italic text-lg text-verde/90">
¿Resuena contigo este mensaje? Podemos profundizar juntas en tu momento actual.
</p> <div class="flex flex-wrap items-center justify-center gap-4"> <a href="#reservar" class="inline-flex items-center gap-2 bg-verde hover:bg-verde-light text-crema text-sm font-semibold px-7 py-3 rounded-full transition-all shadow-md hover:shadow-lg">
Reservar lectura de Tarot
</a> <button id="oracle-reset" type="button" class="inline-flex items-center gap-2 border border-cobre/40 hover:border-verde text-verde text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer">
Barajar de nuevo
</button> </div> </div> </div> </section> <!-- Extracted Oracle Card Modal (Mobile) --> <div id="oracle-modal" role="dialog" aria-modal="true" aria-labelledby="oracle-modal-title" class="faq-modal fixed inset-0 z-50 bg-verde-dark/75 backdrop-blur-sm flex items-center justify-center p-4"> <div class="faq-modal-card w-full max-w-md bg-crema rounded-3xl p-2.5 border-2 border-dorado shadow-2xl"> <div class="rounded-[20px] border border-cobre/30 card-texture p-7 relative text-center"> <span class="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-dorado/80 pointer-events-none"></span> <span class="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-dorado/80 pointer-events-none"></span> <div class="flex items-center justify-between mb-5"> <span id="oracle-modal-roman" class="text-xs font-bold tracking-[0.25em] uppercase text-cobre">XVII</span> <button id="oracle-modal-close" type="button" aria-label="Cerrar carta" class="w-8 h-8 rounded-full border border-cobre/25 hover:border-verde text-verde/70 hover:text-verde flex items-center justify-center transition-colors cursor-pointer">
✕
</button> </div> <h3 id="oracle-modal-title" class="font-serif text-3xl font-semibold text-verde mb-3"></h3> <div class="w-12 h-px bg-dorado mx-auto mb-4"></div> <p id="oracle-modal-message" class="text-sm text-verde/85 leading-relaxed mb-5"></p> <span id="oracle-modal-keyword" class="inline-block text-[11px] tracking-[0.22em] uppercase text-cobre font-semibold mb-6"></span> <div class="pt-4 border-t border-cobre/15 flex flex-col gap-2.5"> <a id="oracle-modal-book" href="#reservar" class="inline-flex items-center justify-center bg-verde hover:bg-verde-light text-crema text-xs font-semibold px-6 py-3 rounded-full transition-colors shadow-sm">
Reservar lectura de Tarot
</a> <button id="oracle-modal-reset" type="button" class="inline-flex items-center justify-center border border-cobre/40 hover:border-verde text-verde text-xs font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer">
Barajar de nuevo
</button> </div> </div> </div> </div> ${renderScript($$result, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro", void 0);

const SERVICES = [
  {
    id: "tarot-60",
    name: "Tarot · Consulta de 1 hora",
    subtitle: "Lectura profunda y acompañamiento",
    durationMinutes: 60,
    price: 50,
    modalities: ["online", "presencial"],
    minAdvanceHoursOnline: 4,
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: true,
    badge: "Más solicitada",
    description: "Una sesión completa para escuchar lo que las cartas tienen que decirte. Sin prisas, desde la presencia y el respeto a tu proceso.",
    highlights: [
      "Online (Zoom o videollamada) o Presencial en Alhaurín de la Torre",
      "Necesitamos tu nombre y fecha de nacimiento",
      "Antelación mínima: 4h online · 24h presencial"
    ]
  },
  {
    id: "tarot-30",
    name: "Tarot · Consulta de media hora",
    subtitle: "Claridad para una cuestión concreta",
    durationMinutes: 30,
    price: 30,
    modalities: ["online", "presencial"],
    minAdvanceHoursOnline: 4,
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: true,
    description: "Ideal cuando necesitas orientación sobre un tema específico, tomar una decisión o recibir un mensaje claro en 30 minutos.",
    highlights: [
      "Online (Zoom o videollamada) o Presencial en Alhaurín de la Torre",
      "Necesitamos tu nombre y fecha de nacimiento",
      "Antelación mínima: 4h online · 24h presencial"
    ]
  },
  {
    id: "reiki-75",
    name: "Reiki · Sesión de 75 minutos",
    subtitle: "Sanación energética y equilibrio corporal",
    durationMinutes: 75,
    price: 70,
    modalities: ["presencial"],
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: false,
    badge: "Solo presencial",
    description: "Sesión presencial de 75 minutos para soltar lo que el cuerpo guarda, calmar la mente y restaurar tu energía vital en un espacio seguro.",
    highlights: [
      "Exclusivamente presencial en Alhaurín de la Torre",
      "Duración extendida de 75 minutos",
      "Antelación mínima de 24 horas"
    ]
  }
];
const WORKSHOPS_2027 = [
  {
    id: "manifiesta",
    title: "MANIFIESTA",
    dateISO: "2027-01-23",
    dateDisplay: "Sábado 23 de enero de 2027",
    timeDisplay: "10:00 – 12:30",
    arcana: "El Mago + Chakra Raíz",
    focus: "Yoga + Tarot",
    includes: "Desayuno incluido",
    priceRegular: 45,
    priceEarly: 35,
    earlySpotsTotal: 5,
    earlySpotsLeft: 3
  },
  {
    id: "renacer",
    title: "RENACER",
    dateISO: "2027-02-20",
    dateDisplay: "Sábado 20 de febrero de 2027",
    timeDisplay: "10:00 – 13:00 (provisional)",
    arcana: "La Papisa + Chakra Sacro",
    focus: "Tarot + Reiki + Riman",
    includes: "Sesión de 3 horas",
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 4
  },
  {
    id: "florece",
    title: "FLORECE",
    dateISO: "2027-03-20",
    dateDisplay: "Sábado 20 de marzo de 2027",
    timeDisplay: "10:00 – 12:30",
    arcana: "La Emperatriz + Yoga de Útero",
    focus: "Velas y Olores",
    includes: "Merienda de primavera incluida",
    priceRegular: 55,
    priceEarly: 45,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5
  },
  {
    id: "construyo",
    title: "CONSTRUYO",
    dateISO: "2027-04-24",
    dateDisplay: "Sábado 24 de abril de 2027",
    timeDisplay: "Hora por confirmar (3h 30min)",
    arcana: "El Emperador",
    focus: "Tarot + Scrapbooking + PNL",
    includes: "Merienda y material incluidos",
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
    capacityNote: "Aforo reducido de 8 a 10 personas"
  },
  {
    id: "bendigo",
    title: "BENDIGO",
    dateISO: "2027-05-22",
    dateDisplay: "Sábado 22 de mayo de 2027",
    timeDisplay: "Hora por confirmar (3h)",
    arcana: "El Papa + Honrar al Linaje",
    focus: "Tarot + Cacao Ceremonial",
    includes: "Cacao ceremonial y merienda incluidos",
    priceRegular: 65,
    priceEarly: 55,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5
  },
  {
    id: "me-elijo",
    title: "ME ELIJO",
    dateISO: "2027-06-19",
    dateDisplay: "Sábado 19 de junio de 2027",
    timeDisplay: "Hora por confirmar (3h)",
    arcana: "Los Enamorados",
    focus: "Tarot + Riman + Amor Propio",
    includes: "Ritual Riman y desayuno incluidos",
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5
  }
];
const WORKSHOP_VENUE = {
  name: "Viveros de Empresas, Sala 9",
  address: "C. Isaac Albéniz, 1, 29130 Alhaurín de la Torre, Málaga",
  cycleNote: "Ciclo mensual con entrada libre cada mes: cada taller se puede hacer solo, sin haber venido al anterior, y quien complete el ciclo recibe un regalo especial."
};
const FAQS = [
  {
    q: "¿Puedo cambiar mi cita?",
    a: "Sí, el cambio de día es totalmente gratis hasta 24 horas antes de la sesión. Con menos de 24 horas, o si no te presentas, no se devuelve el importe."
  },
  {
    q: "¿Con cuánta antelación debo reservar?",
    a: "El mínimo es de 24 horas para sesiones presenciales (Tarot presencial y Reiki) y de 4 horas para Tarot online."
  },
  {
    q: "¿Cómo puedo pagar?",
    a: "Puedes pagar cómodamente en el mismo paso de la reserva mediante Bizum, PayPal o tarjeta bancaria (a través de TPV virtual Redsys)."
  },
  {
    q: "¿Qué datos necesito para una consulta de Tarot?",
    a: "Al reservar tu consulta de Tarot te pediremos tu nombre y tu fecha de nacimiento para preparar la lectura."
  },
  {
    q: "¿Dónde son las sesiones presenciales y los talleres?",
    a: "Las sesiones presenciales son en Cuesta del Palmar, Sol Andalusí, 29130 Alhaurín de la Torre (Málaga). Los talleres mensuales 2027 se celebran en Viveros de Empresas, Sala 9, C. Isaac Albéniz, 1, 29130 Alhaurín de la Torre."
  }
];

const CURRENCIES = {
  ARS: { code: "ARS", fallbackRate: 1766.67, roundStep: 100 },
  MXN: { code: "MXN", fallbackRate: 21.33, roundStep: 10 },
  COP: { code: "COP", fallbackRate: 3766.67, roundStep: 100 },
  PEN: { code: "PEN", fallbackRate: 3.73, roundStep: 1 },
  CLP: { code: "CLP", fallbackRate: 1103.33, roundStep: 100 },
  UYU: { code: "UYU", fallbackRate: 44.67, roundStep: 10 },
  USD: { code: "USD", fallbackRate: 1.07, roundStep: 1 }
};
const COUNTRY_MAP = {
  ES: { name: "España" },
  AR: {
    name: "Argentina",
    currencyCode: "ARS",
    taxNotice: "En Argentina, pagar con tarjeta una compra del extranjero lleva impuestos, así que el importe final en pesos puede ser mayor que el equivalente mostrado."
  },
  MX: { name: "México", currencyCode: "MXN" },
  CO: { name: "Colombia", currencyCode: "COP" },
  PE: { name: "Perú", currencyCode: "PEN" },
  CL: { name: "Chile", currencyCode: "CLP" },
  UY: { name: "Uruguay", currencyCode: "UYU" },
  US: { name: "Estados Unidos", currencyCode: "USD" },
  // Other Spanish-speaking countries default to USD approximate equivalent
  EC: { name: "Ecuador", currencyCode: "USD" },
  BO: { name: "Bolivia", currencyCode: "USD" },
  PY: { name: "Paraguay", currencyCode: "USD" },
  VE: { name: "Venezuela", currencyCode: "USD" },
  CR: { name: "Costa Rica", currencyCode: "USD" },
  PA: { name: "Panamá", currencyCode: "USD" },
  DO: { name: "República Dominicana", currencyCode: "USD" },
  GT: { name: "Guatemala", currencyCode: "USD" },
  HN: { name: "Honduras", currencyCode: "USD" },
  SV: { name: "El Salvador", currencyCode: "USD" },
  NI: { name: "Nicaragua", currencyCode: "USD" },
  PR: { name: "Puerto Rico", currencyCode: "USD" }
};
const SELECTABLE_COUNTRIES = [
  { code: "ES", label: "España (EUR)" },
  { code: "AR", label: "Argentina (ARS)" },
  { code: "MX", label: "México (MXN)" },
  { code: "CO", label: "Colombia (COP)" },
  { code: "PE", label: "Perú (PEN)" },
  { code: "CL", label: "Chile (CLP)" },
  { code: "UY", label: "Uruguay (UYU)" },
  { code: "US", label: "Estados Unidos (USD)" }
];
function resolveCountryPricing(rawCountryCode) {
  const normalized = (rawCountryCode).trim().toUpperCase();
  const isSpain = normalized === "ES";
  const entry = COUNTRY_MAP[normalized];
  if (isSpain) {
    return {
      countryCode: "ES",
      countryName: "España",
      isSpain: true,
      isInternational: false,
      currency: null
    };
  }
  const currencyCode = entry?.currencyCode || "USD";
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  return {
    countryCode: normalized,
    countryName: entry?.name || "Internacional",
    isSpain: false,
    isInternational: true,
    currency,
    taxNotice: entry?.taxNotice
  };
}
function getEffectivePriceEur(serviceId, basePrice, isInternational, modality = "online") {
  if (!isInternational || modality !== "online") {
    return basePrice;
  }
  if (serviceId === "tarot-60") return 30;
  if (serviceId === "tarot-30") return 20;
  return basePrice;
}
function formatLocalAmount(eurAmount, currency, liveRate) {
  const rate = liveRate && liveRate > 0 ? liveRate : currency.fallbackRate;
  const raw = eurAmount * rate;
  const rounded = Math.round(raw / currency.roundStep) * currency.roundStep;
  const formattedNumber = new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 0
  }).format(rounded);
  return `${formattedNumber} ${currency.code}`;
}

const $$Astro$1 = createAstro();
const $$BookingWidget = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$BookingWidget;
  const {
    pricingContext = {
      countryCode: "ES",
      countryName: "Espa\xF1a",
      isSpain: true,
      isInternational: false,
      currency: null
    }
  } = Astro2.props;
  const initialService = SERVICES[0];
  const initialPriceEur = getEffectivePriceEur(
    initialService.id,
    initialService.price,
    pricingContext.isInternational,
    "online"
  );
  const initialLocalAmount = pricingContext.isInternational && pricingContext.currency ? formatLocalAmount(initialPriceEur, pricingContext.currency, pricingContext.liveRate) : null;
  const initialDisplayPrice = initialLocalAmount || `${initialPriceEur} \u20AC`;
  return renderTemplate`${maybeRenderHead()}<section id="reservar"${addAttribute(JSON.stringify(pricingContext), "data-pricing-context")} class="relative overflow-hidden py-20 bg-crema-dark/45 border-y border-cobre/15"> <img src="/images/watermarks/watermark-4.jpeg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-[0.14] mix-blend-multiply pointer-events-none select-none"> <div class="max-w-5xl mx-auto px-4 sm:px-6 relative z-10"> <div class="text-center max-w-2xl mx-auto mb-12"> <span class="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-cobre mb-2">
Reserva y Pago Directo
</span> <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-verde mb-4">
Elige tu día, hora y reserva en un paso
</h2> <p class="text-verde/80 text-base"> ${pricingContext.isInternational ? "Selecciona tu sesi\xF3n, consulta los horarios en tu hora local y completa tu reserva con PayPal o tarjeta (cobro en euros)." : "Selecciona tu sesi\xF3n, consulta los huecos disponibles en tiempo real y completa tu reserva con Bizum, tarjeta, PayPal o transferencia."} </p> </div> <div class="bg-crema rounded-3xl shadow-xl border border-cobre/20 overflow-hidden"> <div class="grid grid-cols-1 lg:grid-cols-12"> <!-- Left: Interactive Form --> <div class="lg:col-span-8 p-6 sm:p-10"> <form id="booking-form" class="space-y-8"> <!-- 1. Service Selection --> <div> <label class="block text-xs font-bold uppercase tracking-wider text-cobre mb-3">
1. Elige tu servicio
</label> <div${addAttribute(`grid grid-cols-1 gap-3 ${pricingContext.isInternational ? "sm:grid-cols-2" : "sm:grid-cols-3"}`, "class")} id="service-options"> ${SERVICES.filter((s) => !pricingContext.isInternational || s.modalities.includes("online")).map((service, idx) => {
    const defaultMod = service.modalities.includes("online") ? "online" : "presencial";
    const onlineEur = getEffectivePriceEur(
      service.id,
      service.price,
      pricingContext.isInternational,
      defaultMod
    );
    const presencialEur = service.price;
    const cardLocal = pricingContext.isInternational && service.id.startsWith("tarot-") && pricingContext.currency ? formatLocalAmount(onlineEur, pricingContext.currency, pricingContext.liveRate) : null;
    return renderTemplate`<button type="button"${addAttribute(service.id, "data-service-id")}${addAttribute(service.durationMinutes, "data-duration")}${addAttribute(onlineEur, "data-price")}${addAttribute(onlineEur, "data-price-online")}${addAttribute(presencialEur, "data-price-presencial")}${addAttribute(JSON.stringify(service.modalities), "data-modalities")}${addAttribute(service.requiresBirthDate ? "true" : "false", "data-requires-birth")}${addAttribute(service.name, "data-name")}${addAttribute(`service-btn text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${idx === 0 ? "border-verde bg-verde text-crema shadow-md" : "border-cobre/20 bg-crema-dark/40 text-verde hover:border-cobre"}`, "class")}> <div class="flex items-center justify-between gap-2 mb-1"> <span class="font-serif text-lg font-semibold leading-tight">${service.name.split("\xB7")[0]}</span> <span class="font-bold text-dorado text-base sm:text-lg service-card-price whitespace-nowrap"> ${cardLocal || `${onlineEur} \u20AC`} </span> </div> <p${addAttribute(`text-xs ${idx === 0 ? "text-crema/80" : "text-verde/70"}`, "class")}> ${service.durationMinutes} min · ${pricingContext.isInternational ? "Online" : service.modalities.length === 2 ? "Online / Presencial" : "Solo Presencial"} </p> </button>`;
  })} </div> </div> <!-- 2. Modality --> <div> <label class="block text-xs font-bold uppercase tracking-wider text-cobre mb-3">
2. Modalidad
</label> <div${addAttribute(`grid grid-cols-1 gap-3 ${pricingContext.isInternational ? "" : "sm:grid-cols-2"}`, "class")} id="modality-options"> <button type="button" data-modality="online" class="modality-btn py-3 px-4 rounded-xl border-2 border-verde bg-verde text-crema font-medium text-sm transition-all cursor-pointer">
Online (Zoom / Videollamada)
</button> ${!pricingContext.isInternational && renderTemplate`<button type="button" data-modality="presencial" class="modality-btn py-3 px-4 rounded-xl border-2 border-cobre/20 bg-crema-dark/40 text-verde font-medium text-sm hover:border-cobre transition-all cursor-pointer">
Presencial (Alhaurín de la Torre)
</button>`} </div> <p id="advance-notice" class="text-xs text-cobre mt-2 font-medium">
Antelación mínima: 4 horas para Tarot online.
</p> </div> <!-- 3. Date & Time --> <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"> <div> <label for="booking-date" class="block text-xs font-bold uppercase tracking-wider text-cobre mb-2">
3. Elige el día
</label> <select id="booking-date" class="w-full rounded-xl border-2 border-cobre/25 bg-crema-dark/30 px-4 py-3 text-sm text-verde font-medium focus:border-verde focus:outline-none"></select> </div> <div> <label class="block text-xs font-bold uppercase tracking-wider text-cobre mb-2">
4. Elige la hora
</label> <div id="time-slots" class="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto pr-1"> <!-- Populated by JS --> </div> <p id="no-slots-msg" class="hidden text-xs text-granate mt-2">
No quedan huecos disponibles para este día con la antelación mínima requerida. Prueba otro día.
</p> <p id="timezone-notice" class="text-[11px] text-verde/70 mt-1.5"></p> </div> </div> <!-- 4. Client Details --> <div class="space-y-4 pt-2 border-t border-cobre/15"> <label class="block text-xs font-bold uppercase tracking-wider text-cobre">
5. Tus datos
</label> <div class="grid grid-cols-1 sm:grid-cols-2 gap-4"> <div> <label for="client-name" class="block text-xs font-medium text-verde/80 mb-1">Nombre completo *</label> <input id="client-name" type="text" required placeholder="Tu nombre y apellidos" class="w-full rounded-xl border border-cobre/30 bg-white/80 px-4 py-2.5 text-sm text-verde focus:border-verde focus:outline-none"> </div> <div> <label for="client-email" class="block text-xs font-medium text-verde/80 mb-1">Email *</label> <input id="client-email" type="email" required placeholder="tu@email.com" class="w-full rounded-xl border border-cobre/30 bg-white/80 px-4 py-2.5 text-sm text-verde focus:border-verde focus:outline-none"> </div> <div> <label for="client-phone" class="block text-xs font-medium text-verde/80 mb-1">Teléfono / WhatsApp *</label> <input id="client-phone" type="tel" required placeholder="600 000 000" class="w-full rounded-xl border border-cobre/30 bg-white/80 px-4 py-2.5 text-sm text-verde focus:border-verde focus:outline-none"> </div> <div id="birthdate-wrapper"> <label for="client-birthdate" class="block text-xs font-medium text-verde/80 mb-1">
Fecha de nacimiento * <span class="text-cobre">(requerida para Tarot)</span> </label> <input id="client-birthdate" type="date" required class="w-full rounded-xl border border-cobre/30 bg-white/80 px-4 py-2.5 text-sm text-verde focus:border-verde focus:outline-none"> </div> </div> </div> <!-- 5. Payment Method --> <div class="space-y-3 pt-2 border-t border-cobre/15"> <label class="block text-xs font-bold uppercase tracking-wider text-cobre">
6. Método de pago ${pricingContext.isInternational ? "(cobro en euros)" : ""} </label> <div${addAttribute(`grid grid-cols-1 gap-3 ${pricingContext.isInternational ? "sm:grid-cols-2" : "sm:grid-cols-4"}`, "class")} id="payment-options"> ${!pricingContext.isInternational && renderTemplate`<button type="button" data-payment="bizum" class="payment-btn py-3 px-3 rounded-xl border-2 border-verde bg-verde text-crema text-sm font-semibold transition-all cursor-pointer">
Bizum
</button>`} <button type="button" data-payment="tarjeta"${addAttribute(`payment-btn py-3 px-3 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${pricingContext.isInternational ? "border-verde bg-verde text-crema" : "border-cobre/20 bg-crema-dark/40 text-verde hover:border-cobre"}`, "class")}>
Tarjeta
</button> <button type="button" data-payment="paypal" class="payment-btn py-3 px-3 rounded-xl border-2 border-cobre/20 bg-crema-dark/40 text-verde text-sm font-semibold hover:border-cobre transition-all cursor-pointer">
PayPal
</button> ${!pricingContext.isInternational && renderTemplate`<button type="button" data-payment="transferencia" class="payment-btn py-3 px-3 rounded-xl border-2 border-cobre/20 bg-crema-dark/40 text-verde text-sm font-semibold hover:border-cobre transition-all cursor-pointer">
Transferencia
</button>`} </div> ${pricingContext.isInternational && renderTemplate`<p class="text-[11px] text-verde/70">
Bizum solo está disponible en España. El cobro se realiza en euros y tu banco o PayPal aplica el cambio del día.
</p>`} </div> <!-- Policy --> <label class="flex items-start gap-3 text-xs text-verde/80 cursor-pointer"> <input id="policy-check" type="checkbox" required class="mt-0.5 accent-verde w-4 h-4 rounded"> <span>
Acepto la política de cancelación: cambio de día gratuito hasta 24 horas antes. Con menos de 24 horas, o si no me presento, no se devuelve el importe.
</span> </label> <button type="submit" class="w-full bg-cobre hover:bg-cobre-light text-crema font-semibold py-4 rounded-full text-base shadow-lg hover:shadow-xl transition-all cursor-pointer">
Confirmar y pagar reserva · <span id="btn-price">${initialDisplayPrice}</span> </button> </form> <!-- Confirmation State --> <div id="booking-confirmation" class="hidden text-center py-10 space-y-4"> <div class="w-16 h-16 mx-auto rounded-full bg-verde/10 text-verde flex items-center justify-center"> <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path> </svg> </div> <h3 class="font-serif text-3xl font-semibold text-verde">¡Reserva confirmada!</h3> <p class="text-sm text-verde/80 max-w-md mx-auto" id="confirmation-details"></p> <p class="text-xs text-cobre font-semibold" id="confirmation-ref"></p> <button type="button" id="new-booking-btn" class="mt-4 inline-flex items-center px-6 py-2.5 rounded-full border border-verde text-verde text-sm font-semibold hover:bg-verde hover:text-crema transition-colors cursor-pointer">
Hacer otra reserva
</button> </div> </div> <!-- Right: Summary Card --> <div class="lg:col-span-4 bg-verde text-crema p-6 sm:p-8 flex flex-col justify-between"> <div> <span class="text-[11px] uppercase tracking-[0.2em] text-dorado font-semibold">Resumen de tu cita</span> <h3 class="font-serif text-2xl font-semibold mt-2 mb-6" id="summary-service">Tarot · Consulta de 1 hora</h3> <dl class="space-y-4 text-sm border-t border-crema/15 pt-5"> <div class="flex justify-between items-start gap-4"> <dt class="text-crema/70 shrink-0">Modalidad</dt> <dd class="font-medium text-right" id="summary-modality">Online (Zoom / Videollamada)</dd> </div> <div class="flex justify-between items-start gap-4"> <dt class="text-crema/70 shrink-0">Duración</dt> <dd class="font-medium text-right" id="summary-duration">60 minutos</dd> </div> <div class="flex justify-between items-start gap-4"> <dt class="text-crema/70 shrink-0">Fecha</dt> <dd class="font-medium text-right" id="summary-date">—</dd> </div> <div class="flex justify-between items-start gap-4"> <dt class="text-crema/70 shrink-0">Hora</dt> <dd class="font-medium text-right" id="summary-time">—</dd> </div> <div class="flex justify-between items-start gap-4"> <dt class="text-crema/70 shrink-0">Pago</dt> <dd class="font-medium text-right" id="summary-payment">${pricingContext.isInternational ? "Tarjeta" : "Bizum"}</dd> </div> </dl> </div> <div class="mt-8 pt-6 border-t border-crema/15"> <div class="flex items-baseline justify-between mb-1 gap-2"> <span class="text-crema/80 text-sm">Total a pagar</span> <span class="font-serif text-3xl sm:text-4xl font-semibold text-dorado text-right"><span id="summary-price">${initialDisplayPrice}</span></span> </div> <p id="summary-approx-local"${addAttribute(`text-xs text-dorado/90 text-right mb-2 ${initialLocalAmount ? "" : "hidden"}`, "class")}> ${initialLocalAmount ? `aprox. \xB7 cobro en euros (${initialPriceEur} \u20AC)` : ""} </p> ${pricingContext.taxNotice && renderTemplate`<p class="text-[11px] text-crema/75 leading-snug mb-2">
* ${pricingContext.taxNotice} </p>`} <p class="text-xs text-crema/65 leading-relaxed">
Descanso de 15 min entre sesiones garantizado. Recibirás confirmación inmediata por email y WhatsApp.
</p> </div> </div> </div> </div> </div> </section> ${renderScript($$result, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/BookingWidget.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/BookingWidget.astro", void 0);

const CACHE_TTL_MS = 12 * 60 * 60 * 1e3;
const EXCHANGE_API_URL = "https://open.er-api.com/v6/latest/EUR";
let cache = null;
function getFallbackRates() {
  const fallback = { EUR: 1 };
  for (const [code, cfg] of Object.entries(CURRENCIES)) {
    fallback[code] = cfg.fallbackRate;
  }
  return fallback;
}
async function getExchangeRates() {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
    return {
      rates: cache.rates,
      isLive: cache.isLive,
      updatedAt: new Date(cache.fetchedAt).toISOString()
    };
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(EXCHANGE_API_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.result === "success" && data.rates) {
      const merged = { ...getFallbackRates(), ...data.rates, EUR: 1 };
      cache = { rates: merged, fetchedAt: now, isLive: true };
      return {
        rates: merged,
        isLive: true,
        updatedAt: new Date(now).toISOString()
      };
    }
    throw new Error("Unexpected API payload");
  } catch {
    const fallback = cache?.rates || getFallbackRates();
    const isLive = cache?.isLive || false;
    return {
      rates: fallback,
      isLive,
      updatedAt: new Date(cache?.fetchedAt || now).toISOString()
    };
  } finally {
    clearTimeout(timeout);
  }
}

const $$Astro = createAstro();
const prerender = false;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI"];
  const SOBRE_MI_PARAGRAPHS = [
    {
      text: "Mi madre es tarotista y metaf\xEDsica, as\xED que crec\xED entre cartas, s\xEDmbolos y conversaciones que en otras casas no exist\xEDan. Aquella magia me llamaba desde ni\xF1a, pero no corr\xED a usarla con nadie. Primero quise entenderla, vivirla, hacerme amiga de las cartas. Las brujitas que fui encontrando en el camino me ense\xF1aron que el tarot no se domina: se escucha.",
      inlineClass: "drop-cap",
      modalClass: "drop-cap"
    },
    {
      text: "El Reiki lleg\xF3 despu\xE9s, casi por causalidad, escondido en un libro de Conny M\xE9ndez. Hice la maestr\xEDa hace muchos a\xF1os y, aun as\xED, lo guard\xE9 para m\xED. No era todav\xEDa el momento de darlo; era el momento de aprender. Y aprend\xED de todo lo que la vida me puso delante: biodescodificaci\xF3n, PNL, chamanismo cubano, budismo, la biolog\xEDa del cuerpo y la forma en que el cuerpo guarda lo que la boca calla.",
      inlineClass: "",
      modalClass: ""
    },
    {
      text: "Entonces lleg\xF3 la prueba que lo cambi\xF3 todo. Una mala praxis m\xE9dica me provoc\xF3 una hemorragia interna de cuatro litros y medio y me dej\xF3 en estado cr\xEDtico, con el h\xEDgado da\xF1ado. En aquella cama, con el cuerpo roto, mi mente solo repet\xEDa dos palabras: Reiki y Ho'oponopono. Sin darme cuenta empec\xE9 a aplicarme las manos, a entrar en el dolor en vez de huir de \xE9l. Hoy estoy viva. Y sin secuelas.",
      inlineClass: "",
      modalClass: ""
    },
    {
      text: "No cuento esto para impresionar a nadie. Lo cuento porque es mi verdad: lo que hoy ofrezco no lo aprend\xED solo en cursos, lo viv\xED en mi propio cuerpo.",
      inlineClass: "",
      modalClass: ""
    },
    {
      text: "La vida me ha ido acercando siempre a este camino, y ahora lo recorro de otra manera: m\xE1s consciente, m\xE1s sabia, desde mi experiencia. Si vienes a mi espacio, no encontrar\xE1s a alguien que te diga tu futuro como quien lee un parte meteorol\xF3gico. Encontrar\xE1s a una mujer que ha estado al otro lado del miedo y que sabe acompa\xF1ar.",
      inlineClass: "font-medium text-crema",
      modalClass: "font-medium text-verde"
    },
    {
      text: "Porque hay algo aqu\xED dentro de m\xED que ayuda. Y por fin, es el momento de compartirlo.",
      inlineClass: "font-serif text-2xl sm:text-3xl text-dorado pt-4",
      modalClass: "font-serif text-xl sm:text-2xl text-cobre pt-2"
    }
  ];
  const queryCountry = Astro2.url.searchParams.get("country");
  const vercelCountry = Astro2.request.headers.get("x-vercel-ip-country");
  const countryPricing = resolveCountryPricing(queryCountry || vercelCountry || "ES");
  const exchangeData = countryPricing.isInternational ? await getExchangeRates() : null;
  const liveRate = countryPricing.currency && exchangeData ? exchangeData.rates[countryPricing.currency.code] ?? countryPricing.currency.fallbackRate : void 0;
  const pricingContext = {
    countryCode: countryPricing.countryCode,
    countryName: countryPricing.countryName,
    isSpain: countryPricing.isSpain,
    isInternational: countryPricing.isInternational,
    currency: countryPricing.currency,
    liveRate,
    taxNotice: countryPricing.taxNotice
  };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<section id="inicio" class="candle-glow relative overflow-hidden bg-verde text-crema py-16 sm:py-24"> <img src="/images/watermarks/watermark-1.jpeg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-luminosity pointer-events-none select-none"> <div class="absolute inset-0 opacity-10 pointer-events-none"> <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-dorado blur-3xl"></div> <div class="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cobre blur-3xl"></div> </div> <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10"> <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"> <div class="lg:col-span-7 space-y-6 text-center lg:text-left"> <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crema/10 border border-dorado/30 text-dorado text-xs font-semibold tracking-[0.18em] uppercase">
Alhaurín de la Torre · Online y Presencial
</span> <h1 class="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] text-crema">
Pepa Fuentes
<span class="block text-2xl sm:text-3xl font-normal tracking-[0.22em] uppercase text-dorado mt-3">
Tarot y Reiki
</span> </h1> <p class="text-lg sm:text-xl text-crema/85 font-serif italic max-w-2xl mx-auto lg:mx-0 leading-relaxed">
“Una identidad que une la sabiduría del Tarot con la energía sanadora del Reiki, transmitiendo confianza, equilibrio y bienestar.”
</p> <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"> <a href="#reservar" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dorado hover:bg-dorado-light text-verde font-bold px-8 py-4 rounded-full transition-all duration-300 ease-out shadow-lg hover:shadow-xl hover:-translate-y-0.5">
Reservar sesión ahora
</a> <a href="#talleres" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent hover:bg-crema/10 text-crema border border-crema/35 hover:border-dorado/70 font-semibold px-8 py-4 rounded-full transition-all duration-300 ease-out hover:-translate-y-0.5">
Talleres Mensuales 2027
</a> </div> </div> <div class="hidden lg:flex lg:col-span-5 justify-center"> <div class="relative group"> <div class="absolute inset-0 rounded-full bg-dorado/20 blur-2xl scale-105 group-hover:scale-110 transition-transform duration-700"></div> <div class="relative z-10 p-2 rounded-full border border-dorado/30"> <img src="/images/logo-pepa-fuentes.png" alt="Pepa Fuentes - Tarot y Reiki" class="w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-2xl rounded-full"> </div> </div> </div> </div> </div> </section>  ${renderComponent($$result2, "TarotOracle", $$TarotOracle, {})}  <section id="servicios" class="relative overflow-hidden py-24 bg-crema"> <img src="/images/watermarks/watermark-2.jpeg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-[0.16] mix-blend-multiply pointer-events-none select-none"> <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10"> <div class="text-center max-w-2xl mx-auto mb-10 reveal"> <span class="text-xs font-semibold tracking-[0.24em] uppercase text-cobre">Consultas y Sesiones</span> <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-verde mt-2 mb-4">
Servicios y Precios
</h2> <p class="text-verde/80">
Elige en el calendario el día y la hora que te vengan bien y realiza el pago en el mismo paso.
</p> <!-- Country indicator / manual fallback selector --> <div class="mt-5 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-crema-dark/70 border border-cobre/25 text-xs text-verde/85"> <span>
Tarifas mostradas para <strong>${countryPricing.countryName}</strong> </span> <span class="text-cobre/50">·</span> <label for="country-switcher" class="sr-only">Cambiar país</label> <select id="country-switcher" class="bg-transparent font-semibold text-cobre hover:text-verde focus:outline-none cursor-pointer" onchange="window.location.href='/?country=' + this.value + '#servicios'"> ${SELECTABLE_COUNTRIES.map((c) => renderTemplate`<option${addAttribute(c.code, "value")}${addAttribute(c.code === countryPricing.countryCode, "selected")}> ${c.label} </option>`)} ${!SELECTABLE_COUNTRIES.some((c) => c.code === countryPricing.countryCode) && renderTemplate`<option${addAttribute(countryPricing.countryCode, "value")} selected> ${countryPricing.countryName} (${countryPricing.currency?.code || "USD"})
</option>`} </select> </div> </div> ${countryPricing.taxNotice && renderTemplate`<div class="max-w-3xl mx-auto mb-10 rounded-2xl bg-crema-dark/80 text-verde/85 px-5 py-3.5 border border-cobre/25 text-xs text-center reveal">
* ${countryPricing.taxNotice} </div>`} <div${addAttribute(`grid grid-cols-1 gap-8 ${countryPricing.isInternational ? "md:grid-cols-2 max-w-4xl mx-auto" : "md:grid-cols-3"}`, "class")}> ${SERVICES.filter((s) => !countryPricing.isInternational || s.modalities.includes("online")).map((service, idx) => {
    const isOnlineTarot = service.id.startsWith("tarot-");
    const effectiveEur = getEffectivePriceEur(
      service.id,
      service.price,
      countryPricing.isInternational,
      isOnlineTarot ? "online" : "presencial"
    );
    const localAmount = countryPricing.isInternational && isOnlineTarot && countryPricing.currency ? formatLocalAmount(effectiveEur, countryPricing.currency, liveRate) : null;
    return renderTemplate`<article class="foil-card reveal group flex flex-col justify-between bg-crema/95 rounded-3xl p-2.5 border border-dorado/40 shadow-md hover:border-dorado hover:-translate-y-2.5 hover:shadow-[0_24px_48px_-12px_rgba(15,53,33,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"> <div class="relative z-10 h-full flex flex-col justify-between rounded-[20px] border border-cobre/25 group-hover:border-dorado/50 p-6 sm:p-7 card-texture transition-colors duration-500"> <!-- Ornate golden corners --> <span class="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-dorado/80 pointer-events-none transition-transform duration-500 group-hover:scale-110"></span> <span class="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-dorado/80 pointer-events-none transition-transform duration-500 group-hover:scale-110"></span> <span class="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b border-l border-dorado/80 pointer-events-none transition-transform duration-500 group-hover:scale-110"></span> <span class="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b border-r border-dorado/80 pointer-events-none transition-transform duration-500 group-hover:scale-110"></span> <div> <div class="flex items-center justify-between gap-2 mb-4"> <span class="text-xs font-bold uppercase tracking-wider text-cobre"> ${ROMAN_NUMERALS[idx]} · ${service.durationMinutes} min
</span> ${service.badge && renderTemplate`<span class="px-3 py-1 rounded-full bg-verde text-dorado text-[11px] font-semibold whitespace-nowrap"> ${service.badge} </span>`} </div> <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-verde group-hover:text-cobre transition-colors duration-300 mb-1">${service.name}</h3> <p class="text-sm text-cobre font-medium mb-5">${service.subtitle}</p> <div class="mb-6 pb-5 border-b border-cobre/15"> ${localAmount ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` <div class="flex items-baseline gap-2 flex-wrap"> <span class="font-serif text-4xl sm:text-5xl font-semibold text-verde">${localAmount}</span> <span class="text-xs text-verde/60">aprox.</span> </div> <p class="text-xs text-cobre mt-1">
Solo online · cobro en euros (${effectiveEur} €)
</p> ` })}` : renderTemplate`<div class="flex items-baseline gap-2"> <span class="font-serif text-5xl font-semibold text-verde">${effectiveEur} €</span> <span class="text-xs text-verde/60">sesión completa</span> </div>`} </div> <p class="text-sm text-verde/80 leading-relaxed mb-6">${service.description}</p> <ul class="space-y-2.5 mb-8"> ${service.highlights.map((item) => renderTemplate`<li class="flex items-start gap-2.5 text-xs text-verde/85"> <span class="text-dorado font-bold mt-0.5">✦</span> <span>${item}</span> </li>`)} </ul> </div> <a href="#reservar"${addAttribute(service.id, "data-select-service")} class="service-select-trigger block w-full text-center bg-verde hover:bg-dorado text-crema hover:text-verde font-semibold py-3.5 rounded-full transition-all duration-300 ease-out shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-dorado/30">
Reservar ${service.name.split("\xB7")[0].trim()} </a> </div> </article>`;
  })} </div> <!-- How it works --> <div${addAttribute(`mt-16 grid grid-cols-1 gap-6 reveal ${countryPricing.isInternational ? "max-w-2xl mx-auto" : "md:grid-cols-2"}`, "class")}> <div class="bg-crema-dark/70 backdrop-blur-sm rounded-2xl p-7 border border-cobre/25"> <div class="flex items-center gap-3 mb-3"> <svg class="w-10 h-10 sm:w-12 sm:h-12 text-cobre shrink-0" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"> <path d="M4 16 Q16 7 28 16 Q16 25 4 16 Z"></path> <circle cx="16" cy="16" r="4"></circle> <circle cx="16" cy="16" r="1.5" fill="currentColor"></circle> <line x1="16" y1="7" x2="16" y2="4"></line> <line x1="11" y1="8" x2="9.5" y2="5.5"></line> <line x1="21" y1="8" x2="22.5" y2="5.5"></line> <line x1="7" y1="10.5" x2="5" y2="8.5"></line> <line x1="25" y1="10.5" x2="27" y2="8.5"></line> <line x1="16" y1="25" x2="16" y2="28"></line> <line x1="11" y1="24" x2="9.5" y2="26.5"></line> <line x1="21" y1="24" x2="22.5" y2="26.5"></line> <line x1="7" y1="21.5" x2="5" y2="23.5"></line> <line x1="25" y1="21.5" x2="27" y2="23.5"></line> </svg> <h3 class="font-serif text-2xl font-semibold text-verde">Cómo funciona el Tarot</h3> </div> <p class="text-sm text-verde/80 leading-relaxed"> ${countryPricing.isInternational ? "Elige en el calendario el d\xEDa y la hora que te vengan bien, deja tu nombre y tu fecha de nacimiento, y paga en el mismo paso. La consulta es online, por sala Zoom o videollamada." : "Elige en el calendario el d\xEDa y la hora que te vengan bien, deja tu nombre y tu fecha de nacimiento, y paga en el mismo paso. La consulta puede ser online, por sala Zoom o videollamada, o presencial en Alhaur\xEDn de la Torre."} </p> </div> ${!countryPricing.isInternational && renderTemplate`<div class="bg-crema-dark/70 backdrop-blur-sm rounded-2xl p-7 border border-cobre/25"> <div class="flex items-center gap-3 mb-3"> <svg class="w-10 h-10 sm:w-12 sm:h-12 text-cobre shrink-0" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"> <path d="M4 16 Q16 7 28 16 Q16 25 4 16 Z"></path> <circle cx="16" cy="16" r="4"></circle> <circle cx="16" cy="16" r="1.5" fill="currentColor"></circle> <line x1="16" y1="7" x2="16" y2="4"></line> <line x1="11" y1="8" x2="9.5" y2="5.5"></line> <line x1="21" y1="8" x2="22.5" y2="5.5"></line> <line x1="7" y1="10.5" x2="5" y2="8.5"></line> <line x1="25" y1="10.5" x2="27" y2="8.5"></line> <line x1="16" y1="25" x2="16" y2="28"></line> <line x1="11" y1="24" x2="9.5" y2="26.5"></line> <line x1="21" y1="24" x2="22.5" y2="26.5"></line> <line x1="7" y1="21.5" x2="5" y2="23.5"></line> <line x1="25" y1="21.5" x2="27" y2="23.5"></line> </svg> <h3 class="font-serif text-2xl font-semibold text-verde">Cómo funciona el Reiki</h3> </div> <p class="text-sm text-verde/80 leading-relaxed">
La sesión es presencial en Alhaurín de la Torre y dura 75 minutos. Elige tu hueco en el calendario (con al menos 24 horas de antelación) y paga al reservar.
</p> </div>`} </div> </div> </section>  ${renderComponent($$result2, "BookingWidget", $$BookingWidget, { "pricingContext": pricingContext })}  <section id="talleres" class="relative overflow-hidden py-24 bg-crema"> <img src="/images/watermarks/watermark-3.jpeg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-[0.16] mix-blend-multiply pointer-events-none select-none"> <div class="max-w-5xl mx-auto px-4 sm:px-6 relative z-10"> <div class="text-center max-w-3xl mx-auto mb-16 reveal"> <div class="flex justify-center mb-3"> <div class="w-28 h-28 sm:w-36 sm:h-36 bg-dorado" style="-webkit-mask-image: url('/images/luna.png'); mask-image: url('/images/luna.png'); -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; -webkit-mask-position: center; mask-position: center;" aria-hidden="true"></div> </div> <span class="text-xs font-semibold tracking-[0.24em] uppercase text-cobre">
El Viaje de los 6 Arcanos · Alhaurín de la Torre
</span> <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-verde mt-2 mb-4">
Talleres Mensuales 2027
</h2> <p class="text-verde/80 text-base mb-5"> ${WORKSHOP_VENUE.cycleNote} </p> <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-verde text-crema text-xs font-medium shadow-sm"> <span class="text-dorado">✦</span> <span>${WORKSHOP_VENUE.name} · ${WORKSHOP_VENUE.address}</span> </div> </div> <!-- Lunar Timeline (Desktop) --> <div class="hidden md:block relative"> <!-- Vertical golden line --> <div class="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-dorado/20 via-dorado to-dorado/20 -translate-x-1/2"></div> <div class="space-y-10"> ${WORKSHOPS_2027.map((w, idx) => {
    const isLeft = idx % 2 === 0;
    const waText = encodeURIComponent(
      `Hola Pepa, quiero reservar plaza en el taller ${w.title} (${w.dateDisplay}). \xBFQuedan plazas promocionales?`
    );
    return renderTemplate`<div${addAttribute(`reveal relative md:grid md:grid-cols-2 md:gap-10 items-center`, "class")}> <!-- Center Lunar Node --> <div class="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-verde border-2 border-dorado text-dorado font-serif font-bold text-sm items-center justify-center shadow-md"> ${ROMAN_NUMERALS[idx]} </div> <div${addAttribute(isLeft ? "md:pr-6" : "md:col-start-2 md:pl-6", "class")}> <article class="bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-cobre/25 shadow-sm hover:shadow-xl hover:border-dorado hover:-translate-y-1 transition-all duration-400 ease-out"> <div class="flex items-start justify-between gap-3 mb-4"> <span class="text-xs font-bold uppercase tracking-wider text-cobre leading-snug"> ${w.dateDisplay} </span> <span class="shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-dorado/25 text-verde text-[11px] font-semibold text-center leading-none"> ${w.earlySpotsLeft} plazas promo
</span> </div> <h3 class="font-serif text-3xl font-semibold text-verde mb-1">${w.title}</h3> <p class="text-xs text-verde/70 font-medium mb-4">${w.timeDisplay}</p> <div class="space-y-1.5 text-sm text-verde/85 mb-6"> <p><strong class="text-verde">Arcano y energía:</strong> ${w.arcana}</p> <p><strong class="text-verde">Práctica:</strong> ${w.focus}</p> <p><strong class="text-verde">Incluye:</strong> ${w.includes}</p> ${w.capacityNote && renderTemplate`<p class="text-xs text-granate font-semibold pt-1">✦ ${w.capacityNote}</p>`} </div> <div class="pt-4 border-t border-cobre/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"> <div class="flex items-baseline gap-4"> <div> <span class="text-[11px] text-verde/65 block">Primeras 5 plazas</span> <span class="font-serif text-3xl font-semibold text-cobre">${w.priceEarly} €</span> </div> <div> <span class="text-[11px] text-verde/65 block">General</span> <span class="font-serif text-xl font-medium text-verde/60 line-through">${w.priceRegular} €</span> </div> </div> <a${addAttribute(`https://wa.me/34663885683?text=${waText}`, "href")} target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center bg-verde hover:bg-verde-light text-crema text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap">
Reservar plaza
</a> </div> </article> </div> </div>`;
  })} </div> </div> <!-- Mobile Stacked Deck (FAQ-style) --> <div class="md:hidden reveal pt-2" id="talleres-mobile-deck"> ${WORKSHOPS_2027.map((w, idx) => {
    const waText = encodeURIComponent(
      `Hola Pepa, quiero reservar plaza en el taller ${w.title} (${w.dateDisplay}). \xBFQuedan plazas promocionales?`
    );
    const payload = JSON.stringify({
      roman: ROMAN_NUMERALS[idx],
      dateDisplay: w.dateDisplay,
      earlySpotsLeft: w.earlySpotsLeft,
      title: w.title,
      timeDisplay: w.timeDisplay,
      arcana: w.arcana,
      focus: w.focus,
      includes: w.includes,
      capacityNote: w.capacityNote || "",
      priceEarly: w.priceEarly,
      priceRegular: w.priceRegular,
      waHref: `https://wa.me/34663885683?text=${waText}`
    });
    return renderTemplate`<div class="faq-card group bg-crema rounded-2xl p-1.5 border border-dorado/50 shadow-[0_-8px_22px_-8px_rgba(15,53,33,0.16)]"> <div class="rounded-xl border border-cobre/25 card-texture relative overflow-hidden"> <span class="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-dorado/70 pointer-events-none"></span> <span class="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-dorado/70 pointer-events-none"></span> <button type="button"${addAttribute(payload, "data-workshop")} class="workshop-trigger w-full flex items-center justify-between gap-4 px-5 pt-5 pb-7 text-left cursor-pointer"> <span class="flex items-start gap-3 min-w-0"> <span class="text-xs font-sans font-bold tracking-[0.2em] text-cobre/85 mt-1.5 shrink-0"> ${ROMAN_NUMERALS[idx]} </span> <span class="min-w-0"> <span class="block font-serif text-2xl font-semibold text-verde group-hover:text-cobre transition-colors duration-300 leading-tight"> ${w.title} </span> <span class="block text-xs font-medium text-cobre/85 mt-1"> ${w.dateDisplay} · ${w.priceEarly} €
</span> </span> </span> <span class="text-cobre text-xl shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">✦</span> </button> </div> </div>`;
  })} </div> <div class="relative"> <!-- Cycle completion reward badge --> <div class="reveal mt-12 text-center"> <div class="inline-flex flex-col sm:flex-row items-center gap-3 bg-verde text-crema px-7 py-4 rounded-2xl border border-dorado/50 shadow-lg"> <span class="text-dorado text-xl">✦</span> <p class="text-xs sm:text-sm text-crema/90"> <strong class="text-dorado">Ciclo completo:</strong> Quien complete los 6 talleres de 2027 recibe un <strong class="text-crema">regalo especial</strong> al finalizar el recorrido.
</p> </div> </div> </div> </div> </section>  <section id="sobre-mi" class="candle-glow relative overflow-hidden py-24 bg-verde text-crema"> <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10"> <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"> <!-- Sticky Left Column --> <div class="lg:col-span-5 lg:sticky lg:top-24 text-center lg:text-left reveal"> <div class="flex items-center justify-center lg:justify-start gap-3.5 mb-4"> <div class="w-16 h-16 sm:w-20 sm:h-20 bg-dorado shrink-0" style="-webkit-mask-image: url('/images/arbol-vida.png'); mask-image: url('/images/arbol-vida.png'); -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; -webkit-mask-position: center; mask-position: center;" aria-hidden="true"></div> <div> <span class="block text-xs font-semibold tracking-[0.24em] uppercase text-dorado">Mi Historia</span> <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-crema mt-1">
Sobre mí
</h2> </div> </div> <!-- Editorial Portrait Frame --> <div class="relative mx-auto lg:mx-0 max-w-[290px] sm:max-w-[320px] my-6 group"> <div class="absolute -inset-3 rounded-3xl bg-dorado/15 blur-2xl opacity-70 group-hover:opacity-95 transition-opacity duration-700 pointer-events-none" aria-hidden="true"></div> <div class="relative rounded-2xl p-1.5 bg-verde-dark/70 border border-dorado/45 shadow-2xl"> <!-- Artisanal Corner Accents --> <span class="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-dorado/85 z-20 pointer-events-none"></span> <span class="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-dorado/85 z-20 pointer-events-none"></span> <span class="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-dorado/85 z-20 pointer-events-none"></span> <span class="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-dorado/85 z-20 pointer-events-none"></span> <div class="relative aspect-[3/4] rounded-xl overflow-hidden border border-dorado/25 bg-verde-dark"> <img src="/images/pepa-sobre-mi.webp" alt="Pepa Fuentes en su espacio de Tarot y Reiki junto a sus cartas, cristales y una vela encendida" width="960" height="1280" loading="lazy" decoding="async" class="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"> <div class="absolute inset-0 bg-gradient-to-t from-verde-dark/45 via-transparent to-transparent pointer-events-none" aria-hidden="true"></div> </div> </div> </div> <blockquote class="font-serif text-xl sm:text-2xl text-dorado italic leading-snug border-l-2 border-dorado/50 pl-5 text-left">
“Hay personas que buscan su camino. El mío me estaba esperando en casa.”
</blockquote> <p class="mt-4 text-xs tracking-[0.18em] uppercase text-crema/60">
Tarot · Reiki · Acompañamiento consciente
</p> </div> <!-- Editorial Right Column --> <div class="lg:col-span-7 reveal"> <div class="relative max-h-[235px] overflow-hidden lg:max-h-none lg:overflow-visible space-y-6 text-crema/90 text-base sm:text-lg leading-relaxed font-light"> ${SOBRE_MI_PARAGRAPHS.map((item) => renderTemplate`<p${addAttribute(item.inlineClass, "class")}>${item.text}</p>`)} <div class="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-verde via-verde/85 to-transparent" aria-hidden="true"></div> </div> <div class="mt-6 flex justify-center lg:hidden"> <button id="sobre-mi-read-more" type="button" class="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-verde-dark/70 hover:bg-dorado text-dorado hover:text-verde border border-dorado/60 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 shadow-lg cursor-pointer"> <span>Saber más</span> <span aria-hidden="true">✦</span> </button> </div> </div> </div> </div> </section>  <section id="faq" class="py-24 bg-crema"> <div class="max-w-3xl mx-auto px-4 sm:px-6"> <div class="text-center mb-12 reveal"> <div class="flex justify-center mb-3 text-cobre/85"> <svg class="w-14 h-14 sm:w-16 sm:h-16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"> <path d="M16 2 L17.8 12.2 L26 6 L19.8 14.2 L30 16 L19.8 17.8 L26 26 L17.8 19.8 L16 30 L14.2 19.8 L6 26 L12.2 17.8 L2 16 L12.2 14.2 L6 6 L14.2 12.2 Z"></path> </svg> </div> <span class="text-xs font-semibold tracking-[0.24em] uppercase text-cobre">Dudas habituales</span> <h2 class="font-serif text-4xl font-semibold text-verde mt-2">Preguntas Frecuentes</h2> </div> <div class="reveal pt-2" id="faq-list"> ${FAQS.map((faq, idx) => renderTemplate`<div class="faq-card group bg-crema rounded-2xl p-1.5 border border-dorado/50 shadow-[0_-8px_22px_-8px_rgba(15,53,33,0.16)]"> <div class="rounded-xl border border-cobre/25 card-texture relative overflow-hidden"> <!-- Subtle top corners --> <span class="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-dorado/70 pointer-events-none"></span> <span class="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-dorado/70 pointer-events-none"></span> <button type="button"${addAttribute(ROMAN_NUMERALS[idx], "data-faq-roman")}${addAttribute(faq.q, "data-faq-q")}${addAttribute(faq.a, "data-faq-a")} class="faq-trigger w-full flex items-center justify-between gap-4 px-6 pt-5 pb-7 text-left cursor-pointer font-serif text-xl sm:text-2xl font-semibold text-verde group-hover:text-cobre transition-colors duration-300"> <span class="flex items-center gap-3"> <span class="text-xs font-sans font-bold tracking-[0.2em] text-cobre/80"> ${ROMAN_NUMERALS[idx]} </span> <span>${faq.q}</span> </span> <span class="text-cobre text-xl shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">✦</span> </button> </div> </div>`)} </div> </div> </section>  <div id="faq-modal" role="dialog" aria-modal="true" aria-labelledby="faq-modal-question" class="faq-modal fixed inset-0 z-50 bg-verde-dark/70 backdrop-blur-sm flex items-center justify-center p-4"> <div class="faq-modal-card w-full max-w-lg bg-crema rounded-3xl p-2.5 border-2 border-dorado shadow-2xl"> <div class="rounded-[20px] border border-cobre/30 card-texture p-7 sm:p-9 relative"> <span class="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-dorado/80 pointer-events-none"></span> <span class="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-dorado/80 pointer-events-none"></span> <div class="flex items-center justify-between mb-5"> <span id="faq-modal-roman" class="text-xs font-bold tracking-[0.25em] uppercase text-cobre">I</span> <button id="faq-modal-close" type="button" aria-label="Cerrar pregunta" class="w-8 h-8 rounded-full border border-cobre/25 hover:border-verde text-verde/70 hover:text-verde flex items-center justify-center transition-colors cursor-pointer">
✕
</button> </div> <h3 id="faq-modal-question" class="font-serif text-2xl sm:text-3xl font-semibold text-verde mb-4"></h3> <div class="w-12 h-px bg-dorado mb-5"></div> <p id="faq-modal-answer" class="text-sm sm:text-base text-verde/85 leading-relaxed"></p> </div> </div> </div>  <div id="sobre-mi-modal" role="dialog" aria-modal="true" aria-labelledby="sobre-mi-modal-title" class="faq-modal fixed inset-0 z-50 bg-verde-dark/75 backdrop-blur-sm flex items-center justify-center p-4"> <div class="faq-modal-card w-full max-w-2xl bg-crema rounded-3xl p-2.5 border-2 border-dorado shadow-2xl"> <div class="rounded-[20px] border border-cobre/30 card-texture p-6 sm:p-9 relative max-h-[82vh] overflow-y-auto"> <span class="sticky top-0 float-right -mt-1 -mr-1 z-10"> <button id="sobre-mi-modal-close" type="button" aria-label="Cerrar historia" class="w-9 h-9 rounded-full bg-crema/90 backdrop-blur border border-cobre/30 hover:border-verde text-verde/75 hover:text-verde flex items-center justify-center transition-colors shadow-sm cursor-pointer">
✕
</button> </span> <span class="block text-xs font-bold tracking-[0.25em] uppercase text-cobre">Mi Historia</span> <h3 id="sobre-mi-modal-title" class="font-serif text-3xl sm:text-4xl font-semibold text-verde mt-1 mb-4">
Sobre mí
</h3> <div class="w-12 h-px bg-dorado mb-6"></div> <div class="space-y-5 text-sm sm:text-base text-verde/85 leading-relaxed"> ${SOBRE_MI_PARAGRAPHS.map((item) => renderTemplate`<p${addAttribute(item.modalClass, "class")}>${item.text}</p>`)} </div> </div> </div> </div>  <div id="workshop-modal" role="dialog" aria-modal="true" aria-labelledby="workshop-modal-title" class="faq-modal fixed inset-0 z-50 bg-verde-dark/75 backdrop-blur-sm flex items-center justify-center p-4"> <div class="faq-modal-card w-full max-w-lg bg-crema rounded-3xl p-2.5 border-2 border-dorado shadow-2xl"> <div class="rounded-[20px] border border-cobre/30 card-texture p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto"> <span class="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-dorado/80 pointer-events-none"></span> <span class="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-dorado/80 pointer-events-none"></span> <span class="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-dorado/80 pointer-events-none"></span> <div class="flex items-start justify-between gap-3 mb-4"> <div> <span id="workshop-modal-date" class="block text-xs font-bold uppercase tracking-wider text-cobre"></span> <span id="workshop-modal-spots" class="inline-block mt-1.5 px-3 py-1 rounded-full bg-dorado/25 text-verde text-[11px] font-semibold"></span> </div> <button id="workshop-modal-close" type="button" aria-label="Cerrar taller" class="w-8 h-8 rounded-full border border-cobre/25 hover:border-verde text-verde/70 hover:text-verde flex items-center justify-center transition-colors shrink-0 cursor-pointer">
✕
</button> </div> <h3 id="workshop-modal-title" class="font-serif text-3xl font-semibold text-verde mb-1"></h3> <p id="workshop-modal-time" class="text-xs text-verde/70 font-medium mb-4"></p> <div class="w-12 h-px bg-dorado mb-4"></div> <div class="space-y-2 text-sm text-verde/85 mb-6"> <p><strong class="text-verde">Arcano y energía:</strong> <span id="workshop-modal-arcana"></span></p> <p><strong class="text-verde">Práctica:</strong> <span id="workshop-modal-focus"></span></p> <p><strong class="text-verde">Incluye:</strong> <span id="workshop-modal-includes"></span></p> <p id="workshop-modal-note" class="hidden text-xs text-granate font-semibold pt-1"></p> </div> <div class="pt-4 border-t border-cobre/15 flex items-center justify-between gap-4"> <div class="flex items-baseline gap-3"> <div> <span class="text-[11px] text-verde/65 block">Primeras 5 plazas</span> <span id="workshop-modal-early" class="font-serif text-3xl font-semibold text-cobre"></span> </div> <div> <span class="text-[11px] text-verde/65 block">General</span> <span id="workshop-modal-regular" class="font-serif text-xl font-medium text-verde/60 line-through"></span> </div> </div> <a id="workshop-modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center bg-verde hover:bg-verde-light text-crema text-xs font-semibold px-5 py-3 rounded-full transition-colors shadow-sm whitespace-nowrap">
Reservar plaza
</a> </div> </div> </div> </div> ` })} ${renderScript($$result, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro", void 0);

const $$file = "/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
