/**
 * Orquestador de la presentación Gestión RH | Cierre anual 2026.
 * 12 capítulos: Portada + 10 secciones ejecutivas solicitadas + Cierre.
 * Renderiza tanto el escenario fijo de escritorio como el modo lectura móvil/movimiento reducido.
 */

import { PRESENTATION_DATA } from '../data/gestion-rh-2026.js';
import { createFrameMorph, formatMXN, formatCompactK } from './frame-morph.js';
import { initScrollEngine, toggleFullscreen } from './scroll-engine.js';

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function buildDesktopScenes(container, data) {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11] = data.chapters;

  container.innerHTML = `
    <!-- 01. Portada -->
    <article class="scene scene--portada" data-chapter="0" aria-label="Portada">
      <div class="portada-bottom">
        <div>
          <div class="portada-kicker">${c0.kicker}</div>
          <h1 class="portada-title">${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
        </div>
        <div class="portada-meta">
          <p class="portada-areas">${c0.subtitle}</p>
          <p class="editorial-note">${c0.periodNote}</p>
        </div>
      </div>
    </article>

    <!-- 02. Facturación 2025 y 2026 -->
    <article class="scene scene--ventas" data-chapter="1" aria-label="Facturación 2025 y 2026">
      <div class="ventas-header">
        <div>
          <div class="kicker">${c1.kicker}</div>
          <h2 class="scene-title">${c1.title}</h2>
        </div>
        <div class="ventas-hero-block">
          <div class="hero-number">${formatMXN(c1.revenue.current)}<span class="currency">${c1.revenue.unit}</span></div>
          <div class="delta-line">
            <span>frente a ${formatMXN(c1.revenue.previous)} MXN en 2025</span>
            <span class="delta-pill">+${c1.revenue.growthPct}%</span>
          </div>
        </div>
      </div>

      <div class="ventas-bars-spacer" aria-hidden="true"></div>

      <div class="ventas-kpis" data-sub="facturacion">
        ${c1.areas
          .map(
            (a, idx) => `
          <div class="kpi-card ${idx === 0 ? 'kpi-card--featured' : ''}">
            <span class="kpi-card-eyebrow">${a.name}</span>
            <span class="kpi-card-val">${formatMXN(a.amount)} · ${a.growth}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </article>

    <!-- 03. Desglose mes por mes -->
    <article class="scene scene--split" data-chapter="2" aria-label="Desglose mes por mes">
      <div class="split-copy">
        <div class="kicker">${c2.kicker}</div>
        <h2 class="scene-title">${c2.title}</h2>
        <p class="portada-areas">${c2.summary}.</p>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Mejor mes · Mayo</span>
            <strong>${formatMXN(c2.highlights[0].amount)} MXN</strong>
          </div>
          <div class="metric-row">
            <span>Segundo pico · Septiembre</span>
            <strong>${formatMXN(c2.highlights[1].amount)} MXN</strong>
          </div>
          <div class="metric-row">
            <span>Utilidad final · Margen 71.5% → 54.5%</span>
            <strong>${formatMXN(c2.profitability.profit2026)} (+${c2.profitability.profitGrowthPct}%)</strong>
          </div>
        </div>
        <p class="editorial-note">${c2.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 04. Ingresos 2025 vs 2026 (Mes por mes) -->
    <article class="scene scene--split" data-chapter="3" aria-label="Ingresos 2025 vs 2026">
      <div class="split-copy">
        <div class="kicker">${c3.kicker}</div>
        <h2 class="scene-title">${c3.title}</h2>
        <div class="hero-number">${formatMXN(c3.total2026)}<span class="currency">${c3.unit}</span></div>
        <div class="delta-line">
          <span>frente a ${formatMXN(c3.total2025)} MXN en 2025</span>
          <span class="delta-pill">${c3.diffPct}%</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Diferencia acumulada (ene–nov)</span>
            <strong>${formatMXN(c3.diff)} MXN</strong>
          </div>
          <div class="metric-row">
            <span>Mes de mayor cobranza 2026 · Junio</span>
            <strong>${formatMXN(540648.72)} MXN</strong>
          </div>
        </div>
        <p class="editorial-note">${c3.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 05. Número de Servicios -->
    <article class="scene scene--split" data-chapter="4" aria-label="Número de servicios">
      <div class="split-copy">
        <div class="kicker">${c4.kicker}</div>
        <h2 class="scene-title">${c4.title}</h2>
        <div class="period-badge">${c4.periodLabel}</div>
        <div class="hero-number">${c4.courses.current}<span class="currency">cursos en 2026</span></div>
        <div class="delta-line">
          <span>frente a ${c4.courses.previous} en 2025</span>
          <span class="delta-pill">+${c4.courses.delta} · +${c4.courses.growthPct}%</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Estudios socioeconómicos</span>
            <strong>${c4.rhServices.studies}</strong>
          </div>
          <div class="metric-row">
            <span>Clientes atendidos · Picos de cursos</span>
            <strong>${c4.clientsRH.total2026} · ${c4.courses.peaks}</strong>
          </div>
          <div class="metric-row">
            <span>Normatividad</span>
            <strong>Proyecto NOM-035</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 06. Metas 2026 -->
    <article class="scene scene--split" data-chapter="5" aria-label="Metas 2026">
      <div class="split-copy">
        <div class="kicker">${c5.kicker}</div>
        <h2 class="scene-title">${c5.title}</h2>
        <div class="period-badge">${c5.periodLabel}</div>
        <div class="hero-number">${c5.revenueGoal.attainmentPct}%<span class="currency">de la meta de facturación</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Meta: +25% (${formatMXN(3032178.58)})</span>
            <strong>Logrado: ${formatMXN(c5.revenueGoal.actual)}</strong>
          </div>
          <div class="metric-row">
            <span>Adquisición comercial</span>
            <strong>${c5.clientsGoal.resultLabel}</strong>
          </div>
        </div>
        <p class="editorial-note">${c5.otherAreasNote}</p>
      </div>
      <div></div>
    </article>

    <!-- 07. Volumen y Cartera atendida en el 2026 -->
    <article class="scene scene--split" data-chapter="6" aria-label="Volumen y cartera atendida en 2026">
      <div class="split-copy">
        <div class="kicker">${c6.kicker}</div>
        <h2 class="scene-title">${c6.title}</h2>
        <div class="period-badge">${c6.periodLabel}</div>
        <div class="hero-number">${c6.clientsTotal}<span class="currency">clientes atendidos</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Clientes activos recurrentes (+1 vez)</span>
            <strong>${c6.clientsRecurring} clientes</strong>
          </div>
          <div class="metric-row">
            <span>Clientes nuevos incorporados</span>
            <strong>${c6.clientsNew} clientes</strong>
          </div>
        </div>
        <p class="editorial-note">${c6.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 08. Cuántas personas éramos en 2025 y cuántas somos en 2026 -->
    <article class="scene scene--split" data-chapter="7" aria-label="Equipo 2025 vs 2026">
      <div class="split-copy">
        <div class="kicker">${c7.kicker}</div>
        <h2 class="scene-title">${c7.title}</h2>
        <div class="period-badge">${c7.periodLabel}</div>
        <div class="hero-number">${c7.y2025.display} → ${c7.y2026.display}<span class="currency">personas</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>2025</span>
            <strong>${c7.y2025.label}</strong>
          </div>
          <div class="metric-row">
            <span>2026</span>
            <strong>${c7.y2026.label}</strong>
          </div>
        </div>
        <p class="editorial-note">${c7.y2025.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 09. Qué aprendimos en el 2026 -->
    <article class="scene scene--split" data-chapter="8" aria-label="Qué aprendimos en el 2026">
      <div class="split-copy">
        <div class="kicker">${c8.kicker}</div>
        <h2 class="scene-title">${c8.title}</h2>
        <div class="period-badge">${c8.periodLabel}</div>
        <p class="portada-areas">${c8.coreLearning}</p>
        <p class="editorial-note">Reto clave atendido: mantener la continuidad de los servicios y cuidar la rentabilidad ante requerimientos simultáneos.</p>
      </div>
      <div></div>
    </article>

    <!-- 10. Porcentaje de Crecimiento vs. el año anterior -->
    <article class="scene scene--split" data-chapter="9" aria-label="Porcentaje de crecimiento vs año anterior">
      <div class="split-copy">
        <div class="kicker">${c9.kicker}</div>
        <h2 class="scene-title">${c9.title}</h2>
        <div class="period-badge">${c9.periodLabel}</div>
        <div class="hero-number">${c9.headlinePct}</div>
        <p class="portada-areas" style="margin-top:-6px">${c9.headlineLabel}</p>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Motor principal · Reclutamiento (ESE)</span>
            <strong>+309.7%</strong>
          </div>
          <div class="metric-row">
            <span>Capacitación GRH (facturación)</span>
            <strong>+47.0%</strong>
          </div>
          <div class="metric-row">
            <span>Cursos impartidos (194 → 263)</span>
            <strong>+35.6%</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 11. Metas para el 2027 -->
    <article class="scene scene--split" data-chapter="10" aria-label="Metas para el 2027">
      <div class="split-copy">
        <div class="kicker">${c10.kicker}</div>
        <h2 class="scene-title">${c10.title}</h2>
        <div class="period-badge">${c10.periodLabel}</div>
        <ul class="priority-list">
          ${c10.suggestedTargets.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div></div>
    </article>

    <!-- 12. Cierre -->
    <article class="scene scene--split" data-chapter="11" aria-label="Cierre">
      <div class="split-copy">
        <div class="kicker">${c11.kicker}</div>
        <h2 class="scene-title serif-italic" style="font-size:clamp(2.8rem,4.8vw,4.8rem)">${c11.titleItalic}</h2>
        <p class="portada-areas">${c11.closingCopy}</p>
        <ul class="priority-list">
          ${c11.priorities.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <div></div>
    </article>
  `;
}

function buildStaticMonthlySVG(c2) {
  const w = 680;
  const h = 250;
  const padL = 54;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const plotH = h - padT - padB;
  const slot = (w - padL - padR) / c2.months.length;

  const gridLines = [0, 250000, 500000, 750000]
    .map((tick) => {
      const y = padT + plotH - (tick / c2.scaleMax) * plotH;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(255,255,255,0.12)" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#98a0ae" font-size="11">${tick === 0 ? '$0' : '$' + tick / 1000 + 'k'}</text>
      `;
    })
    .join('');

  const bars = c2.months
    .map((m, i) => {
      const cx = padL + slot * i + slot / 2;
      const h25 = (m.y2025 / c2.scaleMax) * plotH;
      const h26 = (m.y2026 / c2.scaleMax) * plotH;
      const fill26 = m.highlight ? '#d2242e' : '#c21c25';
      return `
        <rect x="${cx - 13}" y="${padT + plotH - h25}" width="11" height="${h25}" rx="2" fill="#9ca3af" />
        <rect x="${cx + 1}" y="${padT + plotH - h26}" width="13" height="${h26}" rx="3" fill="${fill26}" />
        ${m.highlight ? `<text x="${cx + 7}" y="${padT + plotH - h26 - 6}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${formatCompactK(m.y2026)}</text>` : ''}
        <text x="${cx}" y="${h - 10}" text-anchor="middle" fill="${m.highlight ? '#ffffff' : '#98a0ae'}" font-size="11" font-weight="${m.highlight ? '700' : '500'}">${m.short}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Comparativa mensual 2025 vs 2026 de enero a noviembre">
      ${gridLines}
      ${bars}
    </svg>
  `;
}

function buildStaticFlow(container, data) {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11] = data.chapters;

  container.innerHTML = `
    <section class="flow-section flow-section--hero">
      <div class="portada-kicker">${c0.kicker}</div>
      <h1>${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
      <p class="portada-areas">${c0.subtitle}</p>
      <p class="editorial-note">${c0.periodNote}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c1.kicker}</div>
      <h2>${c1.title}</h2>
      <div class="flow-hero-num">${formatMXN(c1.revenue.current)} <span style="font-size:0.42em;color:var(--text-muted)">MXN</span></div>
      <div class="delta-line" style="justify-content:flex-start">
        <span>frente a ${formatMXN(c1.revenue.previous)} MXN en 2025</span>
        <span class="delta-pill">+${c1.revenue.growthPct}%</span>
      </div>
      <div class="flow-grid-2">
        ${c1.areas.map((a) => `<div class="flow-stat"><div class="flow-stat-val">${formatMXN(a.amount)}</div><div class="flow-stat-label">${a.name} · ${a.growth}</div></div>`).join('')}
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c2.kicker}</div>
      <h2>${c2.title}</h2>
      <p class="portada-areas">${c2.summary}.</p>
      <div class="flow-visual">${buildStaticMonthlySVG(c2)}</div>
      <p class="editorial-note" style="margin-top:12px">${c2.note}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c3.kicker}</div>
      <h2>${c3.title}</h2>
      <div class="flow-hero-num">${formatMXN(c3.total2026)} <span style="font-size:0.42em;color:var(--text-muted)">MXN</span></div>
      <div class="delta-line" style="justify-content:flex-start">
        <span>frente a ${formatMXN(c3.total2025)} MXN en 2025</span>
        <span class="delta-pill">${c3.diffPct}%</span>
      </div>
      <p class="editorial-note" style="margin-top:12px">${c3.note}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c4.kicker}</div>
      <h2>${c4.title}</h2>
      <div class="period-badge">${c4.periodLabel}</div>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c4.courses.previous} → ${c4.courses.current}</div><div class="flow-stat-label">Cursos impartidos (+${c4.courses.growthPct}% · ${c4.courses.peaks})</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c4.rhServices.studies}</div><div class="flow-stat-label">Estudios socioeconómicos · ${c4.rhServices.psychometric} psicométricas · ${c4.rhServices.polygraph} polígrafo</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c4.clientsRH.total2026}</div><div class="flow-stat-label">${c4.clientsRH.note}</div></div>
        <div class="flow-stat"><div class="flow-stat-val">NOM-035</div><div class="flow-stat-label">${c4.norms.label}</div></div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c5.kicker}</div>
      <h2>${c5.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c5.revenueGoal.attainmentPct}%</div><div class="flow-stat-label">Cumplimiento de meta de facturación (${formatMXN(c5.revenueGoal.actual)})</div></div>
        <div class="flow-stat"><div class="flow-stat-val">17</div><div class="flow-stat-label">${c5.clientsGoal.resultLabel}</div></div>
      </div>
      <p class="editorial-note" style="margin-top:12px">${c5.otherAreasNote}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c6.kicker}</div>
      <h2>${c6.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c6.clientsTotal}</div><div class="flow-stat-label">Clientes atendidos</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c6.clientsRecurring}</div><div class="flow-stat-label">Clientes recurrentes</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c6.clientsNew}</div><div class="flow-stat-label">Clientes nuevos</div></div>
      </div>
      <p class="editorial-note" style="margin-top:12px">${c6.note}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c7.kicker}</div>
      <h2>${c7.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c7.y2025.display}</div><div class="flow-stat-label">${c7.y2025.label} · ${c7.y2025.note}</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c7.y2026.display}</div><div class="flow-stat-label">${c7.y2026.label} · ${c7.y2026.note}</div></div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c8.kicker}</div>
      <h2>${c8.title}</h2>
      <p class="portada-areas">${c8.coreLearning}</p>
      <ul class="priority-list">${c8.pillars.map((p) => `<li><strong>${p.name}:</strong>&nbsp;${p.desc}</li>`).join('')}</ul>
    </section>

    <section class="flow-section">
      <div class="kicker">${c9.kicker}</div>
      <h2>${c9.title}</h2>
      <div class="flow-grid-2">
        ${c9.metrics.map((m) => `<div class="flow-stat"><div class="flow-stat-val">${m.value}</div><div class="flow-stat-label">${m.label}</div></div>`).join('')}
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c10.kicker}</div>
      <h2>${c10.title}</h2>
      <div class="flow-grid-2">
        ${c10.areaPriorities.map((a) => `<div class="flow-stat"><div class="flow-stat-val" style="font-size:1.2rem">${a.area}</div><div class="flow-stat-label">${a.goal}</div></div>`).join('')}
      </div>
      <ul class="priority-list" style="margin-top:16px">${c10.suggestedTargets.map((s) => `<li>${s}</li>`).join('')}</ul>
    </section>

    <section class="flow-section flow-section--hero">
      <div class="kicker">${c11.kicker}</div>
      <h2 class="serif-italic">${c11.titleItalic}</h2>
      <p class="portada-areas">${c11.closingCopy}</p>
    </section>
  `;
}

function init() {
  document.title = PRESENTATION_DATA.brand.documentTitle;

  const totalChapters = PRESENTATION_DATA.chapters.length;
  const scenesLayer = document.getElementById('scenesLayer');
  const staticFlow = document.getElementById('staticFlow');
  const luminousSvg = document.getElementById('luminousSvg');
  const runwayEl = document.getElementById('scrollRunway');
  const railEl = document.getElementById('chapterRail');
  const chapterCurrentEl = document.getElementById('chapterCurrent');
  const chapterTotalEl = document.getElementById('chapterTotal');
  const chapterNameEl = document.getElementById('chapterName');
  const progressFillEl = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const beamPrimary = document.querySelector('.backdrop-beam');
  const beamSecondary = document.querySelector('.backdrop-beam--secondary');

  if (chapterTotalEl) {
    chapterTotalEl.textContent = `/ ${String(totalChapters).padStart(2, '0')}`;
  }

  buildDesktopScenes(scenesLayer, PRESENTATION_DATA);
  buildStaticFlow(staticFlow, PRESENTATION_DATA);

  const chapterEls = Array.from(scenesLayer.querySelectorAll('.scene'));
  const subFact = scenesLayer.querySelector('[data-sub="facturacion"]');

  railEl.innerHTML = PRESENTATION_DATA.chapters
    .map(
      (ch, idx) => `
      <button class="rail-dot" type="button" data-goto="${idx}" aria-label="Ir al capítulo ${idx + 1}: ${ch.label}">
        <span class="rail-tooltip">${String(idx + 1).padStart(2, '0')} · ${ch.label}</span>
      </button>
    `
    )
    .join('');

  const railDots = Array.from(railEl.querySelectorAll('.rail-dot'));
  const frameMorph = createFrameMorph(luminousSvg, PRESENTATION_DATA);

  const engine = initScrollEngine({
    runwayEl,
    chapterCount: totalChapters,
    onProgress(t, normalized) {
      const bx = (normalized * 120 - 36).toFixed(1);
      const by = (normalized * 44 - 14).toFixed(1);
      if (beamPrimary) {
        beamPrimary.style.transform = `rotate(-27deg) translate3d(${bx}px, ${by}px, 0)`;
      }
      if (beamSecondary) {
        beamSecondary.style.transform = `rotate(-27deg) translate3d(${(-normalized * 60 + 18).toFixed(1)}px, ${(normalized * 20 - 6).toFixed(1)}px, 0)`;
      }
      progressFillEl.style.transform = `scaleX(${normalized.toFixed(4)})`;

      chapterEls.forEach((el, idx) => {
        let opacity = 0;
        let translateY = 0;

        if (idx === 0) {
          const fadeOut = 1 - smoothstep(0.48, 0.96, t);
          opacity = fadeOut;
          translateY = (1 - fadeOut) * -18;
        } else if (idx === chapterEls.length - 1) {
          const fadeIn = smoothstep(idx - 0.24, idx + 0.12, t);
          opacity = fadeIn;
          translateY = (1 - fadeIn) * 18;
        } else {
          const fadeIn = smoothstep(idx - 0.32, idx + 0.08, t);
          const fadeOut = 1 - smoothstep(idx + 0.68, idx + 1.04, t);
          opacity = fadeIn * fadeOut;
          translateY = (1 - fadeIn) * 18 + (1 - fadeOut) * -18;
        }

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        el.classList.toggle('is-active', opacity > 0.45);
      });

      if (subFact) {
        subFact.style.setProperty('--sub-reveal', smoothstep(1.24, 1.54, t).toFixed(3));
      }

      frameMorph.render(t);
    },
    onChapterChange(activeIdx) {
      const ch = PRESENTATION_DATA.chapters[activeIdx];
      chapterCurrentEl.textContent = String(activeIdx + 1).padStart(2, '0');
      chapterNameEl.textContent = ch.label;
      railDots.forEach((dot, idx) => {
        if (idx === activeIdx) {
          dot.setAttribute('aria-current', 'step');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    },
  });

  railDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      engine.scrollToChapter(Number(dot.dataset.goto));
    });
  });

  fullscreenBtn.addEventListener('click', () => {
    toggleFullscreen();
  });

  document.addEventListener('fullscreenchange', () => {
    const isFs = Boolean(document.fullscreenElement);
    fullscreenBtn.setAttribute('aria-pressed', String(isFs));
    const label = fullscreenBtn.querySelector('span');
    if (label) {
      label.textContent = isFs ? 'Salir' : 'Pantalla completa';
    }
  });
}

init();
