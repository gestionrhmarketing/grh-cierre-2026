/**
 * Motor visual continuo (60fps en Safari) — Gestión RH | Cierre anual 2026
 *
 * Principios de fluidez:
 * 1. UN SOLO marco persistente (#persistentFrame) que cambia posición, tamaño,
 *    brillo y superficie de forma continua con el scroll (sin cortes ni sustituciones).
 * 2. Las 2 barras anchas de Ventas están compuestas por los MISMOS 22 bloques
 *    (11 azul claro 2025 + 11 cobalto 2026) que al bajar se separan y reorganizan
 *    físicamente para formar las 11 parejas mensuales (Ene–Nov) de la gráfica.
 * 3. Cero filtros SVG feGaussianBlur en elementos animados: toda la luz diagonal
 *    usa gradientes multipaso acelerados por GPU para evitar tirones en Safari.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function band(t, enterStart, enterEnd, exitStart, exitEnd) {
  const enter = smoothstep(enterStart, enterEnd, t);
  const exit = exitStart === null ? 1 : 1 - smoothstep(exitStart, exitEnd, t);
  return clamp(enter * exit);
}

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

export function formatMXN(value, decimals = 2) {
  return (
    '$' +
    value.toLocaleString('es-MX', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

export function formatCompactK(value) {
  return '$' + Math.round(value / 1000) + 'k';
}

export function createFrameMorph(svgEl, data) {
  svgEl.innerHTML = '';
  svgEl.setAttribute('viewBox', '0 0 1600 900');
  svgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');

  const chVentas = data.chapters[1];
  const chMensual = data.chapters[2];
  const chRent = data.chapters[3];
  const chCap = data.chapters[4];
  const chRS = data.chapters[5];
  const chCierre = data.chapters[6];

  // ---------- Defs: solo gradientes GPU (CERO feGaussianBlur) ----------
  const defs = el('defs', {}, svgEl);

  const gridPattern = el('pattern', { id: 'panelGrid', width: '72', height: '72', patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 72 0 L 0 0 0 72', fill: 'none', stroke: 'rgba(255, 255, 255, 0.055)', 'stroke-width': '1' }, gridPattern);

  // Gradiente base del gran panel grafito de portada con resplandor rojo oficial #C21C25 arriba-derecha
  const gCoverBase = el('linearGradient', { id: 'gradCoverBase', x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#11141a' }, gCoverBase);
  el('stop', { offset: '52%', 'stop-color': '#181c24' }, gCoverBase);
  el('stop', { offset: '84%', 'stop-color': '#421620' }, gCoverBase);
  el('stop', { offset: '100%', 'stop-color': '#7a1f35' }, gCoverBase);

  // Resplandor radial en rojo oficial Gestión RH (#C21C25) en esquina superior derecha
  const gCoverBloom = el('radialGradient', { id: 'gradCoverBloom', cx: '85%', cy: '18%', r: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#c21c25', 'stop-opacity': '0.52' }, gCoverBloom);
  el('stop', { offset: '40%', 'stop-color': '#7a1f35', 'stop-opacity': '0.32' }, gCoverBloom);
  el('stop', { offset: '74%', 'stop-color': '#1b1f28', 'stop-opacity': '0.08' }, gCoverBloom);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gCoverBloom);

  // Haz diagonal suave en rojo de marca (gradiente perpendicular al ángulo del haz: bordes 100% suaves sin blur)
  const gDiagSoft = el('linearGradient', { id: 'gradDiagSoft', x1: '0%', y1: '20%', x2: '100%', y2: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#c21c25', 'stop-opacity': '0' }, gDiagSoft);
  el('stop', { offset: '34%', 'stop-color': '#c21c25', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '50%', 'stop-color': '#d83842', 'stop-opacity': '0.2' }, gDiagSoft);
  el('stop', { offset: '66%', 'stop-color': '#7a1f35', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gDiagSoft);

  // Superficies sólidas de las barras: gris neutro (2025) + rojo oficial Gestión RH #C21C25 (2026)
  const gSkyFill = el('linearGradient', { id: 'gradSkyFill', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#a3aab6' }, gSkyFill);
  el('stop', { offset: '100%', 'stop-color': '#747c8a' }, gSkyFill);

  const gCobaltFill = el('linearGradient', { id: 'gradCobaltFill', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#d2242e' }, gCobaltFill);
  el('stop', { offset: '50%', 'stop-color': '#c21c25' }, gCobaltFill);
  el('stop', { offset: '100%', 'stop-color': '#8e141c' }, gCobaltFill);

  const gCobaltPeak = el('linearGradient', { id: 'gradCobaltPeak', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#e03e47' }, gCobaltPeak);
  el('stop', { offset: '45%', 'stop-color': '#c21c25' }, gCobaltPeak);
  el('stop', { offset: '100%', 'stop-color': '#7a1f35' }, gCobaltPeak);

  const gLineMerge = el('linearGradient', { id: 'gradLineMerge', gradientUnits: 'userSpaceOnUse', x1: '860', y1: '0', x2: '1480', y2: '0' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#7a1f35', 'stop-opacity': '0.72' }, gLineMerge);
  el('stop', { offset: '62%', 'stop-color': '#c21c25', 'stop-opacity': '0.96' }, gLineMerge);
  el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '1' }, gLineMerge);

  // ========================================================================
  // 1. UN SOLO MARCO PERSISTENTE (vive desde Portada hasta Reclutamiento)
  // ========================================================================
  const gPersistentFrame = el('g', { id: 'persistentFrame' }, svgEl);

  // Capa luminosa de portada (azul/grafito + retícula + bloom) de borde a borde
  const frameCobaltRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    rx: '0',
    fill: 'url(#gradCoverBase)',
  }, gPersistentFrame);

  const frameGridRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    rx: '0',
    fill: 'url(#panelGrid)',
  }, gPersistentFrame);

  const frameBloomRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    rx: '0',
    fill: 'url(#gradCoverBloom)',
  }, gPersistentFrame);

  // Capa oscura grafito que se profundiza gradualmente al entrar a Ventas y Mes a mes
  const frameDarkOverlay = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    rx: '0',
    fill: '#101319',
    opacity: '0',
  }, gPersistentFrame);

  // Contorno arquitectónico único del marco persistente (sin borde exterior visible)
  const frameBorderRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    rx: '0',
    fill: 'none',
    stroke: 'none',
  }, gPersistentFrame);

  // Haz de luz diagonal y línea guía de Portada (GPU puro, sin blur)
  const gCoverLight = el('g', {}, svgEl);
  const coverBeam1 = el('polygon', {
    points: '880,0 1340,0 860,900 400,900',
    fill: 'url(#gradDiagSoft)',
  }, gCoverLight);
  const coverBeam2 = el('polygon', {
    points: '1200,0 1600,0 1180,900 860,900',
    fill: 'url(#gradDiagSoft)',
    opacity: '0.72',
  }, gCoverLight);

  // Línea luminosa de Portada que se abre en las dos barras de Ventas
  const coverGuideLine = el('line', {
    x1: '1160',
    y1: '0',
    x2: '700',
    y2: '900',
    stroke: 'rgba(191, 219, 254, 0.28)',
    'stroke-width': '1.5',
  }, gCoverLight);

  // ========================================================================
  // 2. CAPA COMPARTIDA VENTAS <-> MES A MES (22 RECTÁNGULOS QUE SE REORGANIZAN)
  // ========================================================================
  // Coordenadas de Ventas (panel de borde a borde, pistas internas con aire editorial)
  const vBox = { x: 0, y: 418, w: 1600, h: 272, rx: 0 };
  const vTrackX = 90;
  const vTrackW = 1420;
  const bar1Y = 446;
  const bar2Y = 562;
  const barH = 98;
  const ratio2025 = chVentas.revenue.previous / chVentas.revenue.current; // 0.5141
  const metaRatio = 3032178.58 / chVentas.revenue.current; // 0.6426

  // Coordenadas de Mes a mes (panel derecho de borde a borde, gráfica con aire interior)
  const mBox = { x: 744, y: 0, w: 856, h: 900, rx: 0 };
  const mL = 824;
  const mR = 1510;
  const mT = 228;
  const mB = 648;
  const mH = mB - mT;
  const mMax = chMensual.scaleMax; // 750,000
  const mSlot = (mR - mL) / chMensual.months.length;

  // Pistas de fondo grafito de Ventas
  const gVentasTracks = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: vTrackX, y: bar1Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gVentasTracks);
  el('rect', { x: vTrackX, y: bar2Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gVentasTracks);

  // Eje Y, cuadrícula y leyenda de Mes a mes (detrás de las barras)
  const gMonthlyChrome = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: mL, y: '166', width: '12', height: '12', rx: '3', fill: '#c21c25' }, gMonthlyChrome);
  const ml26 = el('text', { x: mL + 20, y: '177', fill: '#ffffff', 'font-size': '14', 'font-weight': '600' }, gMonthlyChrome);
  ml26.textContent = '2026';
  el('rect', { x: mL + 82, y: '166', width: '12', height: '12', rx: '3', fill: '#9ca3af' }, gMonthlyChrome);
  const ml25 = el('text', { x: mL + 102, y: '177', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500' }, gMonthlyChrome);
  ml25.textContent = '2025';
  const mlRight = el('text', { x: mR, y: '177', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '600' }, gMonthlyChrome);
  mlRight.textContent = '8 de 11 meses por arriba de 2025';

  [0, 250000, 500000, 750000].forEach((tick) => {
    const y = mB - (tick / mMax) * mH;
    el('line', {
      x1: mL,
      y1: y,
      x2: mR,
      y2: y,
      stroke: tick === 0 ? 'rgba(191, 219, 254, 0.34)' : 'rgba(191, 219, 254, 0.11)',
      'stroke-width': '1',
    }, gMonthlyChrome);
    const tl = el('text', {
      x: mL - 14,
      y: y + 4,
      'text-anchor': 'end',
      fill: '#8ea9d4',
      'font-size': '12.5',
      style: 'font-variant-numeric: tabular-nums;',
    }, gMonthlyChrome);
    tl.textContent = tick === 0 ? '$0' : `$${tick / 1000}k`;
  });

  // Los 22 rectángulos compartidos (11 azul claro 2025 + 11 cobalto 2026)
  // En Ventas se unen horizontalmente en 2 barras anchas continuas;
  // al bajar a Mes a mes, cada segmento se desprende y viaja a su columna mensual real.
  const gMorphBars = el('g', { id: 'sharedMorphBars', opacity: '0' }, svgEl);
  const totalMonths = chMensual.months.length; // 11
  const segW25 = (vTrackW * ratio2025) / totalMonths;
  const segW26 = vTrackW / totalMonths;

  const morphItems = chMensual.months.map((m, i) => {
    const cx = mL + mSlot * i + mSlot / 2;

    // Geometría en Ventas (segmento contiguo de la barra horizontal)
    const v25 = { x: vTrackX + segW25 * i, y: bar1Y, w: segW25 + 0.9, h: barH };
    const v26 = { x: vTrackX + segW26 * i, y: bar2Y, w: segW26 + 0.9, h: barH };

    // Geometría en Mes a mes (columna vertical real en misma escala)
    const mh25 = Math.max(4, (m.y2025 / mMax) * mH);
    const mh26 = Math.max(4, (m.y2026 / mMax) * mH);
    const m25 = { x: cx - 17, y: mB - mh25, w: 15, h: mh25 };
    const m26 = { x: cx + 2, y: mB - mh26, w: 19, h: mh26 };

    const r25 = el('rect', {
      x: v25.x,
      y: v25.y,
      width: v25.w,
      height: v25.h,
      rx: '0',
      fill: 'url(#gradSkyFill)',
    }, gMorphBars);

    const r26 = el('rect', {
      x: v26.x,
      y: v26.y,
      width: v26.w,
      height: v26.h,
      rx: '0',
      fill: 'url(#gradCobaltFill)',
      stroke: 'none',
    }, gMorphBars);

    // Etiqueta del mes en eje X (dentro de gMonthlyChrome)
    const xl = el('text', {
      x: cx,
      y: mB + 26,
      'text-anchor': 'middle',
      fill: m.highlight ? '#ffffff' : '#8ea9d4',
      'font-size': '13.5',
      'font-weight': m.highlight ? '700' : '500',
    }, gMonthlyChrome);
    xl.textContent = m.short;

    // Punto discreto para meses por debajo de 2025 (Feb, Abr, Jun)
    if (m.y2026 < m.y2025) {
      el('circle', { cx: cx, cy: mB + 40, r: '2.8', fill: '#8ea9d4', opacity: '0.8' }, gMonthlyChrome);
    }

    // Callout para picos Mayo y Septiembre (sin borde de color)
    let callout = null;
    if (m.highlight) {
      callout = el('g', {}, gMonthlyChrome);
      el('rect', {
        x: cx - 34,
        y: m26.y - 36,
        width: '88',
        height: '26',
        rx: '6',
        fill: '#1b2029',
        stroke: 'none',
      }, callout);
      const ct = el('text', {
        x: cx + 10,
        y: m26.y - 19,
        'text-anchor': 'middle',
        fill: '#ffffff',
        'font-size': '12.5',
        'font-weight': '700',
        style: 'font-variant-numeric: tabular-nums;',
      }, callout);
      ct.textContent = formatCompactK(m.y2026);
    }

    return { v25, v26, m25, m26, r25, r26, isPeak: m.highlight, idx: i };
  });

  const mFooter = el('text', {
    x: (mL + mR) / 2,
    y: '726',
    'text-anchor': 'middle',
    fill: '#8ea9d4',
    'font-size': '12.5',
  }, gMonthlyChrome);
  mFooter.textContent = 'Enero–noviembre · Misma escala para ambos años · Puntos grises: Feb, Abr y Jun debajo de 2025';

  // Etiquetas sobre las 2 barras anchas de Ventas (encima de los 22 rectángulos)
  const gVentasLabels = el('g', { opacity: '0' }, svgEl);
  const vTxt25Amount = el('text', {
    x: vTrackX + 28,
    y: bar1Y + 61,
    fill: '#11141a',
    'font-size': '34',
    'font-weight': '700',
    style: 'font-variant-numeric: tabular-nums;',
  }, gVentasLabels);
  vTxt25Amount.textContent = formatMXN(chVentas.revenue.previous);

  const vTxt25Meta = el('text', {
    x: vTrackX + vTrackW - 28,
    y: bar1Y + 46,
    'text-anchor': 'end',
    fill: '#d4e3fa',
    'font-size': '18',
    'font-weight': '600',
  }, gVentasLabels);
  vTxt25Meta.textContent = '2025 · Enero–noviembre';

  const vTxt25Sub = el('text', {
    x: vTrackX + vTrackW - 28,
    y: bar1Y + 71,
    'text-anchor': 'end',
    fill: '#8ea9d4',
    'font-size': '15',
  }, gVentasLabels);
  vTxt25Sub.textContent = 'Base comparativa anual (MXN)';

  const vTxt26Amount = el('text', {
    x: vTrackX + 28,
    y: bar2Y + 62,
    fill: '#ffffff',
    'font-size': '38',
    'font-weight': '700',
    style: 'font-variant-numeric: tabular-nums;',
  }, gVentasLabels);
  vTxt26Amount.textContent = formatMXN(chVentas.revenue.current) + ' MXN';

  const vTxt26Tag = el('text', {
    x: vTrackX + vTrackW - 28,
    y: bar2Y + 46,
    'text-anchor': 'end',
    fill: '#ffffff',
    'font-size': '20',
    'font-weight': '700',
  }, gVentasLabels);
  vTxt26Tag.textContent = '2026 · +94.5% vs. 2025';

  const vTxt26Period = el('text', {
    x: vTrackX + vTrackW - 28,
    y: bar2Y + 71,
    'text-anchor': 'end',
    fill: '#dbeafe',
    'font-size': '15',
    'font-weight': '500',
  }, gVentasLabels);
  vTxt26Period.textContent = 'Enero–noviembre';

  // Línea vertical discreta de Meta 100% en Ventas
  const metaX = vTrackX + vTrackW * metaRatio;
  const gVentasMeta = el('g', { opacity: '0' }, gVentasLabels);
  el('line', {
    x1: metaX,
    y1: bar1Y - 12,
    x2: metaX,
    y2: bar2Y + barH + 12,
    stroke: '#ffffff',
    'stroke-width': '1.5',
    'stroke-dasharray': '5 5',
    opacity: '0.72',
  }, gVentasMeta);
  el('rect', {
    x: metaX - 78,
    y: bar1Y - 36,
    width: '156',
    height: '24',
    rx: '6',
    fill: '#1b2029',
    stroke: 'none',
  }, gVentasMeta);
  const vMetaLbl = el('text', {
    x: metaX,
    y: bar1Y - 20,
    'text-anchor': 'middle',
    fill: '#d7dbe2',
    'font-size': '12.5',
    'font-weight': '600',
  }, gVentasMeta);
  vMetaLbl.textContent = 'Meta 2026 (100%)';

  // ========================================================================
  // 4–7. ESCENAS POSTERIORES (dentro del mismo marco persistente en capítulos 4–6)
  // ========================================================================
  const gProfit = el('g', { opacity: '0' }, svgEl);
  const pT1 = el('text', { x: '804', y: '220', fill: '#98a0ae', 'font-size': '14', 'font-weight': '600', 'letter-spacing': '1.6' }, gProfit);
  pT1.textContent = 'UTILIDAD FINAL (ENE–NOV)';
  const pBar25 = el('rect', { x: '804', y: '248', width: '0', height: '40', rx: '8', fill: 'url(#gradSkyFill)' }, gProfit);
  const pBar26 = el('rect', { x: '804', y: '306', width: '0', height: '48', rx: '8', fill: 'url(#gradCobaltFill)' }, gProfit);
  const pT2 = el('text', { x: '804', y: '434', fill: '#ffffff', 'font-size': '14', 'font-weight': '700', 'letter-spacing': '1.5' }, gProfit);
  pT2.textContent = 'MARGEN DE UTILIDAD FINAL · 71.5% → 54.5% (−17 P.P.)';
  el('rect', { x: '804', y: '466', width: '640', height: '18', rx: '9', fill: 'rgba(255,255,255,0.08)' }, gProfit);
  const mBar25 = el('rect', { x: '804', y: '466', width: '0', height: '18', rx: '9', fill: 'url(#gradSkyFill)' }, gProfit);
  el('rect', { x: '804', y: '518', width: '640', height: '22', rx: '11', fill: 'rgba(255,255,255,0.08)' }, gProfit);
  const mBar26 = el('rect', { x: '804', y: '518', width: '0', height: '22', rx: '11', fill: 'url(#gradCobaltFill)' }, gProfit);

  const gTrain = el('g', { opacity: '0' }, svgEl);
  const cBar25 = el('rect', { x: '890', y: '600', width: '180', height: '0', rx: '12', fill: 'url(#gradSkyFill)' }, gTrain);
  const cBar26 = el('rect', { x: '1170', y: '600', width: '180', height: '0', rx: '12', fill: 'url(#gradCobaltFill)' }, gTrain);
  const cLbl25 = el('text', { x: '980', y: '638', 'text-anchor': 'middle', fill: '#8ea9d4', 'font-size': '18', 'font-weight': '600' }, gTrain);
  cLbl25.textContent = '2025 · 194 cursos';
  const cLbl26 = el('text', { x: '1260', y: '638', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '18', 'font-weight': '700' }, gTrain);
  cLbl26.textContent = '2026 · 263 cursos';

  const gRecruit = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: '804', y: '210', width: '640', height: '210', rx: '12', fill: 'rgba(194, 28, 37, 0.22)', stroke: 'none' }, gRecruit);
  const rsBig = el('text', { x: '1124', y: '332', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '108', 'font-weight': '700' }, gRecruit);
  rsBig.textContent = String(chRS.studies.count);
  const rsLbl = el('text', { x: '1124', y: '380', 'text-anchor': 'middle', fill: '#e5e7eb', 'font-size': '18', 'font-weight': '600', 'letter-spacing': '1.6' }, gRecruit);
  rsLbl.textContent = 'ESTUDIOS SOCIOECONÓMICOS';
  const gRecruitSub = el('g', { opacity: '0' }, gRecruit);
  el('rect', { x: '804', y: '462', width: '306', height: '196', rx: '12', fill: 'rgba(28, 33, 43, 0.92)', stroke: 'none' }, gRecruitSub);
  const rsExt = el('text', { x: '957', y: '570', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '72', 'font-weight': '700' }, gRecruitSub);
  rsExt.textContent = '9';
  const rsExtL = el('text', { x: '957', y: '618', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '15', 'font-weight': '600' }, gRecruitSub);
  rsExtL.textContent = 'Ingresos externos concretados';
  el('rect', { x: '1138', y: '462', width: '306', height: '196', rx: '12', fill: 'rgba(28, 33, 43, 0.92)', stroke: 'none' }, gRecruitSub);
  const rsInt = el('text', { x: '1291', y: '570', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '72', 'font-weight': '700' }, gRecruitSub);
  rsInt.textContent = '6';
  const rsIntL = el('text', { x: '1291', y: '618', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '15', 'font-weight': '600' }, gRecruitSub);
  rsIntL.textContent = 'Ingresos internos identificados';

  const gClose = el('g', { opacity: '0' }, svgEl);
  const closeLines = [
    { d: 'M860 280 C 1060 280, 1180 445, 1340 450 L 1480 450', label: chCierre.areas[0], y: 258 },
    { d: 'M860 451 C 1060 449, 1180 451, 1340 450 L 1480 450', label: chCierre.areas[1], y: 428 },
    { d: 'M860 620 C 1060 620, 1180 455, 1340 450 L 1480 450', label: chCierre.areas[2], y: 598 },
  ].map((p) => {
    const pe = el('path', { d: p.d, fill: 'none', stroke: 'url(#gradLineMerge)', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, gClose);
    pe.setAttribute('stroke-dasharray', '720');
    const tx = el('text', { x: '860', y: p.y, fill: '#d4e3fa', 'font-size': '16', 'font-weight': '600' }, gClose);
    tx.textContent = p.label;
    return pe;
  });
  el('circle', { cx: '1480', cy: '450', r: '8', fill: '#ffffff', stroke: '#e12d4b', 'stroke-width': '3' }, gClose);

  // Helper para actualizar el único marco persistente en un solo paso
  const frameRects = [frameCobaltRect, frameGridRect, frameBloomRect, frameDarkOverlay, frameBorderRect];
  function setFrameRect(x, y, w, h, rx) {
    const xs = x.toFixed(1);
    const ys = y.toFixed(1);
    const ws = w.toFixed(1);
    const hs = h.toFixed(1);
    const rxs = rx.toFixed(1);
    for (let i = 0; i < frameRects.length; i++) {
      frameRects[i].setAttribute('x', xs);
      frameRects[i].setAttribute('y', ys);
      frameRects[i].setAttribute('width', ws);
      frameRects[i].setAttribute('height', hs);
      frameRects[i].setAttribute('rx', rxs);
    }
  }

  // ========================================================================
  // RENDER DETERMINISTA POR SCROLL t ∈ [0, 7]
  // ========================================================================
  function render(t) {
    // 1. GEOMETRÍA CONTINUA DEL ÚNICO MARCO PERSISTENTE (de borde a borde, sin margen exterior)
    //    Portada (0,0,1600,900) -> Ventas (0,418,1600,272) -> Mes a mes..Reclutamiento (744,0,856,900)
    const pToV = smoothstep(0.42, 1.04, t);
    const vToM = smoothstep(1.72, 2.24, t);
    const frameExit = 1 - smoothstep(5.82, 6.18, t);

    let fx = lerp(0, vBox.x, pToV);
    let fy = lerp(0, vBox.y, pToV);
    let fw = lerp(1600, vBox.w, pToV);
    let fh = lerp(900, vBox.h, pToV);
    let frx = lerp(0, vBox.rx, pToV);

    if (vToM > 0) {
      fx = lerp(fx, mBox.x, vToM);
      fy = lerp(fy, mBox.y, vToM);
      fw = lerp(fw, mBox.w, vToM);
      fh = lerp(fh, mBox.h, vToM);
      frx = lerp(frx, mBox.rx, vToM);
    }

    setFrameRect(fx, fy, fw, fh, frx);
    gPersistentFrame.setAttribute('opacity', frameExit.toFixed(3));

    // Profundidad de superficie del marco: luminoso cobalto en Portada -> azul marino oscuro definido en Ventas/Mes a mes
    frameDarkOverlay.setAttribute('opacity', lerp(0.0, 0.88, smoothstep(0.55, 1.05, t)).toFixed(3));
    frameBloomRect.setAttribute('opacity', lerp(1.0, 0.16, smoothstep(0.55, 1.08, t)).toFixed(3));
    frameGridRect.setAttribute('opacity', lerp(1.0, 0.25, smoothstep(0.65, 1.12, t)).toFixed(3));

    // Haz diagonal y línea guía de Portada: se desplazan y abren suavemente hacia Ventas
    const coverLightOp = 1 - smoothstep(0.58, 1.02, t);
    gCoverLight.setAttribute('opacity', coverLightOp.toFixed(3));
    if (coverLightOp > 0.001) {
      const shift = lerp(0, -160, smoothstep(0.0, 1.0, t));
      coverBeam1.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
      coverBeam2.setAttribute('transform', `translate(${(shift * 0.6).toFixed(1)}, 0)`);
      // La línea de portada gira suavemente hacia horizontal al aproximarse a las barras de Ventas
      const lineOpen = smoothstep(0.35, 0.98, t);
      coverGuideLine.setAttribute('x1', lerp(1160, vTrackX, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y1', lerp(0, bar1Y + barH, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('x2', lerp(700, vTrackX + vTrackW, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y2', lerp(900, bar2Y, lineOpen).toFixed(1));
    }

    // 2. BARRAS COMPARTIDAS: NACEN EN VENTAS Y SE REORGANIZAN EN MES A MES (SIN SUSTITUCIÓN)
    const barsOpen = smoothstep(0.68, 1.18, t); // apertura horizontal en Ventas
    const morphToMonthly = smoothstep(1.74, 2.26, t); // viaje físico de 2 barras -> 11 pares mensuales
    const barsExit = 1 - smoothstep(2.82, 3.08, t);
    const barsVis = smoothstep(0.64, 0.92, t) * barsExit;

    gMorphBars.setAttribute('opacity', barsVis.toFixed(3));
    gVentasTracks.setAttribute('opacity', (smoothstep(0.76, 1.06, t) * (1 - smoothstep(1.72, 1.98, t))).toFixed(3));
    gVentasLabels.setAttribute('opacity', (smoothstep(0.96, 1.22, t) * (1 - smoothstep(1.7, 1.92, t))).toFixed(3));
    gVentasMeta.setAttribute('opacity', (smoothstep(1.36, 1.62, t) * (1 - smoothstep(1.72, 1.9, t))).toFixed(3));
    gMonthlyChrome.setAttribute('opacity', (smoothstep(2.04, 2.32, t) * barsExit).toFixed(3));

    if (barsVis > 0.001) {
      const rxCur = lerp(0, 4, smoothstep(0.05, 0.45, morphToMonthly));
      for (let i = 0; i < morphItems.length; i++) {
        const item = morphItems[i];
        // En Ventas, las 11 piezas se escalan desde el borde izquierdo como una barra sólida continua
        const vx25 = vTrackX + (item.v25.x - vTrackX) * barsOpen;
        const vw25 = item.v25.w * barsOpen;
        const vx26 = vTrackX + (item.v26.x - vTrackX) * barsOpen;
        const vw26 = item.v26.w * barsOpen;

        // Interpolación directa de cada segmento hacia su barra vertical mensual
        const x25 = lerp(vx25, item.m25.x, morphToMonthly);
        const y25 = lerp(item.v25.y, item.m25.y, morphToMonthly);
        const w25 = lerp(vw25, item.m25.w, morphToMonthly);
        const h25 = lerp(item.v25.h, item.m25.h, morphToMonthly);

        const x26 = lerp(vx26, item.m26.x, morphToMonthly);
        const y26 = lerp(item.v26.y, item.m26.y, morphToMonthly);
        const w26 = lerp(vw26, item.m26.w, morphToMonthly);
        const h26 = lerp(item.v26.h, item.m26.h, morphToMonthly);

        const endRx = rxCur;

        item.r25.setAttribute('x', x25.toFixed(1));
        item.r25.setAttribute('y', y25.toFixed(1));
        item.r25.setAttribute('width', Math.max(0, w25).toFixed(1));
        item.r25.setAttribute('height', Math.max(0, h25).toFixed(1));
        item.r25.setAttribute('rx', endRx.toFixed(1));

        item.r26.setAttribute('x', x26.toFixed(1));
        item.r26.setAttribute('y', y26.toFixed(1));
        item.r26.setAttribute('width', Math.max(0, w26).toFixed(1));
        item.r26.setAttribute('height', Math.max(0, h26).toFixed(1));
        item.r26.setAttribute('rx', endRx.toFixed(1));
        if (item.isPeak) {
          item.r26.setAttribute('stroke-opacity', smoothstep(0.6, 1.0, morphToMonthly).toFixed(3));
        }
      }
    }

    // 4. RENTABILIDAD
    const pOp = band(t, 2.88, 3.16, 3.82, 4.08);
    gProfit.setAttribute('opacity', pOp.toFixed(3));
    if (pOp > 0.001) {
      const pGrow = smoothstep(2.92, 3.34, t);
      pBar25.setAttribute('width', (432 * pGrow).toFixed(1));
      pBar26.setAttribute('width', (640 * pGrow).toFixed(1));
      mBar25.setAttribute('width', (640 * 0.715 * pGrow).toFixed(1));
      mBar26.setAttribute('width', (640 * 0.545 * pGrow).toFixed(1));
    }

    // 5. CAPACITACIÓN
    const cOp = band(t, 3.88, 4.16, 4.82, 5.08);
    gTrain.setAttribute('opacity', cOp.toFixed(3));
    if (cOp > 0.001) {
      const cGrow = smoothstep(3.92, 4.34, t);
      const ch25 = 340 * (194 / 263) * cGrow;
      const ch26 = 340 * cGrow;
      cBar25.setAttribute('y', (600 - ch25).toFixed(1));
      cBar25.setAttribute('height', ch25.toFixed(1));
      cBar26.setAttribute('y', (600 - ch26).toFixed(1));
      cBar26.setAttribute('height', ch26.toFixed(1));
    }

    // 6. RECLUTAMIENTO
    const rsOp = band(t, 4.88, 5.16, 5.82, 6.08);
    gRecruit.setAttribute('opacity', rsOp.toFixed(3));
    if (rsOp > 0.001) {
      gRecruitSub.setAttribute('opacity', smoothstep(5.32, 5.62, t).toFixed(3));
    }

    // 7. CIERRE
    const clOp = smoothstep(5.86, 6.18, t);
    gClose.setAttribute('opacity', clOp.toFixed(3));
    if (clOp > 0.001) {
      const lDraw = smoothstep(5.94, 6.56, t);
      closeLines.forEach((pe) => pe.setAttribute('stroke-dashoffset', (720 * (1 - lDraw)).toFixed(1)));
    }
  }

  return { render };
}
