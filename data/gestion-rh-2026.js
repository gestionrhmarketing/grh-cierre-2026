/**
 * Datos aprobados para proyección — Gestión RH | Cierre anual 2026
 * Fuente: Reporte de apoyo para presentación ejecutiva · Corte enero–noviembre 2026 (6 págs.).
 * Sin nombres de clientes ni detalles operativos confidenciales.
 */

export const PRESENTATION_DATA = Object.freeze({
  brand: {
    id: 'gestion-rh',
    group: 'Grupo DASS',
    name: 'Gestión RH',
    documentTitle: 'Gestión RH | Cierre anual 2026',
    areas: ['Ventas', 'Capacitación', 'Reclutamiento y Selección'],
  },

  meta: {
    year: 2026,
    comparisonYear: 2025,
    currency: 'MXN',
    financialPeriod: 'Enero–noviembre 2025 vs. enero–noviembre 2026',
    financialPeriodShort: 'Enero–noviembre de ambos años',
  },

  chapters: [
    // 01. Portada
    {
      id: 'portada',
      index: 1,
      label: 'Portada',
      kicker: 'Presentación ejecutiva',
      title: 'Cierre anual',
      titleItalic: '2026',
      subtitle: 'Ventas · Capacitación · Reclutamiento y Selección',
      periodNote: 'Periodo comparativo: enero–noviembre 2025 vs. enero–noviembre 2026',
    },

    // 02. Facturación 2025 y 2026 (comparativo anual + base para desglose mes por mes)
    {
      id: 'facturacion',
      index: 2,
      label: 'Facturación 25–26',
      kicker: '01 · Facturación 2025 y 2026',
      title: 'Facturación 2025 y 2026',
      periodLabel: 'Enero–noviembre de ambos años · Desglose anual y mensual',
      revenue: {
        previous: 2425742.86,
        current: 4718322.24,
        diff: 2292579.38,
        growthPct: 94.5,
        goalAmount: 3032178.58,
        goalAttainmentPct: 155.6,
        unit: 'MXN',
      },
      areas: [
        { name: 'Capacitación GRH', amount: 2980501.32, growth: '+47.0%' },
        { name: 'Reclutamiento y Selección (ESE)', amount: 1629847.07, growth: '+309.7%' },
        { name: 'Consultoría GRH', amount: 107973.85, growth: 'Nueva en 2026' },
      ],
    },

    // 03. Desglose mes por mes (Facturación 2025 vs 2026)
    {
      id: 'desglose-mensual',
      index: 3,
      label: 'Desglose mes a mes',
      kicker: '01.5 · Desglose mes por mes',
      title: 'Facturación 2025 vs. 2026 mes por mes',
      periodLabel: 'Corte enero–noviembre · Misma escala en MXN',
      summary: '2026 superó a 2025 en 8 de 11 meses (+$2,292,579.38 MXN acumulados)',
      scaleMax: 750000,
      unit: 'MXN',
      months: [
        { short: 'Ene', name: 'Enero', y2025: 27497.00, y2026: 401224.86, diff: 373727.86, highlight: false },
        { short: 'Feb', name: 'Febrero', y2025: 214286.50, y2026: 212626.00, diff: -1660.50, highlight: false },
        { short: 'Mar', name: 'Marzo', y2025: 120184.78, y2026: 226414.00, diff: 106229.22, highlight: false },
        { short: 'Abr', name: 'Abril', y2025: 359568.00, y2026: 318358.30, diff: -41209.70, highlight: false },
        { short: 'May', name: 'Mayo', y2025: 14564.00, y2026: 698072.92, diff: 683508.92, highlight: true, rank: 'Mejor mes' },
        { short: 'Jun', name: 'Junio', y2025: 383432.00, y2026: 377447.00, diff: -5985.00, highlight: false },
        { short: 'Jul', name: 'Julio', y2025: 207213.63, y2026: 535925.31, diff: 328711.68, highlight: false },
        { short: 'Ago', name: 'Agosto', y2025: 241059.00, y2026: 449239.00, diff: 208180.00, highlight: false },
        { short: 'Sep', name: 'Septiembre', y2025: 319530.00, y2026: 621043.85, diff: 301513.85, highlight: true, rank: 'Segundo pico' },
        { short: 'Oct', name: 'Octubre', y2025: 323904.75, y2026: 582129.00, diff: 258224.25, highlight: false },
        { short: 'Nov', name: 'Noviembre', y2025: 214503.20, y2026: 295842.00, diff: 81338.80, highlight: false },
      ],
      highlights: [
        { month: 'Mayo', amount: 698072.92, diff: 683508.92 },
        { month: 'Septiembre', amount: 621043.85, diff: 301513.85 },
      ],
      profitability: {
        profit2025: 1734795.87,
        profit2026: 2572093.85,
        profitGrowthPct: 48.3,
        margin2025: 71.5,
        margin2026: 54.5,
        marginDeltaPP: -17.0,
      },
      note: 'Solo febrero, abril y junio quedaron debajo de 2025. Utilidad final: $2,572,093.85 MXN (+48.3%); margen: 71.5% → 54.5% (−17 p.p.).',
    },

    // 04. Ingresos 2025 vs 2026 (Mes por mes) — Solo GRH
    {
      id: 'ingresos-mensual',
      index: 4,
      label: 'Ingresos 25 vs 26',
      kicker: '02 · Ingresos 2025 vs. 2026 (Mes por mes)',
      title: 'Ingresos efectivamente cobrados (GRH)',
      summary: 'Cobranza acumulada enero–noviembre: $2,985,656.99 MXN en 2026 frente a $3,229,160.79 MXN en 2025 (−7.5%)',
      total2025: 3229160.79,
      total2026: 2985656.99,
      diff: -243503.80,
      diffPct: -7.5,
      scaleMax: 650000,
      unit: 'MXN',
      months: [
        { short: 'Ene', y2025: 259682.82, y2026: 173259.22, highlight: false },
        { short: 'Feb', y2025: 361373.00, y2026: 301697.06, highlight: false },
        { short: 'Mar', y2025: 106563.14, y2026: 357568.61, highlight: false },
        { short: 'Abr', y2025: 521536.00, y2026: 166468.10, highlight: false },
        { short: 'May', y2025: 47982.24, y2026: 24157.00, highlight: false },
        { short: 'Jun', y2025: 185736.00, y2026: 540648.72, highlight: true },
        { short: 'Jul', y2025: 277337.44, y2026: 229529.20, highlight: false },
        { short: 'Ago', y2025: 345955.50, y2026: 342643.98, highlight: false },
        { short: 'Sep', y2025: 244400.79, y2026: 342402.97, highlight: false },
        { short: 'Oct', y2025: 635695.37, y2026: 267742.31, highlight: false },
        { short: 'Nov', y2025: 242898.49, y2026: 239539.82, highlight: false },
      ],
      note: '2026 superó a 2025 en 3 de 11 meses (marzo, junio y septiembre). Pico de cobranza 2026 en junio ($540,648.72 MXN).',
    },

    // 05. Número de Servicios (Normas entregadas, Cursos impartidos, Clientes de RH vs 2025)
    {
      id: 'servicios',
      index: 5,
      label: 'Número de servicios',
      kicker: '03 · Número de servicios',
      title: 'Servicios entregados en 2026',
      periodLabel: 'Cursos impartidos, servicios de RH y normas (comparado con 2025)',
      courses: {
        previous: 194,
        current: 263,
        delta: 69,
        growthPct: 35.6,
        peaks: 'Junio (45) · Julio (42)',
      },
      rhServices: {
        studies: 142,
        psychometric: 20,
        polygraph: 12,
        kits: 8,
        externalHires: 9,
        internalHires: 6,
      },
      clientsRH: {
        total2026: 42,
        note: '42 clientes atendidos en 2026 (sin cifra base de clientes 2025 en reporte)',
      },
      norms: {
        label: 'Proyecto NOM-035 en distintas ubicaciones',
      },
    },

    // 05. Metas 2026
    {
      id: 'metas-2026',
      index: 5,
      label: 'Metas 2026',
      kicker: '04 · Metas 2026',
      title: 'Qué nos propusimos y qué logramos',
      periodLabel: 'Cumplimiento reportado en 2026',
      revenueGoal: {
        targetLabel: 'Incrementar 25% la facturación ($3,032,178.58 MXN)',
        actual: 4718322.24,
        attainmentPct: 155.6,
        growthPct: 94.5,
      },
      clientsGoal: {
        targetLabel: 'Incorporar clientes nuevos durante el año',
        actual: 17,
        attainmentPct: 70.83,
        resultLabel: '17 clientes nuevos incorporados',
      },
      otherAreasNote: 'Capacitación (263 cursos, +35.6%) y Reclutamiento y Selección (142 estudios, 9 ingresos externos y 6 internos) no tenían meta numérica inicial; se evalúan por volumen y crecimiento comparativo.',
    },

    // 06. Volumen y Cartera atendida en el 2026
    {
      id: 'cartera',
      index: 6,
      label: 'Volumen y cartera',
      kicker: '05 · Volumen y cartera atendida en 2026',
      title: 'Alcance comercial y recurrencia',
      periodLabel: 'Cartera consolidada 2026 · Gestión RH',
      clientsTotal: 42,
      clientsRecurring: 21,
      clientsNew: 17,
      areasVolume: [
        { name: 'Capacitación GRH', revenue: 2980501.32, sharePct: 63.2, growth: '+47.0%' },
        { name: 'Reclutamiento y Selección (ESE)', revenue: 1629847.07, sharePct: 34.5, growth: '+309.7%' },
        { name: 'Consultoría GRH', revenue: 107973.85, sharePct: 2.3, growth: 'Nueva en 2026' },
      ],
      note: 'La mitad de la cartera atendida (21 de 42 clientes) contrató más de una vez durante 2026, junto con la ampliación geográfica de estudios socioeconómicos.',
    },

    // 07. Cuántas personas éramos en 2025 y cuántas somos en 2026
    {
      id: 'personas',
      index: 7,
      label: 'Equipo 25 vs 26',
      kicker: '06 · Equipo de trabajo',
      title: 'Cuántas personas éramos y cuántas somos',
      periodLabel: 'Estructura del equipo · 2025 vs. 2026',
      y2025: {
        display: '3',
        label: '3 personas en 2025',
        note: 'Estructura inicial de 3 personas en 2025.',
      },
      y2026: {
        display: '5',
        label: '5 personas en 2026',
        note: 'Estructura actual consolidada operando Ventas, Capacitación, Reclutamiento y Consultoría.',
      },
    },

    // 08. Qué aprendimos en el 2026
    {
      id: 'aprendizaje',
      index: 8,
      label: 'Qué aprendimos',
      kicker: '07 · Qué aprendimos en el 2026',
      title: 'Orden, seguimiento y trabajo coordinado',
      periodLabel: 'Aprendizaje principal y reto operativo 2026',
      coreLearning: 'Fortalecer la planeación, el seguimiento y la comunicación entre áreas permite anticiparnos a las necesidades de los clientes, mejorar la continuidad de los servicios y convertir los esfuerzos en resultados medibles.',
      pillars: [
        { name: 'Planeación', desc: 'Anticiparnos a las necesidades de nuestros clientes y distribuir cargas de trabajo.' },
        { name: 'Seguimiento', desc: 'Mantener activos los procesos, vacantes y entregables hasta concretar resultados.' },
        { name: 'Comunicación', desc: 'Trabajar de manera coordinada entre Ventas, Capacitación y R&S.' },
        { name: 'Medición', desc: 'Conocer el impacto de nuestras actividades y cuidar el margen mediante indicadores.' },
        { name: 'Trabajo en equipo', desc: 'Reconocer que cada área contribuye directamente al resultado global.' },
      ],
    },

    // 09. Porcentaje de Crecimiento vs. el año anterior
    {
      id: 'crecimiento',
      index: 9,
      label: 'Crecimiento vs 2025',
      kicker: '08 · Porcentaje de crecimiento vs. el año anterior',
      title: 'Crecimiento 2026 frente a 2025',
      periodLabel: 'Variación interanual · Enero–noviembre',
      headlinePct: '+94.5%',
      headlineLabel: 'Crecimiento total de facturación',
      metrics: [
        { label: 'Reclutamiento y Selección (facturación)', value: '+309.7%', pctBar: 100, negative: false },
        { label: 'Facturación total Gestión RH', value: '+94.5%', pctBar: 62, negative: false },
        { label: 'Capacitación GRH (facturación)', value: '+47.0%', pctBar: 35, negative: false },
        { label: 'Cursos impartidos (194 → 263)', value: '+35.6%', pctBar: 28, negative: false },
      ],
    },

    // 10. Metas para el 2027
    {
      id: 'metas-2027',
      index: 10,
      label: 'Metas 2027',
      kicker: '09 · Metas para el 2027',
      title: 'Prioridades y metas propuestas para 2027',
      periodLabel: 'Plan de consolidación · Propuestas cuantificables sujetas a validación',
      areaPriorities: [
        { area: 'Ventas', goal: 'Fortalecer la planeación comercial y el seguimiento de clientes.' },
        { area: 'Capacitación', goal: 'Incrementar servicios y fortalecer la programación.' },
        { area: 'Reclutamiento', goal: 'Implementar CRM para vacantes, candidatos y tiempos de cobertura.' },
        { area: 'Operación', goal: 'Mejorar la programación de servicios y seguimiento de entregables.' },
        { area: 'Equipo', goal: 'Fortalecer comunicación, autonomía, toma de decisiones y coordinación.' },
        { area: 'Inducción', goal: 'Implementar un programa formal para nuevos ingresos de Grupo DASS.' },
      ],
      suggestedTargets: [
        'Facturación: Aumentar $4,500,000 de facturación.',
        'Capacitación: aumentar a 360 cursos anuales.',
        'Reclutamiento: operar CRM y medir tiempos de cobertura.',
        'Inducción: cubrir 100% de nuevos ingresos de Grupo DASS.',
        'Clientes: incrementar captación y recuperación de cartera inactiva.',
        'Margen operativo proyectado: 45.93%',
      ],
    },

    // 11. Cierre
    {
      id: 'cierre',
      index: 11,
      label: 'Cierre',
      kicker: 'Gestión RH · Rumbo a 2027',
      titleItalic: 'Gracias por hacerlo posible',
      closingCopy: 'Nuestro siguiente paso no es solamente crecer más, sino crecer mejor: con procesos sólidos, clientes satisfechos y un equipo cada vez más autónomo y preparado.',
      priorities: [
        'Coordinar mejor las tres áreas',
        'Planear con anticipación',
        'Dar seguimiento a los indicadores',
      ],
      areas: ['Ventas', 'Capacitación', 'Reclutamiento y Selección'],
    },
  ],
});
