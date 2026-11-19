// Zoom and pan by rewriting the SVG viewBox: wheel / pinch to zoom about the pointer, drag to pan.
// A drag longer than a few pixels swallows the click that follows, so panning never moves home.
export interface PanZoom { fit(box: [number, number, number, number]): void; zoom(f: number): void }

export function panZoom(svg: SVGSVGElement): PanZoom {
  let vb = [0, 0, 1, 1], home = [0, 0, 1, 1];
  const set = () => svg.setAttribute('viewBox', vb.join(' '));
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
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), e.clientX, e.clientY); }, { passive: false });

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
