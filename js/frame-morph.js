/**
 * Motor visual continuo (60fps en Safari) — Gestión RH | Cierre anual 2026
 * 12 capítulos: Portada + 10 secciones ejecutivas + Cierre.
 *
 * - UN SOLO marco persistente (#persistentFrame) de borde a borde, sin blur ni bordes de color.
 * - Paleta oficial Gestión RH: grafito (#11141A/#181C24), rojo corporativo (#C21C25/#7A1F35),
 *   blanco puro (#FFFFFF) y grises neutros (#A3AAB6/#747C8A) para 2025.
 * - Las 2 barras de Facturación (cap. 2) se separan y viajan físicamente hasta formar
 *   las 11 parejas mensuales de Ingresos (cap. 3).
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

  const chFact = data.chapters[1];
  const chMensual = data.chapters[2];
  const chIngresos = data.chapters[3];
  const chServ = data.chapters[4];
  const chMetas26 = data.chapters[5];
  const chCartera = data.chapters[6];
  const chPersonas = data.chapters[7];
  const chAprend = data.chapters[8];
  const chCrec = data.chapters[9];
  const chMetas27 = data.chapters[10];
  const chCierre = data.chapters[11];

  // ---------- Defs: solo gradientes GPU (CERO feGaussianBlur) ----------
  const defs = el('defs', {}, svgEl);

  const gridPattern = el('pattern', { id: 'panelGrid', width: '72', height: '72', patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 72 0 L 0 0 0 72', fill: 'none', stroke: 'rgba(255, 255, 255, 0.05)', 'stroke-width': '1' }, gridPattern);

  const gCoverBase = el('linearGradient', { id: 'gradCoverBase', x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#11141a' }, gCoverBase);
  el('stop', { offset: '52%', 'stop-color': '#181c24' }, gCoverBase);
  el('stop', { offset: '84%', 'stop-color': '#421620' }, gCoverBase);
  el('stop', { offset: '100%', 'stop-color': '#7a1f35' }, gCoverBase);

  const gCoverBloom = el('radialGradient', { id: 'gradCoverBloom', cx: '85%', cy: '18%', r: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#c21c25', 'stop-opacity': '0.52' }, gCoverBloom);
  el('stop', { offset: '40%', 'stop-color': '#7a1f35', 'stop-opacity': '0.32' }, gCoverBloom);
  el('stop', { offset: '74%', 'stop-color': '#1b1f28', 'stop-opacity': '0.08' }, gCoverBloom);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gCoverBloom);

  const gDiagSoft = el('linearGradient', { id: 'gradDiagSoft', x1: '0%', y1: '20%', x2: '100%', y2: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#c21c25', 'stop-opacity': '0' }, gDiagSoft);
  el('stop', { offset: '34%', 'stop-color': '#c21c25', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '50%', 'stop-color': '#d83842', 'stop-opacity': '0.2' }, gDiagSoft);
  el('stop', { offset: '66%', 'stop-color': '#7a1f35', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gDiagSoft);

  const gGrayBar = el('linearGradient', { id: 'gradGrayBar', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#a3aab6' }, gGrayBar);
  el('stop', { offset: '100%', 'stop-color': '#747c8a' }, gGrayBar);

  const gRedBar = el('linearGradient', { id: 'gradRedBar', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#d2242e' }, gRedBar);
  el('stop', { offset: '50%', 'stop-color': '#c21c25' }, gRedBar);
  el('stop', { offset: '100%', 'stop-color': '#8e141c' }, gRedBar);

  const gLineMerge = el('linearGradient', { id: 'gradLineMerge', gradientUnits: 'userSpaceOnUse', x1: '860', y1: '0', x2: '1480', y2: '0' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#7a1f35', 'stop-opacity': '0.72' }, gLineMerge);
  el('stop', { offset: '62%', 'stop-color': '#c21c25', 'stop-opacity': '0.96' }, gLineMerge);
  el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '1' }, gLineMerge);

  // ========================================================================
  // 0. UN SOLO MARCO PERSISTENTE DE BORDE A BORDE
  // ========================================================================
  const gPersistentFrame = el('g', { id: 'persistentFrame' }, svgEl);
  const frameBase = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#gradCoverBase)' }, gPersistentFrame);
  const frameGrid = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#panelGrid)' }, gPersistentFrame);
  const frameBloom = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#gradCoverBloom)' }, gPersistentFrame);
  const frameDark = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: '#101319', opacity: '0' }, gPersistentFrame);

  const gCoverLight = el('g', {}, svgEl);
  const coverBeam1 = el('polygon', { points: '880,0 1340,0 860,900 400,900', fill: 'url(#gradDiagSoft)' }, gCoverLight);
  const coverBeam2 = el('polygon', { points: '1200,0 1600,0 1180,900 860,900', fill: 'url(#gradDiagSoft)', opacity: '0.72' }, gCoverLight);
  const coverGuideLine = el('line', { x1: '1160', y1: '0', x2: '700', y2: '900', stroke: 'rgba(255, 255, 255, 0.22)', 'stroke-width': '1.4' }, gCoverLight);

  // ========================================================================
  // 1 & 2. FACTURACIÓN (2 barras anchas) <-> INGRESOS MES A MES (11 pares)
  // ========================================================================
  const vBox = { x: 0, y: 418, w: 1600, h: 272 };
  const vTrackX = 90;
  const vTrackW = 1420;
  const bar1Y = 446;
  const bar2Y = 562;
  const barH = 98;
  const ratio2025 = chFact.revenue.previous / chFact.revenue.current;
  const metaRatio = chFact.revenue.goalAmount / chFact.revenue.current;

  const rBox = { x: 744, y: 0, w: 856, h: 900 };
  const mL = 824;
  const mR = 1510;
  const mT = 228;
  const mB = 648;
  const mH = mB - mT;
  const mMax = chMensual.scaleMax;
  const mSlot = (mR - mL) / chMensual.months.length;

  const gFactTracks = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: vTrackX, y: bar1Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gFactTracks);
  el('rect', { x: vTrackX, y: bar2Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gFactTracks);

  const gMonthlyChrome = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: mL, y: '166', width: '12', height: '12', rx: '3', fill: '#c21c25' }, gMonthlyChrome);
  el('text', { x: mL + 20, y: '177', fill: '#ffffff', 'font-size': '14', 'font-weight': '600' }, gMonthlyChrome).textContent = '2026';
  el('rect', { x: mL + 82, y: '166', width: '12', height: '12', rx: '3', fill: '#9ca3af' }, gMonthlyChrome);
  el('text', { x: mL + 102, y: '177', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500' }, gMonthlyChrome).textContent = '2025';
  el('text', { x: mR, y: '177', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '600' }, gMonthlyChrome).textContent = '8 de 11 meses arriba de 2025';

  [0, 250000, 500000, 750000].forEach((tick) => {
    const y = mB - (tick / mMax) * mH;
    el('line', { x1: mL, y1: y, x2: mR, y2: y, stroke: tick === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.09)' }, gMonthlyChrome);
    el('text', { x: mL - 14, y: y + 4, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '12.5', style: 'font-variant-numeric: tabular-nums;' }, gMonthlyChrome).textContent = tick === 0 ? '$0' : `$${tick / 1000}k`;
  });

  const gMorphBars = el('g', { id: 'sharedMorphBars', opacity: '0' }, svgEl);
  const totalMonths = chMensual.months.length;
  const segW25 = (vTrackW * ratio2025) / totalMonths;
  const segW26 = vTrackW / totalMonths;

  const morphItems = chMensual.months.map((m, i) => {
    const cx = mL + mSlot * i + mSlot / 2;
    const v25 = { x: vTrackX + segW25 * i, y: bar1Y, w: segW25 + 0.9, h: barH };
    const v26 = { x: vTrackX + segW26 * i, y: bar2Y, w: segW26 + 0.9, h: barH };
    const mh25 = Math.max(4, (m.y2025 / mMax) * mH);
    const mh26 = Math.max(4, (m.y2026 / mMax) * mH);
    const m25 = { x: cx - 17, y: mB - mh25, w: 15, h: mh25 };
    const m26 = { x: cx + 2, y: mB - mh26, w: 19, h: mh26 };

    const r25 = el('rect', { x: v25.x, y: v25.y, width: v25.w, height: v25.h, rx: '0', fill: 'url(#gradGrayBar)' }, gMorphBars);
    const r26 = el('rect', { x: v26.x, y: v26.y, width: v26.w, height: v26.h, rx: '0', fill: 'url(#gradRedBar)' }, gMorphBars);

    el('text', { x: cx, y: mB + 26, 'text-anchor': 'middle', fill: m.highlight ? '#ffffff' : '#98a0ae', 'font-size': '13.5', 'font-weight': m.highlight ? '700' : '500' }, gMonthlyChrome).textContent = m.short;
    if (m.y2026 < m.y2025) {
      el('circle', { cx: cx, cy: mB + 40, r: '2.8', fill: '#98a0ae', opacity: '0.8' }, gMonthlyChrome);
    }
    if (m.highlight) {
      el('rect', { x: cx - 34, y: m26.y - 36, width: '88', height: '26', rx: '6', fill: '#1b2029' }, gMonthlyChrome);
      el('text', { x: cx + 10, y: m26.y - 19, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '12.5', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gMonthlyChrome).textContent = formatCompactK(m.y2026);
    }
    return { v25, v26, m25, m26, r25, r26 };
  });

  el('text', { x: (mL + mR) / 2, y: '726', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '12.5' }, gMonthlyChrome).textContent = 'Enero–noviembre · Misma escala MXN · Puntos grises: Feb, Abr y Jun debajo de 2025';

  // Etiquetas sobre las 2 barras de Facturación
  const gFactLabels = el('g', { opacity: '0' }, svgEl);
  el('text', { x: vTrackX + 28, y: bar1Y + 61, fill: '#11141a', 'font-size': '34', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gFactLabels).textContent = formatMXN(chFact.revenue.previous);
  el('text', { x: vTrackX + vTrackW - 28, y: bar1Y + 46, 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '18', 'font-weight': '600' }, gFactLabels).textContent = '2025 · Enero–noviembre';
  el('text', { x: vTrackX + vTrackW - 28, y: bar1Y + 71, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '15' }, gFactLabels).textContent = 'Base comparativa anual (MXN)';

  el('text', { x: vTrackX + 28, y: bar2Y + 62, fill: '#ffffff', 'font-size': '38', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gFactLabels).textContent = formatMXN(chFact.revenue.current) + ' MXN';
  el('text', { x: vTrackX + vTrackW - 28, y: bar2Y + 46, 'text-anchor': 'end', fill: '#ffffff', 'font-size': '20', 'font-weight': '700' }, gFactLabels).textContent = '2026 · +94.5% vs. 2025';
  el('text', { x: vTrackX + vTrackW - 28, y: bar2Y + 71, 'text-anchor': 'end', fill: '#f3d7d9', 'font-size': '15', 'font-weight': '500' }, gFactLabels).textContent = 'Enero–noviembre';

  const metaX = vTrackX + vTrackW * metaRatio;
  const gFactMeta = el('g', { opacity: '0' }, gFactLabels);
  el('line', { x1: metaX, y1: bar1Y - 12, x2: metaX, y2: bar2Y + barH + 12, stroke: '#ffffff', 'stroke-width': '1.5', 'stroke-dasharray': '5 5', opacity: '0.7' }, gFactMeta);
  el('rect', { x: metaX - 78, y: bar1Y - 36, width: '156', height: '24', rx: '6', fill: '#1b2029' }, gFactMeta);
  el('text', { x: metaX, y: bar1Y - 20, 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '12.5', 'font-weight': '600' }, gFactMeta).textContent = 'Meta 2026 (100%)';

  // ========================================================================
  // 2B. INGRESOS EFECTIVAMENTE COBRADOS 2025 VS 2026 (GRH MES A MES)
  // ========================================================================
  const gIngresos = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: mL, y: '166', width: '12', height: '12', rx: '3', fill: '#c21c25' }, gIngresos);
  el('text', { x: mL + 20, y: '177', fill: '#ffffff', 'font-size': '14', 'font-weight': '600' }, gIngresos).textContent = '2026';
  el('rect', { x: mL + 82, y: '166', width: '12', height: '12', rx: '3', fill: '#9ca3af' }, gIngresos);
  el('text', { x: mL + 102, y: '177', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500' }, gIngresos).textContent = '2025';
  el('text', { x: mR, y: '177', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '600' }, gIngresos).textContent = 'Solo Gestión RH · Cobranza ene–nov';

  const ingMax = chIngresos.scaleMax;
  [0, 200000, 400000, 650000].forEach((tick) => {
    const y = mB - (tick / ingMax) * mH;
    el('line', { x1: mL, y1: y, x2: mR, y2: y, stroke: tick === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.09)' }, gIngresos);
    el('text', { x: mL - 14, y: y + 4, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '12.5', style: 'font-variant-numeric: tabular-nums;' }, gIngresos).textContent = tick === 0 ? '$0' : `$${tick / 1000}k`;
  });

  const ingBars = chIngresos.months.map((m, i) => {
    const cx = mL + mSlot * i + mSlot / 2;
    const h25 = Math.max(4, (m.y2025 / ingMax) * mH);
    const h26 = Math.max(4, (m.y2026 / ingMax) * mH);
    const r25 = el('rect', { x: cx - 17, y: mB, width: '15', height: '0', rx: '4', fill: 'url(#gradGrayBar)' }, gIngresos);
    const r26 = el('rect', { x: cx + 2, y: mB, width: '19', height: '0', rx: '4', fill: 'url(#gradRedBar)' }, gIngresos);
    el('text', { x: cx, y: mB + 26, 'text-anchor': 'middle', fill: m.highlight ? '#ffffff' : '#98a0ae', 'font-size': '13.5', 'font-weight': m.highlight ? '700' : '500' }, gIngresos).textContent = m.short;
    if (m.highlight) {
      el('rect', { x: cx - 34, y: mB - h26 - 36, width: '88', height: '26', rx: '6', fill: '#1b2029' }, gIngresos);
      el('text', { x: cx + 10, y: mB - h26 - 19, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '12.5', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gIngresos).textContent = formatCompactK(m.y2026);
    }
    return { r25, r26, h25, h26 };
  });
  el('text', { x: (mL + mR) / 2, y: '726', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '12.5' }, gIngresos).textContent = '3 de 11 meses arriba de 2025 (Marzo, Junio y Septiembre)';

  // ========================================================================
  // 3. NÚMERO DE SERVICIOS (Cursos 194 vs 263 + R&S + Clientes + Normas)
  // ========================================================================
  const gServ = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '170', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gServ).textContent = 'CURSOS IMPARTIDOS · 2025 VS. 2026';
  el('rect', { x: '816', y: '198', width: '680', height: '42', rx: '8', fill: 'rgba(255,255,255,0.06)' }, gServ);
  const sBar25 = el('rect', { x: '816', y: '198', width: '0', height: '42', rx: '8', fill: 'url(#gradGrayBar)' }, gServ);
  el('text', { x: '834', y: '225', fill: '#11141a', 'font-size': '19', 'font-weight': '700' }, gServ).textContent = '2025 · 194 cursos';

  el('rect', { x: '816', y: '254', width: '680', height: '52', rx: '8', fill: 'rgba(255,255,255,0.06)' }, gServ);
  const sBar26 = el('rect', { x: '816', y: '254', width: '0', height: '52', rx: '8', fill: 'url(#gradRedBar)' }, gServ);
  el('text', { x: '834', y: '287', fill: '#ffffff', 'font-size': '22', 'font-weight': '700' }, gServ).textContent = '2026 · 263 cursos (+69 · +35.6%)';

  // Tarjetas limpias sin borde para servicios de RH y Normas
  el('text', { x: '816', y: '364', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gServ).textContent = 'SERVICIOS DE RH Y NORMATIVIDAD (2026)';
  const servCards = [
    { x: 816, y: 386, w: 328, h: 148, big: '142', lbl: 'Estudios socioeconómicos', red: true },
    { x: 1168, y: 386, w: 328, h: 148, big: '42', lbl: 'Clientes atendidos', red: false },
    { x: 816, y: 554, w: 212, h: 122, big: '20', lbl: 'Pruebas psicométricas', red: false },
    { x: 1050, y: 554, w: 212, h: 122, big: '12', lbl: 'Pruebas de polígrafo', red: false },
    { x: 1284, y: 554, w: 212, h: 122, big: '9 / 6', lbl: 'Ingresos ext. / int.', red: false },
  ];
  servCards.forEach((c) => {
    el('rect', { x: c.x, y: c.y, width: c.w, height: c.h, rx: '10', fill: c.red ? 'rgba(194,28,37,0.22)' : 'rgba(28,33,43,0.9)' }, gServ);
    el('text', { x: c.x + 24, y: c.y + (c.h > 130 ? 74 : 62), fill: '#ffffff', 'font-size': c.h > 130 ? '54' : '42', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gServ).textContent = c.big;
    el('text', { x: c.x + 24, y: c.y + c.h - 24, fill: '#d7dbe2', 'font-size': '14.5', 'font-weight': '500' }, gServ).textContent = c.lbl;
  });
  el('rect', { x: '816', y: '696', width: '680', height: '66', rx: '10', fill: 'rgba(24,28,36,0.9)' }, gServ);
  el('text', { x: '840', y: '735', fill: '#ffffff', 'font-size': '16', 'font-weight': '600' }, gServ).textContent = 'Normas: Proyecto NOM-035 en distintas ubicaciones';

  // ========================================================================
  // 4. METAS 2026 (toda la barra es gris debajo de la meta; al pasarla, toda se vuelve roja)
  // ========================================================================
  const gMetas26 = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '188', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gMetas26).textContent = 'CUMPLIMIENTO DE META DE FACTURACIÓN 2026';
  el('rect', { x: '816', y: '218', width: '680', height: '72', rx: '10', fill: 'rgba(255,255,255,0.06)' }, gMetas26);
  const m26GoalW = 680 * (100 / 155.6);
  const m26LineX = 816 + m26GoalW;
  const m26FactGray = el('rect', { x: '816', y: '218', width: '0', height: '72', rx: '10', fill: 'url(#gradGrayBar)' }, gMetas26);
  const m26FactRed = el('rect', { x: '816', y: '218', width: '0', height: '72', rx: '10', fill: 'url(#gradRedBar)', opacity: '0' }, gMetas26);
  el('line', { x1: m26LineX, y1: '206', x2: m26LineX, y2: '302', stroke: '#ffffff', 'stroke-width': '1.6', 'stroke-dasharray': '5 5', opacity: '0.85' }, gMetas26);
  const m26PctTxt = el('text', { x: '842', y: '264', fill: '#11141a', 'font-size': '32', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gMetas26);
  m26PctTxt.textContent = '155.6%';
  el('text', { x: '1472', y: '262', 'text-anchor': 'end', fill: '#ffffff', 'font-size': '18', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gMetas26).textContent = '$4,718,322.24 MXN';
  el('text', { x: m26LineX, y: '322', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '13' }, gMetas26).textContent = 'Meta 100% ($3,032,178.58)';

  // Bloque Clientes nuevos + Capacitación / R&S en dos renglones limpios
  el('rect', { x: '816', y: '374', width: '680', height: '148', rx: '12', fill: 'rgba(28,33,43,0.92)' }, gMetas26);
  el('text', { x: '846', y: '418', fill: '#98a0ae', 'font-size': '13', 'font-weight': '600', 'letter-spacing': '1.5' }, gMetas26).textContent = 'CLIENTES NUEVOS INCORPORADOS';
  el('text', { x: '846', y: '482', fill: '#ffffff', 'font-size': '56', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gMetas26).textContent = '17 clientes nuevos';

  el('rect', { x: '816', y: '546', width: '680', height: '154', rx: '12', fill: 'rgba(24,28,36,0.9)' }, gMetas26);
  el('text', { x: '846', y: '588', fill: '#98a0ae', 'font-size': '13', 'font-weight': '600', 'letter-spacing': '1.5' }, gMetas26).textContent = 'CAPACITACIÓN Y RECLUTAMIENTO';
  el('text', { x: '846', y: '630', fill: '#ffffff', 'font-size': '18', 'font-weight': '600' }, gMetas26).textContent = 'Capacitación: 263 cursos (+35.6% vs. 2025)';
  el('text', { x: '846', y: '666', fill: '#d7dbe2', 'font-size': '18', 'font-weight': '500' }, gMetas26).textContent = 'R&S: 142 estudios, 9 ext. / 6 int.';

  // ========================================================================
  // 5. VOLUMEN Y CARTERA ATENDIDA EN 2026
  // ========================================================================
  const gCartera = el('g', { opacity: '0' }, svgEl);
  const cartTop = [
    { x: 816, val: '42', lbl: 'Clientes atendidos', red: true },
    { x: 1050, val: '21', lbl: 'Clientes recurrentes', red: false },
    { x: 1284, val: '17', lbl: 'Clientes nuevos', red: false },
  ];
  cartTop.forEach((c) => {
    el('rect', { x: c.x, y: '184', width: '212', height: '154', rx: '12', fill: c.red ? 'rgba(194,28,37,0.24)' : 'rgba(28,33,43,0.92)' }, gCartera);
    el('text', { x: c.x + 24, y: '266', fill: '#ffffff', 'font-size': '64', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gCartera).textContent = c.val;
    el('text', { x: c.x + 24, y: '312', fill: '#d7dbe2', 'font-size': '14.5', 'font-weight': '500' }, gCartera).textContent = c.lbl;
  });

  el('text', { x: '816', y: '404', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gCartera).textContent = 'VOLUMEN FACTURADO POR ÁREA (2026)';
  const areaBars = chCartera.areasVolume.map((a, idx) => {
    const y = 434 + idx * 106;
    el('text', { x: '816', y: y, fill: '#ffffff', 'font-size': '16', 'font-weight': '600' }, gCartera).textContent = a.name;
    el('text', { x: '1496', y: y, 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '16', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gCartera).textContent = `${formatMXN(a.revenue)} · ${a.growth}`;
    el('rect', { x: '816', y: y + 16, width: '680', height: '30', rx: '7', fill: 'rgba(255,255,255,0.07)' }, gCartera);
    const bar = el('rect', { x: '816', y: y + 16, width: '0', height: '30', rx: '7', fill: idx === 0 ? 'url(#gradRedBar)' : idx === 1 ? '#b0242c' : 'url(#gradGrayBar)' }, gCartera);
    return { bar, targetW: Math.max(24, 680 * (a.sharePct / 100)) };
  });

  // ========================================================================
  // 6. CUÁNTAS PERSONAS ÉRAMOS EN 2025 (3) Y CUÁNTAS SOMOS EN 2026 (5)
  // ========================================================================
  const gPersonas = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: '816', y: '198', width: '326', height: '390', rx: '14', fill: 'rgba(28,33,43,0.92)' }, gPersonas);
  el('text', { x: '979', y: '252', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '16', 'font-weight': '700', 'letter-spacing': '2' }, gPersonas).textContent = 'EQUIPO 2025';
  el('text', { x: '979', y: '392', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '116', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gPersonas).textContent = chPersonas.y2025.display;
  el('text', { x: '979', y: '448', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '16' }, gPersonas).textContent = 'personas';
  // 3 puntos que se encienden uno por uno con el scroll
  const dots2025 = [];
  for (let i = 0; i < 3; i++) {
    el('circle', { cx: 934 + i * 45, cy: '518', r: '12', fill: 'rgba(163,170,182,0.18)' }, gPersonas);
    dots2025.push(el('circle', { cx: 934 + i * 45, cy: '518', r: '12', fill: '#a3aab6', opacity: '0' }, gPersonas));
  }

  el('rect', { x: '1170', y: '198', width: '326', height: '390', rx: '14', fill: 'rgba(194,28,37,0.24)' }, gPersonas);
  el('text', { x: '1333', y: '252', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '16', 'font-weight': '700', 'letter-spacing': '2' }, gPersonas).textContent = 'EQUIPO 2026';
  el('text', { x: '1333', y: '392', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '116', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gPersonas).textContent = chPersonas.y2026.display;
  el('text', { x: '1333', y: '448', 'text-anchor': 'middle', fill: '#f3d7d9', 'font-size': '16', 'font-weight': '600' }, gPersonas).textContent = 'personas consolidadas';
  const dots2026 = [];
  for (let i = 0; i < 5; i++) {
    el('circle', { cx: 1243 + i * 45, cy: '518', r: '12', fill: 'rgba(255,255,255,0.16)' }, gPersonas);
    dots2026.push(el('circle', { cx: 1243 + i * 45, cy: '518', r: '12', fill: '#c21c25', opacity: '0' }, gPersonas));
  }

  el('rect', { x: '816', y: '616', width: '680', height: '66', rx: '10', fill: 'rgba(24,28,36,0.9)' }, gPersonas);
  el('text', { x: '1156', y: '655', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '14.5' }, gPersonas).textContent = 'Estructura de 3 colaboradores en 2025 consolidada en 5 personas durante 2026.';

  // ========================================================================
  // 8. QUÉ APRENDIMOS EN EL 2026 (5 pilares)
  // ========================================================================
  const gAprend = el('g', { opacity: '0' }, svgEl);
  chAprend.pillars.forEach((p, idx) => {
    const y = 166 + idx * 116;
    el('rect', { x: '816', y: y, width: '680', height: '98', rx: '10', fill: 'rgba(28,33,43,0.9)' }, gAprend);
    el('rect', { x: '816', y: y, width: '5', height: '98', fill: '#c21c25' }, gAprend);
    el('text', { x: '844', y: y + 38, fill: '#ffffff', 'font-size': '18', 'font-weight': '700' }, gAprend).textContent = `${String(idx + 1).padStart(2, '0')} · ${p.name}`;
    el('text', { x: '844', y: y + 70, fill: '#d7dbe2', 'font-size': '14.5' }, gAprend).textContent = p.desc;
  });

  // ========================================================================
  // 9. PORCENTAJE DE CRECIMIENTO VS. EL AÑO ANTERIOR (4 barras sin utilidad/margen)
  // ========================================================================
  const gCrec = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '192', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gCrec).textContent = 'VARIACIÓN 2026 VS. 2025 (ENERO–NOVIEMBRE)';
  const crecBars = chCrec.metrics.map((m, idx) => {
    const y = 248 + idx * 124;
    el('text', { x: '816', y: y, fill: '#d7dbe2', 'font-size': '17', 'font-weight': '500' }, gCrec).textContent = m.label;
    el('text', { x: '1496', y: y, 'text-anchor': 'end', fill: '#ffffff', 'font-size': '20', 'font-weight': '700', style: 'font-variant-numeric: tabular-nums;' }, gCrec).textContent = m.value;
    el('rect', { x: '816', y: y + 18, width: '680', height: '32', rx: '7', fill: 'rgba(255,255,255,0.07)' }, gCrec);
    const b = el('rect', { x: '816', y: y + 18, width: '0', height: '32', rx: '7', fill: 'url(#gradRedBar)' }, gCrec);
    return { b, targetW: 680 * (m.pctBar / 100) };
  });

  // ========================================================================
  // 10. METAS PARA EL 2027 (6 áreas en cuadrícula limpia 2x3)
  // ========================================================================
  const gMetas27 = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '164', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gMetas27).textContent = 'PRIORIDADES POR ÁREA · 2027';
  chMetas27.areaPriorities.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 816 + col * 350;
    const y = 192 + row * 190;
    el('rect', { x: x, y: y, width: '330', height: '168', rx: '12', fill: 'rgba(28,33,43,0.92)' }, gMetas27);
    el('rect', { x: x, y: y, width: '330', height: '4', fill: '#c21c25' }, gMetas27);
    el('text', { x: x + 22, y: y + 44, fill: '#ffffff', 'font-size': '18', 'font-weight': '700' }, gMetas27).textContent = item.area;
    // Wrapping simple en 2 líneas
    const words = item.goal.split(' ');
    const mid = Math.ceil(words.length / 2);
    el('text', { x: x + 22, y: y + 86, fill: '#d7dbe2', 'font-size': '14' }, gMetas27).textContent = words.slice(0, mid).join(' ');
    el('text', { x: x + 22, y: y + 112, fill: '#d7dbe2', 'font-size': '14' }, gMetas27).textContent = words.slice(mid).join(' ');
  });

  // ========================================================================
  // 11. CIERRE (3 líneas convergentes)
  // ========================================================================
  const gClose = el('g', { opacity: '0' }, svgEl);
  const closeLines = [
    { d: 'M860 280 C 1060 280, 1180 445, 1340 450 L 1480 450', label: chCierre.areas[0], y: 258 },
    { d: 'M860 451 C 1060 449, 1180 451, 1340 450 L 1480 450', label: chCierre.areas[1], y: 428 },
    { d: 'M860 620 C 1060 620, 1180 455, 1340 450 L 1480 450', label: chCierre.areas[2], y: 598 },
  ].map((p) => {
    const pe = el('path', { d: p.d, fill: 'none', stroke: 'url(#gradLineMerge)', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, gClose);
    pe.setAttribute('stroke-dasharray', '720');
    el('text', { x: '860', y: p.y, fill: '#d7dbe2', 'font-size': '16', 'font-weight': '600' }, gClose).textContent = p.label;
    return pe;
  });
  el('circle', { cx: '1480', cy: '450', r: '8', fill: '#ffffff', stroke: '#c21c25', 'stroke-width': '3' }, gClose);
  el('text', { x: '1480', y: '496', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '15', 'font-weight': '700', 'letter-spacing': '2.4' }, gClose).textContent = 'GESTIÓN RH · 2027';

  // Helper del marco persistente
  const frameRects = [frameBase, frameGrid, frameBloom, frameDark];
  function setFrameRect(x, y, w, h) {
    const xs = x.toFixed(1), ys = y.toFixed(1), ws = w.toFixed(1), hs = h.toFixed(1);
    for (let i = 0; i < frameRects.length; i++) {
      frameRects[i].setAttribute('x', xs);
      frameRects[i].setAttribute('y', ys);
      frameRects[i].setAttribute('width', ws);
      frameRects[i].setAttribute('height', hs);
    }
  }

  // ========================================================================
  // RENDER DETERMINISTA POR SCROLL t ∈ [0, 12]
  // ========================================================================
  function render(t) {
    // 0 -> 1 -> 2..10 -> 11 (el marco se disuelve al entrar Cierre en t=10.8)
    const pToV = smoothstep(0.42, 1.04, t);
    const vToR = smoothstep(1.72, 2.24, t);
    const frameExit = 1 - smoothstep(10.82, 11.18, t);

    let fx = lerp(0, vBox.x, pToV);
    let fy = lerp(0, vBox.y, pToV);
    let fw = lerp(1600, vBox.w, pToV);
    let fh = lerp(900, vBox.h, pToV);

    if (vToR > 0) {
      fx = lerp(fx, rBox.x, vToR);
      fy = lerp(fy, rBox.y, vToR);
      fw = lerp(fw, rBox.w, vToR);
      fh = lerp(fh, rBox.h, vToR);
    }

    setFrameRect(fx, fy, fw, fh);
    gPersistentFrame.setAttribute('opacity', frameExit.toFixed(3));
    frameDark.setAttribute('opacity', lerp(0.0, 0.9, smoothstep(0.55, 1.05, t)).toFixed(3));
    frameBloom.setAttribute('opacity', lerp(1.0, 0.14, smoothstep(0.55, 1.08, t)).toFixed(3));
    frameGrid.setAttribute('opacity', lerp(1.0, 0.22, smoothstep(0.65, 1.12, t)).toFixed(3));

    // Portada luz diagonal
    const coverLightOp = 1 - smoothstep(0.58, 1.02, t);
    gCoverLight.setAttribute('opacity', coverLightOp.toFixed(3));
    if (coverLightOp > 0.001) {
      const shift = lerp(0, -160, smoothstep(0.0, 1.0, t));
      coverBeam1.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
      coverBeam2.setAttribute('transform', `translate(${(shift * 0.6).toFixed(1)}, 0)`);
      const lineOpen = smoothstep(0.35, 0.98, t);
      coverGuideLine.setAttribute('x1', lerp(1160, vTrackX, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y1', lerp(0, bar1Y + barH, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('x2', lerp(700, vTrackX + vTrackW, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y2', lerp(900, bar2Y, lineOpen).toFixed(1));
    }

    // 1 & 2. Facturación <-> Ingresos mes a mes (22 barras compartidas)
    const barsOpen = smoothstep(0.68, 1.18, t);
    const morphToMonthly = smoothstep(1.74, 2.26, t);
    const barsExit = 1 - smoothstep(2.82, 3.08, t);
    const barsVis = smoothstep(0.64, 0.92, t) * barsExit;

    gMorphBars.setAttribute('opacity', barsVis.toFixed(3));
    gFactTracks.setAttribute('opacity', (smoothstep(0.76, 1.06, t) * (1 - smoothstep(1.72, 1.98, t))).toFixed(3));
    gFactLabels.setAttribute('opacity', (smoothstep(0.96, 1.22, t) * (1 - smoothstep(1.7, 1.92, t))).toFixed(3));
    gFactMeta.setAttribute('opacity', (smoothstep(1.32, 1.56, t) * (1 - smoothstep(1.72, 1.9, t))).toFixed(3));
    gMonthlyChrome.setAttribute('opacity', (smoothstep(2.04, 2.32, t) * barsExit).toFixed(3));

    if (barsVis > 0.001) {
      const rxCur = lerp(0, 4, smoothstep(0.05, 0.45, morphToMonthly));
      for (let i = 0; i < morphItems.length; i++) {
        const it = morphItems[i];
        const vx25 = vTrackX + (it.v25.x - vTrackX) * barsOpen;
        const vw25 = it.v25.w * barsOpen;
        const vx26 = vTrackX + (it.v26.x - vTrackX) * barsOpen;
        const vw26 = it.v26.w * barsOpen;

        it.r25.setAttribute('x', lerp(vx25, it.m25.x, morphToMonthly).toFixed(1));
        it.r25.setAttribute('y', lerp(it.v25.y, it.m25.y, morphToMonthly).toFixed(1));
        it.r25.setAttribute('width', Math.max(0, lerp(vw25, it.m25.w, morphToMonthly)).toFixed(1));
        it.r25.setAttribute('height', Math.max(0, lerp(it.v25.h, it.m25.h, morphToMonthly)).toFixed(1));
        it.r25.setAttribute('rx', rxCur.toFixed(1));

        it.r26.setAttribute('x', lerp(vx26, it.m26.x, morphToMonthly).toFixed(1));
        it.r26.setAttribute('y', lerp(it.v26.y, it.m26.y, morphToMonthly).toFixed(1));
        it.r26.setAttribute('width', Math.max(0, lerp(vw26, it.m26.w, morphToMonthly)).toFixed(1));
        it.r26.setAttribute('height', Math.max(0, lerp(it.v26.h, it.m26.h, morphToMonthly)).toFixed(1));
        it.r26.setAttribute('rx', rxCur.toFixed(1));
      }
    }

    // 3. Ingresos 2025 vs 2026 (GRH mes a mes)
    const ingOp = band(t, 2.86, 3.16, 3.82, 4.08);
    gIngresos.setAttribute('opacity', ingOp.toFixed(3));
    if (ingOp > 0.001) {
      const ig = smoothstep(2.92, 3.36, t);
      ingBars.forEach((b) => {
        const ch25 = b.h25 * ig;
        const ch26 = b.h26 * ig;
        b.r25.setAttribute('y', (mB - ch25).toFixed(1));
        b.r25.setAttribute('height', ch25.toFixed(1));
        b.r26.setAttribute('y', (mB - ch26).toFixed(1));
        b.r26.setAttribute('height', ch26.toFixed(1));
      });
    }

    // 4. Servicios
    const sOp = band(t, 3.86, 4.16, 4.82, 5.08);
    gServ.setAttribute('opacity', sOp.toFixed(3));
    if (sOp > 0.001) {
      const sg = smoothstep(3.92, 4.34, t);
      sBar25.setAttribute('width', (680 * (chServ.courses.previous / chServ.courses.current) * sg).toFixed(1));
      sBar26.setAttribute('width', (680 * sg).toFixed(1));
    }

    // 5. Metas 2026: toda la barra es gris debajo de la meta; al cruzarla, toda cambia a rojo
    const m26Op = band(t, 4.86, 5.16, 5.82, 6.08);
    gMetas26.setAttribute('opacity', m26Op.toFixed(3));
    if (m26Op > 0.001) {
      const totalProg = smoothstep(4.92, 5.44, t) * 680;
      const wStr = totalProg.toFixed(1);
      m26FactGray.setAttribute('width', wStr);
      m26FactRed.setAttribute('width', wStr);
      const passedGoal = smoothstep(m26GoalW - 6, m26GoalW + 6, totalProg);
      m26FactRed.setAttribute('opacity', passedGoal.toFixed(3));
      m26PctTxt.setAttribute('fill', passedGoal >= 0.5 ? '#ffffff' : '#11141a');
    }

    // 6. Volumen y Cartera
    const cartOp = band(t, 5.86, 6.16, 6.82, 7.08);
    gCartera.setAttribute('opacity', cartOp.toFixed(3));
    if (cartOp > 0.001) {
      const cg = smoothstep(5.92, 6.36, t);
      areaBars.forEach((a) => a.bar.setAttribute('width', (a.targetW * cg).toFixed(1)));
    }

    // 7. Personas 2025 vs 2026: puntos se encienden uno por uno al avanzar el scroll
    const perOp = band(t, 6.86, 7.16, 7.82, 8.08);
    gPersonas.setAttribute('opacity', perOp.toFixed(3));
    if (perOp > 0.001) {
      dots2025.forEach((dot, idx) => {
        const start = 6.98 + idx * 0.1;
        dot.setAttribute('opacity', smoothstep(start, start + 0.09, t).toFixed(3));
      });
      dots2026.forEach((dot, idx) => {
        const start = 7.22 + idx * 0.085;
        dot.setAttribute('opacity', smoothstep(start, start + 0.08, t).toFixed(3));
      });
    }

    // 8. Qué aprendimos
    gAprend.setAttribute('opacity', band(t, 7.86, 8.16, 8.82, 9.08).toFixed(3));

    // 9. Porcentaje de crecimiento
    const crOp = band(t, 8.86, 9.16, 9.82, 10.08);
    gCrec.setAttribute('opacity', crOp.toFixed(3));
    if (crOp > 0.001) {
      const cg = smoothstep(8.92, 9.38, t);
      crecBars.forEach((c) => c.b.setAttribute('width', (c.targetW * cg).toFixed(1)));
    }

    // 10. Metas 2027
    gMetas27.setAttribute('opacity', band(t, 9.86, 10.16, 10.82, 11.08).toFixed(3));

    // 11. Cierre (3 líneas convergentes)
    const clOp = smoothstep(10.86, 11.18, t);
    gClose.setAttribute('opacity', clOp.toFixed(3));
    if (clOp > 0.001) {
      const ld = smoothstep(10.94, 11.56, t);
      closeLines.forEach((pe) => pe.setAttribute('stroke-dashoffset', (720 * (1 - ld)).toFixed(1)));
    }
  }

  return { render };
}
