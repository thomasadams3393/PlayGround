// Raw geometry builders for the baked Tulsa world. No per-object THREE meshes:
// every builder batches triangles into typed arrays, then callers turn them into
// chunked BufferGeometries. Keeps the GPU happy on phones.
(function () {
  const U = SBF.util;
  const G = {};

  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _n = new THREE.Vector3();
  function rep(x, y, z, n) { return [Math.round(x * n) / n, Math.round(y * n) / n, Math.round(z * n) / n]; }

  G.Builder = class Builder {
    constructor(uv) {
      this.P = []; this.N = []; this.C = []; this.UV = uv ? [] : null;
      this.hasColor = false; this.triCount = 0;
    }
    _col(color) {
      if (typeof color === 'number') return [(color >> 16 & 255) / 255, (color >> 8 & 255) / 255, (color & 255) / 255];
      return color;
    }
    _push(a, b, c, n, col, ua, ub, uc) {
      this.P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      this.N.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
      this.C.push(col[0], col[1], col[2], col[0], col[1], col[2], col[0], col[1], col[2]);
      if (this.UV) {
        if (ua) this.UV.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
        else this.UV.push(0, 0, 1, 0, 0, 1);
      }
      this.triCount++;
    }
    // Triangle with an optional desired facing direction. If hint is provided,
    // winding is flipped when needed so the visible side agrees with the hint.
    tri(a, b, c, color, hint, uvs) {
      _v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      _w.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
      _n.crossVectors(_v, _w);
      let len = _n.length();
      if (len < 1e-9) return;
      _n.multiplyScalar(1 / len);
      if (hint) {
        const d = _n.x * hint[0] + _n.y * hint[1] + _n.z * hint[2];
        if (d < 0) {
          const t = b; b = c; c = t;
          if (uvs) { const tu = uvs[1]; uvs[1] = uvs[2]; uvs[2] = tu; }
          _n.set(-_n.x, -_n.y, -_n.z);
        }
      }
      const col = this._col(color);
      this._push(a, b, c, [_n.x, _n.y, _n.z], col, uvs && uvs[0], uvs && uvs[1], uvs && uvs[2]);
    }
    quad(a, b, c, d, color, hint, uvs) {
      this.tri(a, b, c, color, hint, uvs ? [uvs[0], uvs[1], uvs[2]] : null);
      this.tri(a, c, d, color, hint, uvs ? [uvs[0], uvs[2], uvs[3]] : null);
    }
    // Axis-aligned local box transformed by (tx,ty,tz, cos,sin) yaw. Only top and
    // sides are usually needed; includeBottom defaults off for speed.
    box(cx, cy, cz, sx, sy, sz, color, opt) {
      opt = opt || {};
      const cos = opt.cos == null ? 1 : opt.cos, sin = opt.sin || 0, ox = opt.ox || 0, oy = opt.oy || 0, oz = opt.oz || 0;
      const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
      const T = (x, y, z) => [ox + x * cos + z * sin, oy + y, oz - x * sin + z * cos];
      const R = (v) => [v[0] * cos + v[2] * sin, v[1], -v[0] * sin + v[2] * cos];
      if (opt.top !== false) this.quad(T(x0, y1, z0), T(x0, y1, z1), T(x1, y1, z1), T(x1, y1, z0), opt.topColor != null ? opt.topColor : color, R([0, 1, 0]));
      // +Z / -Z / +X / -X sides
      const skip = opt.skip || '';
      if (!skip.includes('f')) this.quad(T(x0, y0, z1), T(x1, y0, z1), T(x1, y1, z1), T(x0, y1, z1), color, R([0, 0, 1]));
      if (!skip.includes('b')) this.quad(T(x1, y0, z0), T(x0, y0, z0), T(x0, y1, z0), T(x1, y1, z0), color, R([0, 0, -1]));
      if (!skip.includes('r')) this.quad(T(x1, y0, z1), T(x1, y0, z0), T(x1, y1, z0), T(x1, y1, z1), color, R([1, 0, 0]));
      if (!skip.includes('l')) this.quad(T(x0, y0, z0), T(x0, y0, z1), T(x0, y1, z1), T(x0, y1, z0), color, R([-1, 0, 0]));
      if (opt.bottom) this.quad(T(x0, y0, z0), T(x1, y0, z0), T(x1, y0, z1), T(x0, y0, z1), opt.bottomColor != null ? opt.bottomColor : color, R([0, -1, 0]));
    }
    // Vertical wall between two world XZ points with optional texture UVs.
    wall(ax, az, bx, bz, y0, y1, color, uv) {
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
      const hx = dz / L, hz = -dx / L;
      const hint = [hx, 0, hz];
      if (uv) {
        const [u0, v0, u1, v1] = uv;
        this.quad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], color, hint, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
      } else {
        this.quad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], color, hint);
      }
    }
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
      if (this.UV) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.UV, 2));
      g.computeBoundingSphere(); g.computeBoundingBox();
      return g;
    }
    get empty() { return this.triCount === 0; }
  };
  G.rep = rep;

  // ---------- textured materials made from local canvases ----------------------
  G.canvasTex = function (w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); draw(ctx, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    t.needsUpdate = true;
    return t;
  };

  G.makeFacadeTexture = function () {
    return G.canvasTex(256, 256, (ctx, w, h) => {
      // One tile = ~4 floors x 4 bays; neutral wall so vertex colours tint it.
      ctx.fillStyle = '#e9e4db'; ctx.fillRect(0, 0, w, h);
      // subtle panel seams
      ctx.fillStyle = 'rgba(0,0,0,.06)'; for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let y = 0; y < h; y += 64) ctx.fillRect(0, y, w, 2);
      // 4 x 4 windows
      for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
        const x = col * 64 + 11, y = row * 64 + 13, ww = 42, hh = 36;
        const lit = (row * 4 + col) % 7 === 2;
        const gr = ctx.createLinearGradient(x, y, x + ww, y + hh);
        if (lit) { gr.addColorStop(0, '#ffd88b'); gr.addColorStop(1, '#c58b3d'); }
        else { gr.addColorStop(0, '#395a78'); gr.addColorStop(.55, '#223a52'); gr.addColorStop(1, '#162839'); }
        ctx.fillStyle = gr; ctx.fillRect(x, y, ww, hh);
        ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(x + 3, y + hh - 3); ctx.lineTo(x + 18, y + 3); ctx.lineTo(x + 30, y + 3); ctx.lineTo(x + 10, y + hh - 3); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#b9b4aa'; ctx.lineWidth = 4; ctx.strokeRect(x, y, ww, hh);
        ctx.fillStyle = '#b9b4aa'; ctx.fillRect(x + ww / 2 - 1.5, y, 3, hh);
        ctx.fillStyle = '#7e7a72'; ctx.fillRect(x - 5, y + hh, ww + 10, 4);
      }
      // faint grime at the top
      const g = ctx.createLinearGradient(0, 0, 0, 28); g.addColorStop(0, 'rgba(0,0,0,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 28);
    }, true);
  };

  G.makeAsphaltTexture = function () {
    return G.canvasTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = '#d4d4d4'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 380; i++) {
        const x = (i * 73.31) % w, y = (i * 41.77) % h, a = ((i * 19) % 20) / 100 + 0.03;
        ctx.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.strokeStyle = 'rgba(0,0,0,.06)'; ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo((i * 37) % w, 0); ctx.lineTo((i * 67 + 30) % w, h); ctx.stroke(); }
    }, true);
  };

  G.makeGroundTexture = function () {
    return G.canvasTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#c9c9c9'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        const x = (i * 97.7) % w, y = (i * 53.3) % h, s = 2 + (i % 5), a = 0.04 + (i % 7) * 0.012;
        ctx.fillStyle = i % 3 === 0 ? `rgba(255,255,225,${a})` : (i % 3 === 1 ? `rgba(36,58,30,${a})` : `rgba(0,0,0,${a})`);
        ctx.fillRect(x, y, s, s);
      }
    }, true);
  };

  G.makeStorefrontTexture = function () {
    return G.canvasTex(256, 128, (ctx, w, h) => {
      // Ground-floor shopfronts: glass, doors, coloured awnings. Tiles every 8m.
      ctx.fillStyle = '#d8d0c4'; ctx.fillRect(0, 0, w, h);
      const bays = 4, bw = w / bays;
      const awn = ['#b6473d', '#2f7f70', '#c78b2f', '#445f9e'];
      for (let i = 0; i < bays; i++) {
        const x = i * bw;
        // glass
        const gr = ctx.createLinearGradient(x, 52, x + bw, h); gr.addColorStop(0, '#35566c'); gr.addColorStop(1, '#162b3b');
        ctx.fillStyle = gr; ctx.fillRect(x + 9, 52, bw - 18, 62);
        ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.moveTo(x + 13, h - 12); ctx.lineTo(x + 34, 55); ctx.lineTo(x + 48, 55); ctx.lineTo(x + 25, h - 12); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#222a30'; ctx.lineWidth = 5; ctx.strokeRect(x + 9, 52, bw - 18, 62);
        ctx.fillStyle = '#222a30'; ctx.fillRect(x + bw / 2 - 2, 52, 4, 62);
        // awning
        ctx.fillStyle = awn[i % awn.length]; ctx.fillRect(x + 4, 26, bw - 8, 22);
        ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x + 4, 26, bw - 8, 5);
        // sign band
        ctx.fillStyle = '#eee6d6'; ctx.fillRect(x + 14, 10, bw - 28, 11);
        ctx.fillStyle = '#554c41'; ctx.fillRect(x + 22, 14, bw - 44, 3);
      }
      const top = ctx.createLinearGradient(0, 0, 0, 22); top.addColorStop(0, 'rgba(0,0,0,.15)'); top.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = top; ctx.fillRect(0, 0, w, 22);
    }, true);
  };

  G.makeStopSignTexture = function () {
    return G.canvasTex(128, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, r = 55;
      const oct = () => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.closePath(); };
      oct(); ctx.fillStyle = '#f4f2ec'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#f4f2ec'; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.scale(0.88, 0.88); ctx.translate(-cx, -cy); oct(); ctx.fillStyle = '#cf2229'; ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.save(); ctx.translate(cx, cy); ctx.scale(0.76, 0.76); ctx.translate(-cx, -cy); oct(); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#ffffff'; ctx.font = '900 31px "Arial Narrow", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('STOP', cx, cy + 2);
    });
  };

  G.makeTextTexture = function (text, opt) {
    opt = opt || {};
    const W = opt.w || 768, H = opt.h || 192;
    return G.canvasTex(W, H, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      // rounded rect background
      const r = 22; ctx.fillStyle = opt.bg || '#0f6a3a'; ctx.strokeStyle = opt.border || '#f6f3e3'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(r + 5, 5); ctx.arcTo(w - 5, 5, w - 5, h - 5, r); ctx.arcTo(w - 5, h - 5, 5, h - 5, r); ctx.arcTo(5, h - 5, 5, 5, r); ctx.arcTo(5, 5, w - 5, 5, r); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = opt.color || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let fs = opt.size || 74; ctx.font = `900 ${fs}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
      while (ctx.measureText(text).width > w - 56 && fs > 28) { fs -= 3; ctx.font = `900 ${fs}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`; }
      ctx.fillText(text, w / 2, h / 2 + 4);
    });
  };

  // ---------- small shared shape helpers ---------------------------------------
  // Add a vertical/hanging ribbon strip following an XZ polyline with fixed width.
  G.ribbonTo = function (b, pts, half, color, lateral, yOff, uvScale) {
    // pts: [{x,z,y}], lateral optional per-point scalar or number
    let dist = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], p = pts[i];
      const dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz); if (L < 0.01) continue;
      const ux = dx / L, uz = dz / L; const rx = -uz, rz = ux;
      const hw = typeof half === 'function' ? half(i) : half;
      const la = typeof lateral === 'function' ? lateral(i - 1) : (lateral || 0);
      const lb = typeof lateral === 'function' ? lateral(i) : (lateral || 0);
      const ya = a.y + (yOff || 0), yb = p.y + (yOff || 0);
      const aL = [a.x + rx * (la - hw), ya, a.z + rz * (la - hw)], aR = [a.x + rx * (la + hw), ya, a.z + rz * (la + hw)];
      const bL = [p.x + rx * (lb - hw), yb, p.z + rz * (lb - hw)], bR = [p.x + rx * (lb + hw), yb, p.z + rz * (lb + hw)];
      if (b.UV) {
        const s = uvScale || 8; const v0 = dist / s, v1 = (dist + L) / s;
        // Tri 1 aL, aR, bR ; Tri 2 aL, bR, bL. Provide UVs so texture runs along road.
        b.tri(aL, aR, bR, color, [0, 1, 0], [[(la - hw) / s, v0], [(la + hw) / s, v0], [(lb + hw) / s, v1]]);
        b.tri(aL, bR, bL, color, [0, 1, 0], [[(la - hw) / s, v0], [(lb + hw) / s, v1], [(lb - hw) / s, v1]]);
      } else {
        b.quad(aL, aR, bR, bL, color, [0, 1, 0]);
      }
      dist += L;
    }
  };

  // Dashed stripe along XZ polyline (points {x,z,y}); offset from centreline.
  G.dashes = function (b, pts, offset, width, color, dash, gap, yOff) {
    let carry = 0, dist = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], p = pts[i];
      const dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz); if (L < 0.01) continue;
      const ux = dx / L, uz = dz / L, rx = -uz, rz = ux;
      const ox = rx * offset, oz = rz * offset;
      let s = 0, guard = 0;
      while (s < L && guard++ < 10000) {
        const phase = (carry + s) % (dash + gap);
        const remain = L - s;
        if (remain < 1e-4) break;
        if (phase < dash) {
          const len = Math.min(dash - phase, remain);
          if (len < 1e-4) break;
          const y0 = a.y + (p.y - a.y) * (s / L) + yOff;
          const y1 = a.y + (p.y - a.y) * ((s + len) / L) + yOff;
          const hw = width / 2;
          const aL = [a.x + ux * s + ox - rx * hw, y0, a.z + uz * s + oz - rz * hw];
          const aR = [a.x + ux * s + ox + rx * hw, y0, a.z + uz * s + oz + rz * hw];
          const bR = [a.x + ux * (s + len) + ox + rx * hw, y1, a.z + uz * (s + len) + oz + rz * hw];
          const bL = [a.x + ux * (s + len) + ox - rx * hw, y1, a.z + uz * (s + len) + oz - rz * hw];
          b.quad(aL, aR, bR, bL, color, [0, 1, 0]);
          const ns = s + len; if (ns <= s + 1e-6) break; s = ns;
        } else {
          const adv = Math.min(dash + gap - phase, remain);
          if (adv < 1e-4) break;
          const ns = s + adv; if (ns <= s + 1e-6) break; s = ns;
        }
      }
      carry += L; dist += L;
    }
  };

  // Road side wall along a polyline at lateral offset.
  G.sideWall = function (b, pts, lateral, yBotOff, yTopOff, color, thickness) {
    // front and back faces + top cap for thickness
    const th = thickness || 0.45;
    const inner = typeof lateral === 'function' ? lateral : () => lateral;
    const w = 0.5;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], p = pts[i];
      const dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz); if (L < 0.01) continue;
      const ux = dx / L, uz = dz / L, rx = -uz, rz = ux;
      const la = inner(i - 1), lb = inner(i);
      const aIn = [a.x + rx * la, 0, a.z + rz * la], pIn = [p.x + rx * lb, 0, p.z + rz * lb];
      const aOut = [a.x + rx * (la + Math.sign(la || 1) * th), 0, a.z + rz * (la + Math.sign(la || 1) * th)];
      const pOut = [p.x + rx * (lb + Math.sign(lb || 1) * th), 0, p.z + rz * (lb + Math.sign(lb || 1) * th)];
      const yA0 = a.y + yBotOff, yA1 = a.y + yTopOff, yB0 = p.y + yBotOff, yB1 = p.y + yTopOff;
      // draw both vertical faces and top to make solids read from either side
      b.quad([aIn[0], yA0, aIn[2]], [pIn[0], yB0, pIn[2]], [pIn[0], yB1, pIn[2]], [aIn[0], yA1, aIn[2]], color, [-rx, 0, -rz]);
      b.quad([aOut[0], yA0, aOut[2]], [pOut[0], yB0, pOut[2]], [pOut[0], yB1, pOut[2]], [aOut[0], yA1, aOut[2]], color, [rx, 0, rz]);
      b.quad([aIn[0], yA1, aIn[2]], [pIn[0], yB1, pIn[2]], [pOut[0], yB1, pOut[2]], [aOut[0], yA1, aOut[2]], color, [0, 1, 0]);
    }
  };

  // Thin ribbon between two XZ polylines (used for building slabs etc.) — unused for now.
  G.polygonArea = function (pts) { let a = 0; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1]; return a / 2; };
  G.centroid = function (pts) { let x = 0, z = 0; for (const p of pts) { x += p[0]; z += p[1]; } return [x / pts.length, z / pts.length]; };
  G.pointInPoly = function (x, z, pts) { let inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const xi = pts[i][0], zi = pts[i][1], xj = pts[j][0], zj = pts[j][1]; if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) inside = !inside; } return inside; };

  window.SBF.geo = G;
})();
