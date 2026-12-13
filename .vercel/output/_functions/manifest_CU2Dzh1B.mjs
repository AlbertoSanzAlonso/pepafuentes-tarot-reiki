import 'piccolore';
import { q as decodeKey } from './chunks/astro/server_CtUFC_y8.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_nCyrR1W_.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/","cacheDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/.astro/","outDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/","srcDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/src/","publicDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/public/","buildClientDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/client/","buildServerDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.Ce5U_F5g.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CU2Dzh1B.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_ClPkHIJo.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/BookingWidget.astro?astro&type=script&index=0&lang.ts":"_astro/BookingWidget.astro_astro_type_script_index_0_lang.47Nh4c3r.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro?astro&type=script&index=0&lang.ts":"_astro/TarotOracle.astro_astro_type_script_index_0_lang.CVQpZnbu.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts":"_astro/Layout.astro_astro_type_script_index_0_lang.Cm74d2xG.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.B4I3wBwn.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro?astro&type=script&index=0&lang.ts","const v=[{roman:\"XVII\",title:\"La Estrella\",message:\"Incluso en mitad del ruido, tu brújula interior sigue intacta. Confía en lo que ya sientes en silencio.\",keyword:\"Claridad · Protección\"},{roman:\"II\",title:\"La Papisa\",message:\"No hace falta correr ni forzar respuestas. Lo que hoy parece oculto se revelará cuando bajes el ritmo.\",keyword:\"Intuición · Escucha\"},{roman:\"I\",title:\"El Mago\",message:\"Ya tienes en tus manos los recursos que necesitas para dar el siguiente paso. El momento empieza al elegirte.\",keyword:\"Impulso · Creatividad\"},{roman:\"XIV\",title:\"La Templanza\",message:\"Tu cuerpo y tu mente piden armonía, no perfección. Permítete soltar lo que ya cumplió su ciclo.\",keyword:\"Equilibrio · Sanación\"},{roman:\"XIX\",title:\"El Sol\",message:\"Después de atravesar el miedo llega la luz limpia. Abre espacio para recibir con gratitud y sin culpa.\",keyword:\"Verdad · Vitalidad\"},{roman:\"III\",title:\"La Emperatriz\",message:\"Nutre lo que quieres ver florecer. Cuidarte a ti misma no es un lujo: es la raíz de todo lo demás.\",keyword:\"Abundancia · Cuidado\"}],r=document.querySelectorAll(\".oracle-card-btn\"),i=document.querySelectorAll(\".oracle-mobile-card-btn\"),c=document.getElementById(\"oracle-actions\"),k=document.getElementById(\"oracle-reset\"),l=document.getElementById(\"oracle-modal\"),m=document.getElementById(\"oracle-modal-roman\"),u=document.getElementById(\"oracle-modal-title\"),y=document.getElementById(\"oracle-modal-message\"),f=document.getElementById(\"oracle-modal-keyword\");let a=!1,s=null;function p(){const e=[...v];for(let t=e.length-1;t>0;t--){const o=Math.floor(Math.random()*(t+1));[e[t],e[o]]=[e[o],e[t]]}return e.slice(0,3)}let d=p();function I(e){const t=d[e];t&&(m&&(m.textContent=t.roman),u&&(u.textContent=t.title),y&&(y.textContent=t.message),f&&(f.textContent=t.keyword),l?.classList.add(\"is-open\"),document.body.style.overflow=\"hidden\")}function n(){l?.classList.remove(\"is-open\"),document.body.style.overflow=\"\"}function E(){r.forEach((e,t)=>{const o=d[t];e.querySelector(\".oracle-roman\").textContent=o.roman,e.querySelector(\".oracle-title\").textContent=o.title,e.querySelector(\".oracle-message\").textContent=o.message,e.querySelector(\".oracle-keyword\").textContent=o.keyword,e.classList.remove(\"is-flipped\",\"opacity-45\",\"pointer-events-none\"),e.disabled=!1}),i.forEach(e=>{e.disabled=!1,e.classList.remove(\"pointer-events-none\"),e.closest(\".faq-card\")?.classList.remove(\"opacity-45\",\"is-locked\",\"pointer-events-none\")}),a=!1,s=null,c?.classList.add(\"hidden\")}function g(){n(),d=p(),E()}r.forEach(e=>{e.addEventListener(\"click\",()=>{a||(a=!0,s=Number(e.getAttribute(\"data-card-index\")),e.classList.add(\"is-flipped\"),r.forEach(t=>{t!==e&&(t.classList.add(\"opacity-45\",\"pointer-events-none\"),t.disabled=!0)}),c?.classList.remove(\"hidden\"))})});i.forEach(e=>{e.addEventListener(\"click\",()=>{const t=Number(e.dataset.cardIndex??0);a&&s!==t||(a||(a=!0,s=t,i.forEach(o=>{o!==e&&(o.disabled=!0,o.classList.add(\"pointer-events-none\"),o.closest(\".faq-card\")?.classList.add(\"opacity-45\",\"is-locked\",\"pointer-events-none\"))}),c?.classList.remove(\"hidden\")),I(t))})});k?.addEventListener(\"click\",g);document.getElementById(\"oracle-modal-reset\")?.addEventListener(\"click\",g);document.getElementById(\"oracle-modal-close\")?.addEventListener(\"click\",n);document.getElementById(\"oracle-modal-book\")?.addEventListener(\"click\",n);l?.addEventListener(\"click\",e=>{e.target===l&&n()});window.addEventListener(\"keydown\",e=>{e.key===\"Escape\"&&n()});E();"],["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts","const i=document.getElementById(\"mobile-menu-btn\"),d=document.getElementById(\"mobile-menu\"),n=document.getElementById(\"burger-top\"),c=document.getElementById(\"burger-mid\"),l=document.getElementById(\"burger-bot\");function m(e){d?.classList.toggle(\"is-open\",e),i?.setAttribute(\"aria-expanded\",String(e)),e?(n?.classList.add(\"translate-y-[7px]\",\"rotate-45\"),c?.classList.add(\"opacity-0\",\"scale-x-0\"),l?.classList.add(\"-translate-y-[7px]\",\"-rotate-45\")):(n?.classList.remove(\"translate-y-[7px]\",\"rotate-45\"),c?.classList.remove(\"opacity-0\",\"scale-x-0\"),l?.classList.remove(\"-translate-y-[7px]\",\"-rotate-45\"))}i?.addEventListener(\"click\",()=>{const e=d?.classList.contains(\"is-open\");m(!e)});document.querySelectorAll(\".mobile-nav-link\").forEach(e=>{e.addEventListener(\"click\",()=>m(!1))});const o=document.getElementById(\"cookie-banner\");localStorage.getItem(\"pepa_cookies_consent\")||o?.classList.remove(\"hidden\");document.getElementById(\"cookie-accept\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"accepted\"),o?.classList.add(\"hidden\")});document.getElementById(\"cookie-reject\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"rejected\"),o?.classList.add(\"hidden\")});const r=document.querySelectorAll(\".reveal\");if(\"IntersectionObserver\"in window){const e=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&(s.target.classList.add(\"is-visible\"),e.unobserve(s.target))})},{threshold:.12,rootMargin:\"0px 0px -30px 0px\"});r.forEach(t=>e.observe(t))}else r.forEach(e=>e.classList.add(\"is-visible\"));document.querySelectorAll(\".foil-card\").forEach(e=>{e.addEventListener(\"mousemove\",t=>{const s=e.getBoundingClientRect();e.style.setProperty(\"--mouse-x\",`${t.clientX-s.left}px`),e.style.setProperty(\"--mouse-y\",`${t.clientY-s.top}px`)})});document.querySelectorAll(\".candle-glow\").forEach(e=>{e.addEventListener(\"mousemove\",t=>{const s=e.getBoundingClientRect();e.style.setProperty(\"--glow-x\",`${t.clientX-s.left}px`),e.style.setProperty(\"--glow-y\",`${t.clientY-s.top}px`)})});const a=document.getElementById(\"main-header\");window.addEventListener(\"scroll\",()=>{window.scrollY>36?a?.classList.add(\"shadow-lg\",\"bg-verde\"):a?.classList.remove(\"shadow-lg\",\"bg-verde\")},{passive:!0});"],["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro?astro&type=script&index=0&lang.ts","document.querySelectorAll(\".service-select-trigger\").forEach(e=>{e.addEventListener(\"click\",()=>{const o=e.dataset.selectService;o&&window.dispatchEvent(new CustomEvent(\"pepa:select-service\",{detail:o}))})});const s=document.getElementById(\"faq-modal\"),m=document.getElementById(\"faq-modal-roman\"),r=document.getElementById(\"faq-modal-question\"),f=document.getElementById(\"faq-modal-answer\");function c(){s?.classList.remove(\"is-open\")}document.querySelectorAll(\".faq-trigger\").forEach(e=>{e.addEventListener(\"click\",()=>{m&&(m.textContent=e.dataset.faqRoman||\"\"),r&&(r.textContent=e.dataset.faqQ||\"\"),f&&(f.textContent=e.dataset.faqA||\"\"),s?.classList.add(\"is-open\")})});document.getElementById(\"faq-modal-close\")?.addEventListener(\"click\",c);s?.addEventListener(\"click\",e=>{e.target===s&&c()});const d=document.getElementById(\"sobre-mi-modal\");function B(){d?.classList.add(\"is-open\"),document.body.style.overflow=\"hidden\"}function l(){d?.classList.remove(\"is-open\"),document.body.style.overflow=\"\"}document.getElementById(\"sobre-mi-read-more\")?.addEventListener(\"click\",B);document.getElementById(\"sobre-mi-modal-close\")?.addEventListener(\"click\",l);d?.addEventListener(\"click\",e=>{e.target===d&&l()});const a=document.getElementById(\"workshop-modal\"),u=document.getElementById(\"workshop-modal-date\"),w=document.getElementById(\"workshop-modal-spots\"),y=document.getElementById(\"workshop-modal-title\"),p=document.getElementById(\"workshop-modal-time\"),E=document.getElementById(\"workshop-modal-arcana\"),k=document.getElementById(\"workshop-modal-focus\"),h=document.getElementById(\"workshop-modal-includes\"),n=document.getElementById(\"workshop-modal-note\"),g=document.getElementById(\"workshop-modal-early\"),v=document.getElementById(\"workshop-modal-regular\"),I=document.getElementById(\"workshop-modal-wa\");function i(){a?.classList.remove(\"is-open\"),document.body.style.overflow=\"\"}document.querySelectorAll(\".workshop-trigger\").forEach(e=>{e.addEventListener(\"click\",()=>{const o=e.dataset.workshop;if(!o)return;const t=JSON.parse(o);u&&(u.textContent=`${t.roman} · ${t.dateDisplay}`),w&&(w.textContent=`${t.earlySpotsLeft} plazas promo`),y&&(y.textContent=t.title),p&&(p.textContent=t.timeDisplay),E&&(E.textContent=t.arcana),k&&(k.textContent=t.focus),h&&(h.textContent=t.includes),n&&(t.capacityNote?(n.textContent=`✦ ${t.capacityNote}`,n.classList.remove(\"hidden\")):n.classList.add(\"hidden\")),g&&(g.textContent=`${t.priceEarly} €`),v&&(v.textContent=`${t.priceRegular} €`),I&&(I.href=t.waHref),a?.classList.add(\"is-open\"),document.body.style.overflow=\"hidden\"})});document.getElementById(\"workshop-modal-close\")?.addEventListener(\"click\",i);a?.addEventListener(\"click\",e=>{e.target===a&&i()});window.addEventListener(\"keydown\",e=>{e.key===\"Escape\"&&(c(),l(),i())});"]],"assets":["/_astro/index.Ce5U_F5g.css","/_astro/BookingWidget.astro_astro_type_script_index_0_lang.47Nh4c3r.js","/images/arbol-vida.png","/images/letras-pepa-fuentes.png","/images/logo-pepa-fuentes.png","/images/luna.png","/images/pepa-sobre-mi.webp","/images/watermarks/watermark-1.jpeg","/images/watermarks/watermark-2.jpeg","/images/watermarks/watermark-3.jpeg","/images/watermarks/watermark-4.jpeg"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"qDHBYjhpB4gsIBDRVm2ToeSKREmJ8l/CPDi7S9pGjgc="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
