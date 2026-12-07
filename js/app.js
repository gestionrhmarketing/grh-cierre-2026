/**
 * Orquestador de la presentación Gestión RH | Cierre anual 2026.
 * Renderiza el contenido aprobado desde `data/gestion-rh-2026.js`.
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
  const [c0, c1, c2, c3, c4, c5, c6] = data.chapters;

  container.innerHTML = `
    <!-- 1. Portada (panel azul completo, marca arriba izq., título abajo izq.) -->
    <article class="scene scene--portada" data-chapter="0" aria-label="Portada">
      <div class="portada-bottom">
        <div>
          <div class="portada-kicker">${c0.kicker}</div>
          <h1 class="portada-title">${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
        </div>
        <div class="portada-meta">
          <p class="portada-areas">${c0.subtitle}</p>
          <div class="scroll-hint">
            <span class="scroll-hint-line" aria-hidden="true"></span>
            <span>${c0.hint}</span>
          </div>
        </div>
      </div>
    </article>

    <!-- 2. Ventas (bloque editorial superior + 2 barras anchas cobalto/azul claro + 3 paneles de apoyo) -->
    <article class="scene scene--ventas" data-chapter="1" aria-label="Ventas">
      <div class="ventas-header">
        <div>
          <div class="kicker">${c1.kicker}</div>
          <h2 class="scene-title">${c1.title}</h2>
          <div class="period-badge">${c1.periodLabel}</div>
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

      <div class="ventas-kpis" data-sub="ventas">
        <div class="kpi-card kpi-card--featured">
          <span class="kpi-card-eyebrow">Cumplimiento de meta</span>
          <span class="kpi-card-val">${c1.goalAttainment.label}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-card-eyebrow">Cartera anual</span>
          <span class="kpi-card-val">${c1.clients.servedLabel}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-card-eyebrow">Adquisición</span>
          <span class="kpi-card-val">${c1.clients.newLabel}</span>
        </div>
      </div>
    </article>

    <!-- 3. Mes a mes -->
    <article class="scene scene--split" data-chapter="2" aria-label="El año mes a mes">
      <div class="split-copy">
        <div class="kicker">${c2.kicker}</div>
        <h2 class="scene-title">${c2.title}</h2>
        <div class="period-badge">${c2.periodLabel}</div>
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
        </div>
        <p class="editorial-note">Datos reales enero–noviembre con la misma escala para 2025 y 2026; sin diciembre proyectado ni suavizado en caídas.</p>
      </div>
      <div></div>
    </article>

    <!-- 4. Rentabilidad -->
    <article class="scene scene--split" data-chapter="3" aria-label="Rentabilidad">
      <div class="split-copy">
        <div class="kicker">${c3.kicker}</div>
        <h2 class="scene-title">${c3.title}</h2>
        <div class="period-badge">${c3.periodLabel}</div>
        <div class="hero-number">${formatMXN(c3.profit.current)}<span class="currency">${c3.profit.unit}</span></div>
        <div class="delta-line">
          <span>Utilidad final</span>
          <span class="delta-pill">+${c3.profit.growthPct}%</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row metric-row--caution">
            <span>Cambio de margen: ${c3.margin.previousPct}% → ${c3.margin.currentPct}%</span>
            <strong>${c3.margin.deltaLabel}</strong>
          </div>
        </div>
        <p class="editorial-note">${c3.margin.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 5. Capacitación -->
    <article class="scene scene--split" data-chapter="4" aria-label="Capacitación">
      <div class="split-copy">
        <div class="kicker">${c4.kicker}</div>
        <h2 class="scene-title">${c4.title}</h2>
        <div class="period-badge">${c4.periodLabel}</div>
        <div class="hero-number">${c4.courses.current}<span class="currency">cursos en 2026</span></div>
        <div class="delta-line">
          <span>frente a ${c4.courses.previous} en 2025</span>
          <span class="delta-pill">+${c4.courses.delta} cursos · +${c4.courses.growthPct}%</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Meses de mayor volumen</span>
            <strong>Junio (${c4.peaks[0].count}) · Julio (${c4.peaks[1].count})</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 6. Reclutamiento y Selección -->
    <article class="scene scene--split" data-chapter="5" aria-label="Reclutamiento y Selección">
      <div class="split-copy">
        <div class="kicker">${c5.kicker}</div>
        <h2 class="scene-title">${c5.title}</h2>
        <div class="period-badge">${c5.periodLabel}</div>
        <div class="hero-number">${c5.studies.count}<span class="currency">${c5.studies.label}</span></div>
        <div class="sub-metrics" data-sub="reclutamiento">
          <div class="metric-row">
            <span>Cobertura externa</span>
            <strong>${c5.placements.external.count} ${c5.placements.external.label}</strong>
          </div>
          <div class="metric-row">
            <span>Movilidad interna</span>
            <strong>${c5.placements.internal.count} ${c5.placements.internal.label}</strong>
          </div>
        </div>
        <p class="editorial-note">${c5.placements.separationNote}</p>
      </div>
      <div></div>
    </article>

    <!-- 7. Cierre -->
    <article class="scene scene--split" data-chapter="6" aria-label="Cierre">
      <div class="split-copy">
        <div class="kicker">${c6.kicker}</div>
        <h2 class="scene-title serif-italic" style="font-size:clamp(2.8rem,4.8vw,4.8rem)">${c6.titleItalic}</h2>
        <p class="portada-areas">${c6.priorityHeading}</p>
        <ul class="priority-list">
          ${c6.priorities.map((p) => `<li>${p}</li>`).join('')}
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
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(191,219,254,0.14)" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#8ea9d4" font-size="11">${tick === 0 ? '$0' : '$' + tick / 1000 + 'k'}</text>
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
        <text x="${cx}" y="${h - 10}" text-anchor="middle" fill="${m.highlight ? '#ffffff' : '#8ea9d4'}" font-size="11" font-weight="${m.highlight ? '700' : '500'}">${m.short}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Comparativa mensual de facturación 2025 vs 2026 de enero a noviembre">
      ${gridLines}
      ${bars}
    </svg>
  `;
}

function buildStaticFlow(container, data) {
  const [c0, c1, c2, c3, c4, c5, c6] = data.chapters;

  container.innerHTML = `
    <section class="flow-section flow-section--hero">
      <div class="portada-kicker">${c0.kicker}</div>
      <h1>${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
      <p class="portada-areas">${c0.subtitle}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c1.kicker}</div>
      <h2>${c1.title}</h2>
      <div class="period-badge">${c1.periodLabel}</div>
      <div class="flow-hero-num">${formatMXN(c1.revenue.current)} <span style="font-size:0.42em;color:var(--bg-sky-soft)">MXN</span></div>
      <div class="delta-line" style="justify-content:flex-start">
        <span>frente a ${formatMXN(c1.revenue.previous)} MXN en 2025</span>
        <span class="delta-pill">+${c1.revenue.growthPct}%</span>
      </div>
      <div class="flow-grid-2">
        <div class="flow-stat">
          <div class="flow-stat-val">155.6%</div>
          <div class="flow-stat-label">de la meta de facturación</div>
        </div>
        <div class="flow-stat">
          <div class="flow-stat-val">42</div>
          <div class="flow-stat-label">clientes atendidos</div>
        </div>
        <div class="flow-stat">
          <div class="flow-stat-label" style="font-size:0.74rem;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:var(--text-muted);margin-top:0;margin-bottom:4px">Adquisición</div>
          <div class="flow-stat-val">${c1.clients.newLabel}</div>
        </div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c2.kicker}</div>
      <h2>${c2.title}</h2>
      <div class="period-badge">${c2.periodLabel}</div>
      <p class="portada-areas">${c2.summary}. Destacan Mayo (${formatMXN(c2.highlights[0].amount)} MXN) y Septiembre (${formatMXN(c2.highlights[1].amount)} MXN).</p>
      <div class="flow-visual">
        ${buildStaticMonthlySVG(c2)}
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c3.kicker}</div>
      <h2>${c3.title}</h2>
      <div class="period-badge">${c3.periodLabel}</div>
      <div class="flow-grid-2">
        <div class="flow-stat">
          <div class="flow-stat-val">${formatMXN(c3.profit.current)}</div>
          <div class="flow-stat-label">Utilidad final MXN (+${c3.profit.growthPct}% vs. 2025)</div>
        </div>
        <div class="flow-stat flow-stat--caution">
          <div class="flow-stat-val">71.5% → 54.5%</div>
          <div class="flow-stat-label">${c3.margin.deltaLabel} · ${c3.margin.note}</div>
        </div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c4.kicker}</div>
      <h2>${c4.title}</h2>
      <div class="period-badge">${c4.periodLabel}</div>
      <div class="flow-grid-2">
        <div class="flow-stat">
          <div class="flow-stat-val">${c4.courses.previous} → ${c4.courses.current}</div>
          <div class="flow-stat-label">cursos (+${c4.courses.delta} cursos · +${c4.courses.growthPct}%)</div>
        </div>
        <div class="flow-stat">
          <div class="flow-stat-val">Jun (45) · Jul (42)</div>
          <div class="flow-stat-label">Meses con mayor número de cursos</div>
        </div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c5.kicker}</div>
      <h2>${c5.title}</h2>
      <div class="period-badge">${c5.periodLabel}</div>
      <div class="flow-hero-num">${c5.studies.count} <span style="font-size:0.42em;color:var(--text-secondary)">${c5.studies.label}</span></div>
      <div class="flow-grid-2">
        <div class="flow-stat">
          <div class="flow-stat-val">${c5.placements.external.count}</div>
          <div class="flow-stat-label">${c5.placements.external.label}</div>
        </div>
        <div class="flow-stat">
          <div class="flow-stat-val">${c5.placements.internal.count}</div>
          <div class="flow-stat-label">${c5.placements.internal.label}</div>
        </div>
      </div>
      <p class="editorial-note" style="margin-top:12px">${c5.placements.separationNote}</p>
    </section>

    <section class="flow-section flow-section--hero">
      <div class="kicker">${c6.kicker}</div>
      <h2 class="serif-italic">${c6.titleItalic}</h2>
      <p class="portada-areas">${c6.priorityHeading}</p>
      <ul class="priority-list">
        ${c6.priorities.map((p) => `<li>${p}</li>`).join('')}
      </ul>
    </section>
  `;
}

function init() {
  document.title = PRESENTATION_DATA.brand.documentTitle;

  const scenesLayer = document.getElementById('scenesLayer');
  const staticFlow = document.getElementById('staticFlow');
  const luminousSvg = document.getElementById('luminousSvg');
  const runwayEl = document.getElementById('scrollRunway');
  const railEl = document.getElementById('chapterRail');
  const chapterCurrentEl = document.getElementById('chapterCurrent');
  const chapterNameEl = document.getElementById('chapterName');
  const progressFillEl = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const beamPrimary = document.querySelector('.backdrop-beam');
  const beamSecondary = document.querySelector('.backdrop-beam--secondary');

  buildDesktopScenes(scenesLayer, PRESENTATION_DATA);
  buildStaticFlow(staticFlow, PRESENTATION_DATA);

  const chapterEls = Array.from(scenesLayer.querySelectorAll('.scene'));
  const subVentas = scenesLayer.querySelector('[data-sub="ventas"]');
  const subRS = scenesLayer.querySelector('[data-sub="reclutamiento"]');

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
    chapterCount: PRESENTATION_DATA.chapters.length,
    onProgress(t, normalized) {
      // Actualización directa por GPU transform (sin tocar variables en :root para evitar recálculo global en Safari)
      const bx = (normalized * 120 - 36).toFixed(1);
      const by = (normalized * 44 - 14).toFixed(1);
      if (beamPrimary) {
        beamPrimary.style.transform = `rotate(-27deg) translate3d(${bx}px, ${by}px, 0)`;
      }
      if (beamSecondary) {
        beamSecondary.style.transform = `rotate(-27deg) translate3d(${(-normalized * 60 + 18).toFixed(1)}px, ${(normalized * 20 - 6).toFixed(1)}px, 0)`;
      }
      progressFillEl.style.transform = `scaleX(${normalized.toFixed(4)})`;

      // Solapamiento breve entre texto saliente y entrante (sin cuadros vacíos entre capítulos)
      chapterEls.forEach((el, idx) => {
        let opacity = 0;
        let translateY = 0;

        if (idx === 0) {
          // Portada sale entre 0.48 y 0.96 mientras Ventas entra desde 0.68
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

      if (subVentas) {
        subVentas.style.setProperty('--sub-reveal', smoothstep(1.24, 1.54, t).toFixed(3));
      }
      if (subRS) {
        subRS.style.setProperty('--sub-reveal', smoothstep(5.32, 5.62, t).toFixed(3));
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
