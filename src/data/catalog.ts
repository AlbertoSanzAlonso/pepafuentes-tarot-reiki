export interface Service {
  id: string;
  name: string;
  subtitle: string;
  durationMinutes: number;
  price: number;
  modalities: ('online' | 'presencial')[];
  minAdvanceHoursOnline?: number;
  minAdvanceHoursPresencial: number;
  requiresBirthDate: boolean;
  description: string;
  highlights: string[];
  badge?: string;
}

export interface Workshop {
  id: string;
  title: string;
  dateISO: string;
  startDateTimeISO?: string;
  endDateTimeISO?: string;
  dateDisplay: string;
  timeDisplay: string;
  arcana: string;
  focus: string;
  includes: string;
  priceRegular: number;
  priceEarly: number;
  earlySpotsTotal: number;
  earlySpotsLeft: number;
  capacityNote?: string;
}

export const SERVICES: Service[] = [
  {
    id: 'tarot-60',
    name: 'Tarot · Consulta de 1 hora',
    subtitle: 'Lectura profunda y acompañamiento',
    durationMinutes: 60,
    price: 50,
    modalities: ['online', 'presencial'],
    minAdvanceHoursOnline: 4,
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: true,
    badge: 'Más solicitada',
    description:
      'Una sesión completa para escuchar lo que las cartas tienen que decirte. Sin prisas, desde la presencia y el respeto a tu proceso.',
    highlights: [
      'Online (Zoom o videollamada) o Presencial en Alhaurín de la Torre (Viveros de Empresas o Cuesta del Palmar)',
      'Necesitamos tu nombre y fecha de nacimiento',
      'Antelación mínima: 4h online · 24h presencial',
    ],
  },
  {
    id: 'tarot-30',
    name: 'Tarot · Consulta de media hora',
    subtitle: 'Claridad para una cuestión concreta',
    durationMinutes: 30,
    price: 30,
    modalities: ['online', 'presencial'],
    minAdvanceHoursOnline: 4,
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: true,
    description:
      'Ideal cuando necesitas orientación sobre un tema específico, tomar una decisión o recibir un mensaje claro en 30 minutos.',
    highlights: [
      'Online (Zoom o videollamada) o Presencial en Alhaurín de la Torre (Viveros de Empresas o Cuesta del Palmar)',
      'Necesitamos tu nombre y fecha de nacimiento',
      'Antelación mínima: 4h online · 24h presencial',
    ],
  },
  {
    id: 'reiki-75',
    name: 'Reiki · Sesión de 75 minutos',
    subtitle: 'Sanación energética y equilibrio corporal',
    durationMinutes: 75,
    price: 70,
    modalities: ['presencial'],
    minAdvanceHoursPresencial: 24,
    requiresBirthDate: false,
    badge: 'Solo presencial',
    description:
      'Sesión presencial de 75 minutos para soltar lo que el cuerpo guarda, calmar la mente y restaurar tu energía vital en un espacio seguro.',
    highlights: [
      'Exclusivamente presencial en Alhaurín de la Torre (Viveros de Empresas o Cuesta del Palmar)',
      'Duración extendida de 75 minutos',
      'Antelación mínima de 24 horas',
    ],
  },
  {
    id: 'test',
    name: 'Test · Prueba de pago',
    subtitle: 'Servicio simbólico para pruebas de pasarela',
    durationMinutes: 1,
    price: 0.01,
    modalities: ['online', 'presencial'],
    minAdvanceHoursOnline: 0,
    minAdvanceHoursPresencial: 0,
    requiresBirthDate: false,
    badge: 'Pruebas',
    description:
      'Servicio de prueba con importe simbólico de 0,01 € para verificar el flujo de reserva y pago.',
    highlights: [
      'Importe simbólico: 0,01 €',
      'Disponible online y presencial para pruebas',
    ],
  },
];

