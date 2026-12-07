/**
 * Datos aprobados para proyección — Gestión RH | Cierre anual 2026
 * Fuente: Reporte_Ejecutivo_Cierre_Gestion_RH_2026 act.docx (solo cifras aprobadas).
 * Sin nombres de clientes ni detalles operativos.
 *
 * Para reutilizar esta arquitectura con otra marca (p. ej. EHS),
 * crea un archivo de datos independiente y enlázalo desde su propia entrada HTML
 * junto con su hoja de paleta dedicada, sin mezclar marcas ni datos.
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
    financialPeriod: 'Enero–noviembre de ambos años',
    financialPeriodShort: 'Enero–noviembre',
  },

  chapters: [
    {
      id: 'portada',
      index: 1,
      label: 'Portada',
      kicker: 'Grupo DASS · Presentación anual',
      title: 'Cierre anual',
      titleItalic: '2026',
      subtitle: 'Ventas · Capacitación · Reclutamiento y Selección',
      hint: 'Desplaza hacia abajo o usa las flechas del teclado para avanzar',
    },
    {
      id: 'ventas',
      index: 2,
      label: 'Ventas',
      kicker: '01 · Ventas',
      title: 'Casi duplicamos la facturación',
      periodLabel: 'Enero–noviembre de ambos años',
      revenue: {
        current: 4718322.24,
        previous: 2425742.86,
        growthPct: 94.5,
        unit: 'MXN',
      },
      goalAttainment: {
        pct: 155.6,
        label: '155.6% de la meta de facturación',
        note: 'Cumplimiento frente a meta anual (distinto al crecimiento interanual)',
      },
      clients: {
        served: 42,
        servedLabel: '42 clientes atendidos',
        newCount: 17,
        newLabel: '17 clientes nuevos',
      },
    },
    {
      id: 'mensual',
      index: 3,
      label: 'Mes a mes',
      kicker: '02 · Evolución mensual',
      title: 'El año mes a mes',
      periodLabel: 'Facturación mensual · Enero–noviembre (misma escala)',
      summary: '2026 superó a 2025 en 8 de 11 meses',
      scaleMax: 750000,
      unit: 'MXN',
      months: [
        { short: 'Ene', name: 'Enero', y2026: 401224.86, y2025: 27497.00, highlight: false },
        { short: 'Feb', name: 'Febrero', y2026: 212626.00, y2025: 214286.50, highlight: false },
        { short: 'Mar', name: 'Marzo', y2026: 226414.00, y2025: 120184.78, highlight: false },
        { short: 'Abr', name: 'Abril', y2026: 318358.30, y2025: 359568.00, highlight: false },
        { short: 'May', name: 'Mayo', y2026: 698072.92, y2025: 14564.00, highlight: true, rank: 'Pico #1' },
        { short: 'Jun', name: 'Junio', y2026: 377447.00, y2025: 383432.00, highlight: false },
        { short: 'Jul', name: 'Julio', y2026: 535925.31, y2025: 207213.63, highlight: false },
        { short: 'Ago', name: 'Agosto', y2026: 449239.00, y2025: 241059.00, highlight: false },
        { short: 'Sep', name: 'Septiembre', y2026: 621043.85, y2025: 319530.00, highlight: true, rank: 'Pico #2' },
        { short: 'Oct', name: 'Octubre', y2026: 582129.00, y2025: 323904.75, highlight: false },
        { short: 'Nov', name: 'Noviembre', y2026: 295842.00, y2025: 214503.20, highlight: false },
      ],
      highlights: [
        { month: 'Mayo', amount: 698072.92 },
        { month: 'Septiembre', amount: 621043.85 },
      ],
    },
    {
      id: 'rentabilidad',
      index: 4,
      label: 'Rentabilidad',
      kicker: '03 · Rentabilidad',
      title: 'La utilidad creció, el margen bajó',
      periodLabel: 'Enero–noviembre de ambos años',
      profit: {
        current: 2572093.85,
        previous: 1734795.87,
        growthPct: 48.3,
        unit: 'MXN',
        label: 'Utilidad final',
      },
      margin: {
        previousPct: 71.5,
        currentPct: 54.5,
        deltaPP: -17,
        deltaLabel: '−17 puntos porcentuales',
        note: 'Reto financiero: cuidar la eficiencia operativa al escalar.',
      },
    },
    {
      id: 'capacitacion',
      index: 5,
      label: 'Capacitación',
      kicker: '04 · Capacitación',
      title: 'Más cursos impartidos en 2026',
      periodLabel: 'Comparación anual de volumen · Sin meta numérica',
      courses: {
        previous: 194,
        current: 263,
        delta: 69,
        growthPct: 35.6,
        unit: 'cursos',
      },
      peaks: [
        { month: 'Junio', count: 45 },
        { month: 'Julio', count: 42 },
      ],
    },
    {
      id: 'reclutamiento',
      index: 6,
      label: 'Reclutamiento',
      kicker: '05 · Reclutamiento y Selección',
      title: 'Cobertura y evaluaciones en marcha',
      periodLabel: 'Resultados consolidados 2026 · Indicadores independientes',
      studies: {
        count: 142,
        label: 'estudios socioeconómicos',
      },
      placements: {
        external: {
          count: 9,
          label: 'ingresos externos concretados',
        },
        internal: {
          count: 6,
          label: 'ingresos internos identificados',
        },
        separationNote: 'Se reportan por separado; no representan una suma única de contrataciones.',
      },
    },
    {
      id: 'cierre',
      index: 7,
      label: 'Cierre',
      kicker: 'Gestión RH · Rumbo a 2027',
      titleItalic: 'Gracias por hacerlo posible',
      priorityHeading: 'Prioridad 2027',
      priorities: [
        'Coordinar mejor las tres áreas',
        'Planear con anticipación',
        'Dar seguimiento a los indicadores',
      ],
      areas: ['Ventas', 'Capacitación', 'Reclutamiento y Selección'],
    },
  ],
});
