# Pepa Fuentes · Tarot y Reiki

Sitio web oficial de **Pepa Fuentes (Tarot y Reiki)** en Alhaurín de la Torre, con reserva directa de sesiones online y presenciales, oráculo interactivo 3D, catálogo de talleres mensuales y precios/pagos adaptados automáticamente según el país de procedencia.

---

## Stack Tecnológico

- **Framework:** [Astro 5](https://astro.build/) (SSR con `@astrojs/vercel`)
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Despliegue:** Vercel

---

## Funcionalidades Implementadas

### 1. Catálogo de Servicios y Talleres (`src/data/catalog.ts`)
- **Consultas de Tarot:** 1 hora y media hora (modalidad Online por Zoom/videollamada o Presencial en Alhaurín de la Torre, con nombre y fecha de nacimiento requeridos).
- **Sesiones de Reiki:** 75 minutos (exclusivamente presencial).
- **Talleres Mensuales 2027 ("El Viaje de los 6 Arcanos"):** Listado de talleres, plazas anticipadas y precios.
- **Preguntas frecuentes (FAQs)** y detalles de ubicación.

### 2. Precios y Métodos de Pago Automáticos por País (`src/lib/geoPricing.ts`, `src/lib/exchangeRates.ts`)
Según las indicaciones de `precios-paises-habla-hispana.pdf`:
- **Detección automática del país:**
  - En producción (Vercel), lee la cabecera HTTP `x-vercel-ip-country` en SSR (`export const prerender = false` en `src/pages/index.astro`).
  - Incluye un selector manual de país en la sección de precios (`?country=XX`) para usuarios con VPN o pruebas en local.
- **Tarifas y moneda local por país:**
  - **España (`ES`):** `50 €` (1 hora) y `30 €` (media hora), presencial u online; Reiki presencial `70 €`.
  - **Latinoamérica y EE. UU. (países distintos de `ES`):** Muestra los precios directamente en la moneda local del país (`ARS`, `MXN`, `COP`, `PEN`, `CLP`, `UYU`, `USD`), aplicando la tarifa online (`30 €` / `20 €`, cobro final en euros) en la franja de tarde de España (`17:00`–`21:00`).
- **Actualización automática del tipo de cambio (`src/lib/exchangeRates.ts`):**
  - Consulta la API pública `https://open.er-api.com/v6/latest/EUR` con caché en memoria de **12 horas** y respaldo automático a valores de referencia si la API no responde.
  - Muestra el equivalente aproximado en la moneda local (`aprox. ... ARS / MXN / COP / PEN / CLP / UYU / USD`) siempre como orientativo, ya que **el cobro se realiza en euros**.
  - En **Argentina (`AR`)**, muestra el aviso legal sobre impuestos en compras con tarjeta en el extranjero.
- **Métodos de pago según país (`src/components/BookingWidget.astro`):**
  - **España:** Bizum, Tarjeta, PayPal y Transferencia.
  - **Fuera de España:** Solo **Tarjeta** y **PayPal** (oculta Bizum, ya que solo opera en España).

### 3. Widget de Reservas y Zona Horaria (`src/components/BookingWidget.astro`)
- Selección de servicio, modalidad, fecha (próximos 14 días excluyendo domingos) y franja horaria con **descanso automático de 15 minutos** entre sesiones y antelación mínima (`4 h` online, `24 h` presencial).
- **Conversión automática a la hora local de la clienta:** Para conexiones internacionales, las franjas de la tarde de España (`Europe/Madrid`) se muestran convertidas automáticamente a la zona horaria del navegador (`Intl.DateTimeFormat`).
- **Resumen dinámico:** Actualiza en tiempo real el precio en `EUR`, el equivalente aproximado en moneda local y la confirmación de reserva.

### 4. Oráculo Interactivo 3D (`src/components/TarotOracle.astro`)
- Experiencia interactiva de tirada de carta del Tarot con animación 3D.

---

## Variables de Entorno

Copia `.env.example` a `.env`:

```env
PUBLIC_SITE_URL=http://localhost:4321
```

---

## Desarrollo Local y Pruebas

```bash
npm install
npm run dev
```

Para probar los precios, horarios en zona local y métodos de pago de otros países en local, añade `?country=XX` a la URL:
- España: `http://localhost:4321/?country=ES`
- Argentina: `http://localhost:4321/?country=AR`
- México: `http://localhost:4321/?country=MX`
- Colombia: `http://localhost:4321/?country=CO`
- Perú: `http://localhost:4321/?country=PE`
- Chile: `http://localhost:4321/?country=CL`
- Uruguay: `http://localhost:4321/?country=UY`
- EE. UU.: `http://localhost:4321/?country=US`

### Build de producción

```bash
npm run build
```
