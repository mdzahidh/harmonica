// Zoom and pan by rewriting the SVG viewBox: ⌘ + scroll (Ctrl + scroll off the Mac) or a pinch zooms about
// the pointer; a drag or a plain scroll pans. A scroll over the map never scrolls the page.
// A drag longer than a few pixels swallows the click that follows, so panning never moves home.
export interface PanZoom { fit(box: [number, number, number, number]): void; zoom(f: number): void }

/** inset(): the screen pixels at the map's left and bottom that something lies over (the legend, the dock): a fit
 *  keeps the map clear of them */
export function panZoom(svg: SVGSVGElement, inset: () => { left: number; bottom: number } = () => ({ left: 0, bottom: 0 })): PanZoom {
  let vb = [0, 0, 1, 1], home = [0, 0, 1, 1], last: [number, number, number, number] = [0, 0, 1, 1];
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
  // a scroll over the map moves the map, never the page: a plain scroll (two fingers on a trackpad, the wheel, or
  // shift + wheel across) pans it, ⌘ + scroll (Ctrl + scroll off the Mac) or a pinch zooms about the pointer
  svg.addEventListener('wheel', e => {
    e.preventDefault();
    const px = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;              // lines and pages to pixels
    const dx = e.deltaX * px, dy = e.deltaY * px;
    // a trackpad pinch arrives as a wheel event with ctrlKey set, on every platform
    if (mac ? e.metaKey || e.ctrlKey : e.ctrlKey) {
      // a pinch sends small steps; a mouse wheel ~100 px a notch
      zoomAt(Math.exp(-dy * (e.ctrlKey && Math.abs(dy) < 50 ? 0.01 : 0.0015)), e.clientX, e.clientY);
      return;
    }
    const s = toUser(0, 0)[2];
    vb[0] += dx * s; vb[1] += dy * s; set();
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
    // the box whole and centered in the part of the map not under the insets, the view widened to match
    fit(box) {
      last = box;
      const r = svg.getBoundingClientRect(), i = inset(), L = Math.min(i.left, r.width / 3), B = Math.min(i.bottom, r.height * 0.75);
      if ((!L && !B) || !r.width || !r.height) { home = [...box]; vb = [...box]; set(); return; }
      const w = r.width - L, h = r.height - B, s = Math.max(box[2] / w, box[3] / h);
      vb = [box[0] - L * s - (w * s - box[2]) / 2, box[1] - (h * s - box[3]) / 2, r.width * s, r.height * s];
      home = [...vb]; set();
    },
    // 0: fit again, clear of what lies over the map now
    zoom(f) { if (f === 0) this.fit(last); else zoomAt(f); },
  };
}
