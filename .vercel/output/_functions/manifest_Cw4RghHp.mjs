import 'piccolore';
import { p as decodeKey } from './chunks/astro/server_C3zh_ldy.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_BOueScvZ.mjs';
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

const manifest = deserializeManifest({"hrefRoot":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/","cacheDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/.astro/","outDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/","srcDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/src/","publicDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/public/","buildClientDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/client/","buildServerDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.LZnqsUKI.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/create-checkout-session","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/create-checkout-session\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"create-checkout-session","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/create-checkout-session.ts","pathname":"/api/create-checkout-session","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/api/create-checkout-session@_@ts":"pages/api/create-checkout-session.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_Cw4RghHp.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_Bo0gW72M.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/BookingWidget.astro?astro&type=script&index=0&lang.ts":"_astro/BookingWidget.astro_astro_type_script_index_0_lang.QKwo_23Y.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro?astro&type=script&index=0&lang.ts":"_astro/TarotOracle.astro_astro_type_script_index_0_lang.DYkX-5jt.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts":"_astro/Layout.astro_astro_type_script_index_0_lang.Cm74d2xG.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.DYT7etYf.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/TarotOracle.astro?astro&type=script&index=0&lang.ts","const c=[{roman:\"XVII\",title:\"La Estrella\",message:\"Incluso en mitad del ruido, tu brújula interior sigue intacta. Confía en lo que ya sientes en silencio.\",keyword:\"Claridad · Protección\"},{roman:\"II\",title:\"La Papisa\",message:\"No hace falta correr ni forzar respuestas. Lo que hoy parece oculto se revelará cuando bajes el ritmo.\",keyword:\"Intuición · Escucha\"},{roman:\"I\",title:\"El Mago\",message:\"Ya tienes en tus manos los recursos que necesitas para dar el siguiente paso. El momento empieza al elegirte.\",keyword:\"Impulso · Creatividad\"},{roman:\"XIV\",title:\"La Templanza\",message:\"Tu cuerpo y tu mente piden armonía, no perfección. Permítete soltar lo que ya cumplió su ciclo.\",keyword:\"Equilibrio · Sanación\"},{roman:\"XIX\",title:\"El Sol\",message:\"Después de atravesar el miedo llega la luz limpia. Abre espacio para recibir con gratitud y sin culpa.\",keyword:\"Verdad · Vitalidad\"},{roman:\"III\",title:\"La Emperatriz\",message:\"Nutre lo que quieres ver florecer. Cuidarte a ti misma no es un lujo: es la raíz de todo lo demás.\",keyword:\"Abundancia · Cuidado\"}],o=document.querySelectorAll(\".oracle-card-btn\"),s=document.getElementById(\"oracle-actions\"),d=document.getElementById(\"oracle-reset\");let r=!1;function i(){const e=[...c];for(let a=e.length-1;a>0;a--){const t=Math.floor(Math.random()*(a+1));[e[a],e[t]]=[e[t],e[a]]}return e.slice(0,3)}let l=i();function n(){o.forEach((e,a)=>{const t=l[a];e.querySelector(\".oracle-roman\").textContent=t.roman,e.querySelector(\".oracle-title\").textContent=t.title,e.querySelector(\".oracle-message\").textContent=t.message,e.querySelector(\".oracle-keyword\").textContent=t.keyword,e.classList.remove(\"is-flipped\",\"opacity-45\",\"scale-95\")}),r=!1,s?.classList.add(\"hidden\")}o.forEach(e=>{e.addEventListener(\"click\",()=>{r||(r=!0,e.classList.add(\"is-flipped\"),o.forEach(a=>{a!==e&&a.classList.add(\"opacity-45\",\"scale-95\")}),s?.classList.remove(\"hidden\"))})});d?.addEventListener(\"click\",()=>{l=i(),n()});n();"],["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts","const i=document.getElementById(\"mobile-menu-btn\"),d=document.getElementById(\"mobile-menu\"),n=document.getElementById(\"burger-top\"),c=document.getElementById(\"burger-mid\"),l=document.getElementById(\"burger-bot\");function m(e){d?.classList.toggle(\"is-open\",e),i?.setAttribute(\"aria-expanded\",String(e)),e?(n?.classList.add(\"translate-y-[7px]\",\"rotate-45\"),c?.classList.add(\"opacity-0\",\"scale-x-0\"),l?.classList.add(\"-translate-y-[7px]\",\"-rotate-45\")):(n?.classList.remove(\"translate-y-[7px]\",\"rotate-45\"),c?.classList.remove(\"opacity-0\",\"scale-x-0\"),l?.classList.remove(\"-translate-y-[7px]\",\"-rotate-45\"))}i?.addEventListener(\"click\",()=>{const e=d?.classList.contains(\"is-open\");m(!e)});document.querySelectorAll(\".mobile-nav-link\").forEach(e=>{e.addEventListener(\"click\",()=>m(!1))});const o=document.getElementById(\"cookie-banner\");localStorage.getItem(\"pepa_cookies_consent\")||o?.classList.remove(\"hidden\");document.getElementById(\"cookie-accept\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"accepted\"),o?.classList.add(\"hidden\")});document.getElementById(\"cookie-reject\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"rejected\"),o?.classList.add(\"hidden\")});const r=document.querySelectorAll(\".reveal\");if(\"IntersectionObserver\"in window){const e=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&(s.target.classList.add(\"is-visible\"),e.unobserve(s.target))})},{threshold:.12,rootMargin:\"0px 0px -30px 0px\"});r.forEach(t=>e.observe(t))}else r.forEach(e=>e.classList.add(\"is-visible\"));document.querySelectorAll(\".foil-card\").forEach(e=>{e.addEventListener(\"mousemove\",t=>{const s=e.getBoundingClientRect();e.style.setProperty(\"--mouse-x\",`${t.clientX-s.left}px`),e.style.setProperty(\"--mouse-y\",`${t.clientY-s.top}px`)})});document.querySelectorAll(\".candle-glow\").forEach(e=>{e.addEventListener(\"mousemove\",t=>{const s=e.getBoundingClientRect();e.style.setProperty(\"--glow-x\",`${t.clientX-s.left}px`),e.style.setProperty(\"--glow-y\",`${t.clientY-s.top}px`)})});const a=document.getElementById(\"main-header\");window.addEventListener(\"scroll\",()=>{window.scrollY>36?a?.classList.add(\"shadow-lg\",\"bg-verde\"):a?.classList.remove(\"shadow-lg\",\"bg-verde\")},{passive:!0});"],["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro?astro&type=script&index=0&lang.ts","document.querySelectorAll(\".service-select-trigger\").forEach(e=>{e.addEventListener(\"click\",()=>{const a=e.dataset.selectService;a&&window.dispatchEvent(new CustomEvent(\"pepa:select-service\",{detail:a}))})});const t=document.getElementById(\"faq-modal\"),d=document.getElementById(\"faq-modal-roman\"),o=document.getElementById(\"faq-modal-question\"),c=document.getElementById(\"faq-modal-answer\");function n(){t?.classList.remove(\"is-open\")}document.querySelectorAll(\".faq-trigger\").forEach(e=>{e.addEventListener(\"click\",()=>{d&&(d.textContent=e.dataset.faqRoman||\"\"),o&&(o.textContent=e.dataset.faqQ||\"\"),c&&(c.textContent=e.dataset.faqA||\"\"),t?.classList.add(\"is-open\")})});document.getElementById(\"faq-modal-close\")?.addEventListener(\"click\",n);document.getElementById(\"faq-modal-back\")?.addEventListener(\"click\",n);t?.addEventListener(\"click\",e=>{e.target===t&&n()});window.addEventListener(\"keydown\",e=>{e.key===\"Escape\"&&n()});"]],"assets":["/_astro/index.LZnqsUKI.css","/_astro/BookingWidget.astro_astro_type_script_index_0_lang.QKwo_23Y.js","/images/arbol-vida.png","/images/letras-pepa-fuentes.png","/images/logo-pepa-fuentes.png","/images/luna.png","/images/watermarks/watermark-1.jpeg","/images/watermarks/watermark-2.jpeg","/images/watermarks/watermark-3.jpeg","/images/watermarks/watermark-4.jpeg","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"RtzDUWxf25jaFtIQNfK7aMPy/x7tCV3VDeR6rn3vNuk="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
