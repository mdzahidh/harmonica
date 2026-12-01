// Zoom and pan by rewriting the SVG viewBox: ⌘ + scroll (Ctrl + scroll off the Mac) or a pinch zooms about
// the pointer, drag pans. A plain scroll is left to the page, with a brief hint naming the zoom gesture.
// A drag longer than a few pixels swallows the click that follows, so panning never moves home.
export interface PanZoom { fit(box: [number, number, number, number]): void; zoom(f: number): void }

export function panZoom(svg: SVGSVGElement): PanZoom {
  let vb = [0, 0, 1, 1], home = [0, 0, 1, 1];
  // --upx: map units per screen pixel, so CSS can draw lines a fixed number of screen pixels wide
  const scale = () => svg.style.setProperty('--upx', String(toUser(0, 0)[2]));
  const set = () => { svg.setAttribute('viewBox', vb.join(' ')); scale(); };
  const toUser = (cx: number, cy: number) => {
    const r = svg.getBoundingClientRect(), s = Math.max(vb[2] / r.width, vb[3] / r.height);   // meet
    const ox = (r.width * s - vb[2]) / 2, oy = (r.height * s - vb[3]) / 2;
    return [vb[0] - ox + (cx - r.left) * s, vb[1] - oy + (cy - r.top) * s, s];
  };
  const zoomAt = (f: number, cx?: number, cy?: number) => {
    const r = svg.getBoundingClientRect();
    const [ux, uy] = toUser(cx ?? r.left + r.width / 2, cy ?? r.top + r.height / 2);
    const w = Math.min(home[2] * 1.5, Math.max(home[2] / 6, vb[2] / f)), k = w / vb[2];
    vb = [ux - (ux - vb[0]) * k, uy - (uy - vb[1]) * k, vb[2] * k, vb[3] * k];
    set();
  };
  new ResizeObserver(scale).observe(svg);                    // the same view in a wider or narrower box
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const hint = document.createElement('div');
  hint.className = 'zoomhint'; hint.setAttribute('aria-hidden', 'true');
  hint.textContent = `${mac ? '⌘' : 'Ctrl'} + scroll to zoom`;
  svg.parentElement?.append(hint);
  let hintTimer = 0;
  svg.addEventListener('wheel', e => {
    // a trackpad pinch arrives as a wheel event with ctrlKey set, on every platform
    if (!(mac ? e.metaKey || e.ctrlKey : e.ctrlKey)) {
      hint.classList.add('on'); clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => hint.classList.remove('on'), 1200);
      return;                                                  // the page scrolls
    }
    e.preventDefault();
    hint.classList.remove('on');
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);   // lines and pages to pixels
    // a pinch sends small steps; a mouse wheel ~100 px a notch
    zoomAt(Math.exp(-dy * (e.ctrlKey && Math.abs(dy) < 50 ? 0.01 : 0.0015)), e.clientX, e.clientY);
  }, { passive: false });

  const ptrs = new Map<number, [number, number]>();
  let moved = 0, pinch0 = 0;
  svg.addEventListener('pointerdown', e => {
    ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); }
  });
  svg.addEventListener('pointermove', e => {
    const last = ptrs.get(e.pointerId);
    if (!last) return;
    const dx = e.clientX - last[0], dy = e.clientY - last[1];
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 6) {
        if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
        const s = toUser(0, 0)[2];
        vb[0] -= dx * s; vb[1] -= dy * s; set(); svg.classList.add('panning');
      }
    } else if (ptrs.size === 2) {
      moved = 99;
      const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch0) zoomAt(d / pinch0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pinch0 = d;
    }
  });
  const up = (e: PointerEvent) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; svg.classList.remove('panning'); };
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  svg.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);

  return {
    fit(box) { home = [...box]; vb = [...box]; set(); },
    zoom(f) { if (f === 0) { vb = [...home]; set(); } else zoomAt(f); },
  };
}
