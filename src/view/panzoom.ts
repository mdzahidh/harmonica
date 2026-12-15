// Zoom and pan by rewriting the SVG viewBox: ⌘ + scroll (Ctrl + scroll off the Mac) or a pinch zooms about
// the pointer; a drag or a plain scroll pans. A scroll over the map never scrolls the page.
// A drag longer than a few pixels swallows the click that follows, so panning never moves home.
export interface PanZoom {
  /** show `focus` (else the box) whole; zooming out still reaches the whole box */
  fit(box: [number, number, number, number], focus?: [number, number, number, number]): void;
  /** the map's space changed (a panel opened, the neck folded): fit again, unless the user has zoomed or panned
   *  since the last fit, whose view is then kept (U1) */
  refit(): void;
  /** f > 0: zoom by f, as the +/- buttons do (eased, about focus, in map units, which glides to the middle of the
   *  map's visible part; with none, about that middle); 0: fit again, eased */
  zoom(f: number, focus?: [number, number] | null): void;
  /** a camera move of the app's own (the way to the circle of fifths, F23): held, no refit moves the view; tween runs
   *  from the view as it is to `box`'s fit, t 0 … 1, and land() ends it there as a fit */
  hold(on: boolean): void;
  /** whether the user has zoomed or panned since the last fit */
  moved(): boolean;
  /** whether a camera move of the app's own is under way (hold) */
  busy(): boolean;
  /** ⤢: glide to show `focus` (else the box) whole, clear of what lies over the map; it becomes the last fit */
  reset(box: [number, number, number, number], focus?: [number, number, number, number]): void;
  /** move the view by (dx, dy) map units, at the same zoom: the last fit moves with it */
  shift(dx: number, dy: number): void;
  tween(box: [number, number, number, number], t: number, focus?: [number, number, number, number]): void;
}

/** inset(): the screen pixels at the map's left and bottom that something lies over (the legend, the dock): a fit
 *  keeps the map clear of them */
