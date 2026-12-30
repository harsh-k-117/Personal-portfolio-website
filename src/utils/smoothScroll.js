let activeFrame = 0;

export function cancelSmoothScroll() {
  if (!activeFrame) return;

  window.cancelAnimationFrame(activeFrame);
  activeFrame = 0;
}

export function smoothScrollTo(targetTop, options = {}) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    window.scrollTo({ top: targetTop, behavior: 'auto' });
    return;
  }

  cancelSmoothScroll();

  const startTop = window.scrollY;
  const distance = targetTop - startTop;
  const duration = Math.min(
    options.duration || 760,
    Math.max(420, Math.abs(distance) * 0.18)
  );
  const startTime = performance.now();

  const tick = (now) => {
    const elapsed = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - elapsed, 4);
    window.scrollTo({
      top: startTop + distance * eased,
      left: 0,
      behavior: 'instant',
    });

    if (elapsed < 1) {
      activeFrame = window.requestAnimationFrame(tick);
      return;
    }

    activeFrame = 0;
  };

  activeFrame = window.requestAnimationFrame(tick);
}

export function smoothScrollToElement(element, options = {}) {
  if (!element) return;

  const rect = element.getBoundingClientRect();
  const topOffset = options.offset ?? 96;
  smoothScrollTo(
    Math.max(0, window.scrollY + rect.top - topOffset),
    options
  );
}

window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });
window.addEventListener('keydown', (event) => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
    cancelSmoothScroll();
  }
}, { passive: true });
