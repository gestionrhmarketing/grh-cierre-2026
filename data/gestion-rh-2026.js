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

    // 03. Ingresos 2025 vs 2026 (Mes por mes)
    {
      id: 'ingresos-mensual',
      index: 3,
      label: 'Ingresos mes a mes',
      kicker: '02 · Ingresos 2025 vs. 2026 (Mes por mes)',
      title: 'Ingresos 2025 vs. 2026 mes por mes',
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

    // 04. Número de Servicios (Normas entregadas, Cursos impartidos, Clientes de RH vs 2025)
    {
      id: 'servicios',
      index: 4,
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

    // 07. Quiénes éramos y quiénes somos
    {
      id: 'identidad',
      index: 7,
      label: 'Quiénes somos',
      kicker: '06 · Quiénes éramos y quiénes somos',
      title: 'De operación puntual a equipo consolidado',
      periodLabel: 'Evolución organizacional 2025 → 2026',
      before: {
        year: '2025 · Quiénes éramos',
        summary: 'Operábamos con una estructura de entre 3 y 5 colaboradores, enfocada principalmente en atender requerimientos puntuales de capacitación y Recursos Humanos.',
        points: ['Estructura flexible de 3 a 5 personas', 'Base de 194 cursos anuales', 'Operación concentrada en servicios tradicionales'],
      },
      now: {
        year: '2026 · Quiénes somos',
        summary: 'Consolidamos un equipo de 5 personas que amplió el alcance de servicios, fortaleció la atención comercial e incorporó Consultoría GRH y mayor cobertura regional.',
        points: ['Equipo consolidado de 5 personas', 'Casi el doble de facturación (+94.5%)', 'Mayor coordinación entre Ventas, Capacitación y R&S'],
      },
      quote: 'La evolución no se refleja únicamente en el número de personas, sino también en las responsabilidades, los servicios y los resultados que hoy asumimos.',
    },

    // 08. Cuántas personas éramos en 2025 y cuántas somos en 2026
    {
      id: 'personas',
      index: 8,
      label: 'Equipo 25 vs 26',
      kicker: '07 · Equipo de trabajo',
      title: 'Cuántas personas éramos y cuántas somos',
      periodLabel: 'Estructura del equipo · 2025 vs. 2026',
      y2025: {
        display: '3–5',
        label: 'Entre 3 y 5 personas en 2025',
        note: 'Dato aproximado de estructura operativa en 2025.',
      },
      y2026: {
        display: '5',
        label: '5 personas en 2026',
        note: 'Estructura actual consolidada operando Ventas, Capacitación, Reclutamiento y Consultoría.',
      },
    },

    // 09. Qué aprendimos en el 2026
    {
      id: 'aprendizaje',
      index: 9,
      label: 'Qué aprendimos',
      kicker: '08 · Qué aprendimos en el 2026',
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

    // 10. Porcentaje de Crecimiento vs. el año anterior
    {
      id: 'crecimiento',
      index: 10,
      label: 'Crecimiento vs 2025',
      kicker: '09 · Porcentaje de crecimiento vs. el año anterior',
      title: 'Crecimiento 2026 frente a 2025',
      periodLabel: 'Variación interanual · Enero–noviembre',
      headlinePct: '+94.5%',
      headlineLabel: 'Crecimiento total de facturación',
      metrics: [
        { label: 'Reclutamiento y Selección (facturación)', value: '+309.7%', pctBar: 100, negative: false },
        { label: 'Facturación total Gestión RH', value: '+94.5%', pctBar: 62, negative: false },
        { label: 'Utilidad de operación', value: '+86.2%', pctBar: 56, negative: false },
        { label: 'Utilidad final', value: '+48.3%', pctBar: 36, negative: false },
        { label: 'Capacitación GRH (facturación)', value: '+47.0%', pctBar: 35, negative: false },
        { label: 'Cursos impartidos (194 → 263)', value: '+35.6%', pctBar: 28, negative: false },
        { label: 'Margen de utilidad final (71.5% → 54.5%)', value: '−17.0 p.p.', pctBar: 20, negative: true },
      ],
    },

    // 11. Metas para el 2027
    {
      id: 'metas-2027',
      index: 11,
      label: 'Metas 2027',
      kicker: '10 · Metas para el 2027',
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
        'Facturación: buscar al menos +25% sobre el cierre comparable de 2026.',
        'Capacitación: proyectar entre 290 y 300 cursos anuales.',
        'Reclutamiento: operar CRM y medir tiempos de cobertura.',
        'Inducción: cubrir 100% de nuevos ingresos de Grupo DASS.',
        'Clientes: incrementar captación y recuperación de cartera inactiva.',
      ],
    },

    // 12. Cierre
    {
      id: 'cierre',
      index: 12,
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
