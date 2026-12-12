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

const manifest = deserializeManifest({"hrefRoot":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/","cacheDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/.astro/","outDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/","srcDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/src/","publicDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/public/","buildClientDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/client/","buildServerDir":"file:///home/albertosanzdev/Projects/pepa-tarot-reiki/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.7SfKXE5K.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/create-checkout-session","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/create-checkout-session\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"create-checkout-session","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/create-checkout-session.ts","pathname":"/api/create-checkout-session","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/api/create-checkout-session@_@ts":"pages/api/create-checkout-session.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_DUgW3b-q.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_Bo0gW72M.mjs","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/components/BookingWidget.astro?astro&type=script&index=0&lang.ts":"_astro/BookingWidget.astro_astro_type_script_index_0_lang.Da22haWH.js","/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts":"_astro/Layout.astro_astro_type_script_index_0_lang.DXbh-HDE.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/albertosanzdev/Projects/pepa-tarot-reiki/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts","const t=document.getElementById(\"mobile-menu-btn\"),c=document.getElementById(\"mobile-menu\");t?.addEventListener(\"click\",()=>{const e=c?.classList.toggle(\"hidden\");t.setAttribute(\"aria-expanded\",String(!e))});document.querySelectorAll(\".mobile-nav-link\").forEach(e=>{e.addEventListener(\"click\",()=>{c?.classList.add(\"hidden\"),t?.setAttribute(\"aria-expanded\",\"false\")})});const n=document.getElementById(\"cookie-banner\");localStorage.getItem(\"pepa_cookies_consent\")||n?.classList.remove(\"hidden\");document.getElementById(\"cookie-accept\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"accepted\"),n?.classList.add(\"hidden\")});document.getElementById(\"cookie-reject\")?.addEventListener(\"click\",()=>{localStorage.setItem(\"pepa_cookies_consent\",\"rejected\"),n?.classList.add(\"hidden\")});"]],"assets":["/_astro/index.7SfKXE5K.css","/_astro/BookingWidget.astro_astro_type_script_index_0_lang.Da22haWH.js","/images/arbol-vida.png","/images/letras-pepa-fuentes.png","/images/logo-pepa-fuentes.png","/images/luna.png","/images/watermarks/watermark-1.jpeg","/images/watermarks/watermark-2.jpeg","/images/watermarks/watermark-3.jpeg","/images/watermarks/watermark-4.jpeg","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"KR5lFbaStDpyD7ssBdxAEUUgbfZwIz75X3xu7sdZzY0="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
