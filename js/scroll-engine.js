/**
 * Motor de scroll nativo, navegación por teclado y pantalla completa.
 * - NUNCA secuestra la rueda del mouse (sin preventDefault en wheel).
 * - NUNCA avanza automáticamente.
 * - Al dejar de desplazar, el relato se detiene en el punto exacto.
 */

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

export function initScrollEngine({ runwayEl, chapterCount, onProgress, onChapterChange }) {
  // Puntos de descanso ideales (en unidades de progreso t ∈ [0, chapterCount]) para cada capítulo
  const CHAPTER_ANCHORS = Array.from({ length: chapterCount }, (_, idx) => {
    if (idx === 0) return 0.0;
    if (idx === 1) return 1.56;
    if (idx === chapterCount - 1) return chapterCount - 0.24;
    return idx + 0.52;
  });

  let rafId = null;
  let lastChapter = -1;

  function getMaxScroll() {
    const rect = runwayEl.getBoundingClientRect();
    const totalHeight = runwayEl.offsetHeight;
    return Math.max(1, totalHeight - window.innerHeight);
  }

  function getProgressFromScroll() {
    const maxScroll = getMaxScroll();
    const ratio = clamp(window.scrollY / maxScroll, 0, 1);
    return ratio * chapterCount;
  }

  function getActiveChapter(t) {
    return Math.min(chapterCount - 1, Math.max(0, Math.floor(t + 0.08)));
  }

  function tick() {
    rafId = null;
    const t = getProgressFromScroll();
    const maxScroll = getMaxScroll();
    const normalized = clamp(window.scrollY / maxScroll, 0, 1);

    onProgress(t, normalized);

    const active = getActiveChapter(t);
    if (active !== lastChapter) {
      lastChapter = active;
      onChapterChange(active);
    }
  }

  function scheduleTick() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function scrollToChapter(index) {
    const clampedIdx = Math.min(chapterCount - 1, Math.max(0, index));
    const maxScroll = getMaxScroll();
    const targetT = CHAPTER_ANCHORS[clampedIdx] ?? clampedIdx + 0.5;
    const targetY = Math.round((targetT / chapterCount) * maxScroll);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  // Escucha pasiva del scroll nativo (sin secuestrar rueda ni touch)
  window.addEventListener('scroll', scheduleTick, { passive: true });
  window.addEventListener('resize', scheduleTick, { passive: true });

  // Navegación por teclado para operador de proyector
  window.addEventListener('keydown', (e) => {
    // En modo flujo móvil o movimiento reducido, no interferir con scroll normal del navegador
    if (window.matchMedia('(max-width: 959px), (prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const active = lastChapter < 0 ? 0 : lastChapter;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      scrollToChapter(active + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      scrollToChapter(active - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToChapter(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToChapter(chapterCount - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  // Render inicial inmediato
  tick();

  return {
    scrollToChapter,
    refresh: scheduleTick,
  };
}

export function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const root = document.documentElement;
    if (root.requestFullscreen) {
      root.requestFullscreen().catch(() => {});
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}