export function panZoom(svg: SVGSVGElement, inset: () => { left: number; bottom: number } = () => ({ left: 0, bottom: 0 })): PanZoom {
  let vb = [0, 0, 1, 1], home = [0, 0, 1, 1], last: [number, number, number, number] = [0, 0, 1, 1];
  let wholeW = 1, touched = false;     // touched: the user zoomed or panned since the last fit
  let held = false, from: number[] | null = null;   // a camera move of the app's own: refits wait; where it set out
  // --upx: map units per screen pixel, so CSS can draw lines a fixed number of screen pixels wide
  // and each hairline (line.hair) 1.3 screen px wide, set as its attribute: WebKit does not repaint a line whose
  // width comes from a calc() on --upx when only the variable changes (edges went missing in Safari after a zoom)
  const scale = () => {
    const upx = toUser(0, 0)[2];
    svg.style.setProperty('--upx', String(upx));
    const w = String(1.3 * upx);
    const hs = svg.querySelectorAll('line.hair');
    hs.forEach(l => l.setAttribute('stroke-width', w));
    // and WebKit keeps a line's old paint area after the zoom, drawing it cut short or not at all: the group taken
    // out and put back, its lines are laid out afresh
    const g = hs[0]?.parentNode;
    if (g?.parentNode) g.parentNode.insertBefore(g, g.nextSibling);
  };
  const set = () => { svg.setAttribute('viewBox', vb.join(' ')); scale(); };
  // the view (w × h) that puts map point (ux, uy) at screen point (sx, sy), as the SVG's "meet" places it
  const viewFor = (w: number, h: number, ux: number, uy: number, sx: number, sy: number) => {
    const r = svg.getBoundingClientRect(), s = Math.max(w / r.width, h / r.height);
    const ox = (r.width * s - w) / 2, oy = (r.height * s - h) / 2;
    return [ux + ox - (sx - r.left) * s, uy + oy - (sy - r.top) * s, w, h];
  };
  // the middle of the map's visible part: clear of what lies over it (the legend at the left, the dock at the bottom)
  const middle = () => {
    const r = svg.getBoundingClientRect(), i = inset(), L = Math.min(i.left, r.width / 3), B = Math.min(i.bottom, r.height * 0.75);
    return [r.left + L + (r.width - L) / 2, r.top + (r.height - B) / 2];
  };
  // an eased glide over ~280ms (at once where the system asks for less motion); a gesture or a drag stops it
  let raf = 0;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const glide = (frame: (e: number) => void) => {
    stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { frame(1); return; }
    const t0 = performance.now(), T = 280;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - p, 3);      // ease out
      frame(e);
      raf = p < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  const toUser = (cx: number, cy: number) => {
    const r = svg.getBoundingClientRect(), s = Math.max(vb[2] / r.width, vb[3] / r.height);   // meet
    const ox = (r.width * s - vb[2]) / 2, oy = (r.height * s - vb[3]) / 2;
    return [vb[0] - ox + (cx - r.left) * s, vb[1] - oy + (cy - r.top) * s, s];
  };
  // the width a zoom may reach: from a sixth of the fitted view to half again as wide; the gestures and the buttons alike
  // (with a focus, zooming out reaches the whole box: wholeW is its fitted width)
  const clampW = (w: number) => Math.min(Math.max(home[2] * 1.5, wholeW * 1.1), Math.max(home[2] / 6, w));
  const zoomAt = (f: number, cx?: number, cy?: number) => {
    stop();
    const r = svg.getBoundingClientRect();
    const [ux, uy] = toUser(cx ?? r.left + r.width / 2, cy ?? r.top + r.height / 2);
    const w = clampW(vb[2] / f), k = w / vb[2];
    vb = [ux - (ux - vb[0]) * k, uy - (uy - vb[1]) * k, vb[2] * k, vb[3] * k];
    set();
  };
  // a wider or narrower box: fitted again while the user has not moved the map, else the same view
  new ResizeObserver(() => { if (!touched && !raf) { vb = fitted(last); home = [...vb]; set(); } else scale(); }).observe(svg);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  // a scroll over the map moves the map, never the page: a plain scroll (two fingers on a trackpad, the wheel, or
  // shift + wheel across) pans it, ⌘ + scroll (Ctrl + scroll off the Mac) or a pinch zooms about the pointer
  svg.addEventListener('wheel', e => {
    e.preventDefault(); touched = true;
    const px = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;              // lines and pages to pixels
    const dx = e.deltaX * px, dy = e.deltaY * px;
    // a trackpad pinch arrives as a wheel event with ctrlKey set, on every platform
    if (mac ? e.metaKey || e.ctrlKey : e.ctrlKey) {
      // a pinch sends small steps; a mouse wheel ~100 px a notch
      zoomAt(Math.exp(-dy * (e.ctrlKey && Math.abs(dy) < 50 ? 0.01 : 0.0015)), e.clientX, e.clientY);
      return;
    }
    stop();
    const s = toUser(0, 0)[2];
    vb[0] += dx * s; vb[1] += dy * s; set();
  }, { passive: false });

  const ptrs = new Map<number, [number, number]>();
  let moved = 0, pinch0 = 0;
  svg.addEventListener('pointerdown', e => {
    stop();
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
        touched = true;
        const s = toUser(0, 0)[2];
        vb[0] -= dx * s; vb[1] -= dy * s; set(); svg.classList.add('panning');
      }
    } else if (ptrs.size === 2) {
      moved = 99; touched = true;
      const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch0) zoomAt(d / pinch0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pinch0 = d;
    }
  });
  const up = (e: PointerEvent) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; svg.classList.remove('panning'); };
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  svg.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);

  // the box whole and centered in the part of the map not under the insets, the view widened to match
  const fitted = (box: [number, number, number, number]) => {
    const r = svg.getBoundingClientRect(), i = inset(), L = Math.min(i.left, r.width / 3), B = Math.min(i.bottom, r.height * 0.75);
    if ((!L && !B) || !r.width || !r.height) return [...box];
    const w = r.width - L, h = r.height - B, s = Math.max(box[2] / w, box[3] / h);
    return [box[0] - L * s - (w * s - box[2]) / 2, box[1] - (h * s - box[3]) / 2, r.width * s, r.height * s];
  };
  return {
    refit() { if (touched || raf || held) return; vb = fitted(last); home = [...vb]; set(); },
    hold(on) { held = on; from = null; },
    moved: () => touched,
    busy: () => held,
    reset(box, focus) { last = focus ?? box; wholeW = fitted(box)[2]; this.zoom(0); },
    shift(dx, dy) {
      stop(); vb = [vb[0] + dx, vb[1] + dy, vb[2], vb[3]]; home = [home[0] + dx, home[1] + dy, home[2], home[3]];
      last = [last[0] + dx, last[1] + dy, last[2], last[3]]; set();
    },
    tween(box, t, focus) {
      stop(); from ??= [...vb];
      const to = fitted(focus ?? box);
      if (t >= 1) { last = focus ?? box; touched = false; wholeW = fitted(box)[2]; vb = to; home = [...vb]; set(); from = null; return; }
      vb = from.map((v, k) => k < 2 ? v + (to[k] - v) * t : v * Math.pow(to[k] / v, t)); set();
    },
    fit(box, focus) { last = focus ?? box; touched = false; stop(); wholeW = fitted(box)[2]; vb = fitted(last); home = [...vb]; set(); },
    zoom(f, focus) {
      touched = f !== 0;
      if (f === 0) {                                  // fit again, clear of what lies over the map now, eased
        const from = [...vb], to = fitted(last); home = [...to];
        glide(e => { vb = from.map((v, k) => k < 2 ? v + (to[k] - v) * e : v * Math.pow(to[k] / v, e)); set(); });
        return;
      }
      // the buttons: the scale eases by f (evenly, ratio by ratio), and the focus point glides on screen from
      // where it is to the visible middle; with no focus, the visible middle stays put
      const [mx, my] = middle(), F = focus ?? (toUser(mx, my).slice(0, 2) as [number, number]);
      const r = svg.getBoundingClientRect(), s0 = toUser(0, 0)[2];
      const fx0 = r.left + (F[0] - toUser(r.left, r.top)[0]) / s0, fy0 = r.top + (F[1] - toUser(r.left, r.top)[1]) / s0;
      const w0 = vb[2], h0 = vb[3], k = clampW(w0 / f) / w0;
      glide(e => {
        const q = Math.pow(k, e);
        vb = viewFor(w0 * q, h0 * q, F[0], F[1], fx0 + (mx - fx0) * e, fy0 + (my - fy0) * e);
        set();
      });
    },
  };
}