export const WORKSHOPS_2027: Workshop[] = [
  {
    id: 'manifiesta',
    title: 'MANIFIESTA',
    dateISO: '2027-01-23',
    startDateTimeISO: '2027-01-23T10:00:00+01:00',
    endDateTimeISO: '2027-01-23T12:30:00+01:00',
    dateDisplay: 'Sábado 23 de enero de 2027',
    timeDisplay: '10:00 – 12:30',
    arcana: 'El Mago + Chakra Raíz',
    focus: 'Yoga + Tarot',
    includes: 'Desayuno incluido',
    priceRegular: 45,
    priceEarly: 35,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
  },
  {
    id: 'renacer',
    title: 'RENACER',
    dateISO: '2027-02-20',
    startDateTimeISO: '2027-02-20T10:00:00+01:00',
    endDateTimeISO: '2027-02-20T13:00:00+01:00',
    dateDisplay: 'Sábado 20 de febrero de 2027',
    timeDisplay: '10:00 – 13:00 (provisional)',
    arcana: 'La Papisa + Chakra Sacro',
    focus: 'Tarot + Reiki + Riman',
    includes: 'Sesión de 3 horas',
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
  },
  {
    id: 'florece',
    title: 'FLORECE',
    dateISO: '2027-03-20',
    startDateTimeISO: '2027-03-20T10:00:00+01:00',
    endDateTimeISO: '2027-03-20T12:30:00+01:00',
    dateDisplay: 'Sábado 20 de marzo de 2027',
    timeDisplay: '10:00 – 12:30',
    arcana: 'La Emperatriz + Yoga de Útero',
    focus: 'Velas y Olores',
    includes: 'Merienda de primavera incluida',
    priceRegular: 55,
    priceEarly: 45,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
  },
  {
    id: 'construyo',
    title: 'CONSTRUYO',
    dateISO: '2027-04-24',
    dateDisplay: 'Sábado 24 de abril de 2027',
    timeDisplay: 'Hora por confirmar (3h 30min)',
    arcana: 'El Emperador',
    focus: 'Tarot + Scrapbooking + PNL',
    includes: 'Merienda y material incluidos',
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
    capacityNote: 'Aforo reducido de 8 a 10 personas',
  },
  {
    id: 'bendigo',
    title: 'BENDIGO',
    dateISO: '2027-05-22',
    dateDisplay: 'Sábado 22 de mayo de 2027',
    timeDisplay: 'Hora por confirmar (3h)',
    arcana: 'El Papa + Honrar al Linaje',
    focus: 'Tarot + Cacao Ceremonial',
    includes: 'Cacao ceremonial y merienda incluidos',
    priceRegular: 65,
    priceEarly: 55,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
  },
  {
    id: 'me-elijo',
    title: 'ME ELIJO',
    dateISO: '2027-06-19',
    dateDisplay: 'Sábado 19 de junio de 2027',
    timeDisplay: 'Hora por confirmar (3h)',
    arcana: 'Los Enamorados',
    focus: 'Tarot + Riman + Amor Propio',
    includes: 'Ritual Riman y desayuno incluidos',
    priceRegular: 75,
    priceEarly: 60,
    earlySpotsTotal: 5,
    earlySpotsLeft: 5,
  },
];

export const WORKSHOP_VENUE = {
  name: 'Viveros de Empresas, Sala 9',
  address: 'C. Isaac Albéniz, 1, 29130 Alhaurín de la Torre, Málaga',
  cycleNote:
    'Ciclo mensual con entrada libre cada mes: cada taller se puede hacer solo, sin haber venido al anterior, y quien complete el ciclo recibe un regalo especial.',
};

const WORKSHOP_ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const;

export interface UpcomingWorkshop extends Workshop {
  roman: string;
}

/** Returns YYYY-MM-DD in Europe/Madrid timezone. */
export function getMadridDateISO(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Filters out workshops whose scheduled date has already passed in Europe/Madrid. */
export function getUpcomingWorkshops(now: Date = new Date()): UpcomingWorkshop[] {
  const todayISO = getMadridDateISO(now);
  return WORKSHOPS_2027.map((workshop, index) => ({
    ...workshop,
    roman: WORKSHOP_ROMAN_NUMERALS[index] ?? String(index + 1),
  })).filter((workshop) => workshop.dateISO >= todayISO);
}

export const FAQS = [
  {
    q: '¿Puedo cambiar mi cita?',
    a: 'Sí, el cambio de día es totalmente gratis hasta 24 horas antes de la sesión. Con menos de 24 horas, o si no te presentas, no se devuelve el importe.',
  },
  {
    q: '¿Con cuánta antelación debo reservar?',
    a: 'El mínimo es de 24 horas para sesiones presenciales (Tarot presencial y Reiki) y de 4 horas para Tarot online.',
  },
  {
    q: '¿Cómo puedo pagar?',
    a: 'Puedes pagar cómodamente en el mismo paso de la reserva mediante Bizum, PayPal, transferencia o tarjeta bancaria (a través de TPV virtual Redsys).',
  },
  {
    q: '¿Qué datos necesito para una consulta de Tarot?',
    a: 'Al reservar tu consulta de Tarot te pediremos tu nombre y tu fecha de nacimiento para preparar la lectura.',
  },
  {
    q: '¿Dónde son las sesiones presenciales y los talleres?',
    a: 'Las sesiones presenciales (Tarot y Reiki) se realizan en Alhaurín de la Torre en dos ubicaciones: Viveros de Empresas (Sala 9, C. Isaac Albéniz, 1) y Cuesta del Palmar (Sol Andalusí). Los talleres mensuales 2027 se celebran en Viveros de Empresas, Sala 9.',
  },
];

export const SCHEDULE_RULES = {
  weekdays: {
    morning: { start: 9 * 60, end: 14 * 60 }, // 9:00 - 14:00
    afternoon: { start: 17 * 60, end: 21 * 60 }, // 17:00 - 21:00
  },
  saturday: {
    morning: { start: 10 * 60, end: 14 * 60 }, // 10:00 - 14:00
  },
  breakMinutes: 15,
};
