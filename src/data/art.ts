/* ============ PANEL ART (abstract, code-native, one per block) ============ */
/** Abstract, code-native panel art (internal static SVG markup). */
export function panelArt(id: string): string {
  const W = 'rgba(255,255,255,', bg = '', defs = '';
  let g = '';
  const grid = (op: number) => { let s = ''; for (let x = 20; x < 400; x += 40) for (let y = 20; y < 560; y += 40) s += `<circle cx="${x}" cy="${y}" r="1.2" fill="${W}${op})"/>`; return s; };
  switch (id) {
    case 'values': {
      g += grid(.16);
      const hs = [250, 330, 290];
      hs.forEach((h: number, i: number) => { const x = 95 + i * 80; g += `<rect x="${x}" y="${420 - h}" width="50" height="${h}" rx="6" fill="${W}${.1 + i * .05})" stroke="${W}.55)" stroke-width="1.2"/>`; for (let k = 0; k < 3; k++) g += `<line x1="${x + 10}" x2="${x + 40}" y1="${420 - h + 30 + k * 18}" y2="${420 - h + 30 + k * 18}" stroke="${W}.5)" stroke-width="1.2"/>`; });
      g += `<line x1="60" x2="340" y1="420" y2="420" stroke="${W}.7)" stroke-width="1.5"/><line x1="80" x2="320" y1="432" y2="432" stroke="${W}.35)"/>`;
      break;
    }
    case 'beliefs': {
      for (let i = 0; i < 7; i++) g += `<circle cx="${200 + i * 6}" cy="${230 - i * 4}" r="${40 + i * 26}" fill="none" stroke="${W}${.55 - i * .06})" stroke-width="1.2"/>`;
      g += `<text x="168" y="268" font-family="Georgia,serif" font-size="120" fill="${W}.85)">“</text>`;
      g += `<line x1="70" x2="330" y1="470" y2="470" stroke="${W}.4)"/><line x1="70" x2="250" y1="490" y2="490" stroke="${W}.25)"/>`;
      break;
    }
    case 'purpose': {
      g += grid(.12);
      const cx = 200, cy = 250;
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, L = i % 2 ? 90 : 170; g += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * L).toFixed(1)}" y2="${(cy + Math.sin(a) * L).toFixed(1)}" stroke="${W}${i % 2 ? .35 : .65})" stroke-width="1.2"/>`; }
      g += `<circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${W}.6)"/><circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="${W}.22)" stroke-dasharray="3 6"/><circle cx="${cx}" cy="${cy}" r="10" fill="#fff"/>`;
      break;
    }
    case 'bhag': {
      g += `<polyline points="0,470 70,390 120,420 200,180 250,300 300,250 400,420" fill="${W}.1)" stroke="${W}.75)" stroke-width="1.6" stroke-linejoin="round"/>`;
      g += `<polyline points="0,510 90,450 170,480 260,400 330,440 400,410" fill="none" stroke="${W}.35)" stroke-width="1.2"/>`;
      g += `<path d="M60 520 Q110 470 130 430 T175 300 T200 185" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>`;
      g += `<line x1="200" x2="200" y1="180" y2="120" stroke="#fff" stroke-width="2"/><path d="M200 120 h38 l-8 10 8 10 h-38z" fill="#fff"/>`;
      g += `<text x="214" y="170" font-family="ui-monospace,monospace" font-size="13" letter-spacing="2" fill="${W}.8)">10–15 YRS</text>`;
      break;
    }
    case 'customer': {
      /* An avatar silhouette with motivation cards fanned beside it, two of them marked high. Kept in the top half, clear of the panel title. */
      g += `<circle cx="125" cy="128" r="40" fill="${W}.12)" stroke="${W}.75)" stroke-width="1.6"/>`;
      g += `<path d="M58 262c8-54 34-84 67-84s59 30 67 84" fill="${W}.1)" stroke="${W}.75)" stroke-width="1.6" stroke-linejoin="round"/>`;
      g += `<circle cx="125" cy="150" r="96" fill="none" stroke="${W}.22)" stroke-dasharray="2 6"/>`;
      const cards: [number, number, number, boolean][] = [[290, 82, -8, false], [318, 150, 5, true], [286, 218, -4, true], [322, 286, 7, false]];
      cards.forEach(([x, y, r, hi]) => {
        g += `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 36}" y="${y - 26}" width="72" height="52" rx="5" fill="${hi ? W + '.85)' : W + '.1)'}" stroke="${W}.65)" stroke-width="1.3"/>`;
        g += `<line x1="${x - 22}" x2="${x + 14}" y1="${y - 7}" y2="${y - 7}" stroke="${hi ? 'rgba(80,60,120,.8)' : W + '.55)'}" stroke-width="2.4" stroke-linecap="round"/>`;
        g += `<line x1="${x - 22}" x2="${x + 2}" y1="${y + 6}" y2="${y + 6}" stroke="${hi ? 'rgba(80,60,120,.45)' : W + '.3)'}" stroke-width="2" stroke-linecap="round"/></g>`;
      });
      break;
    }
    case 'caps': {
      const cx = 200, cy = 250, n = 8;
      const pt = (i: number, r: number) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [(cx + Math.cos(a) * r).toFixed(1), (cy + Math.sin(a) * r).toFixed(1)]; };
      for (let k = 1; k <= 5; k++) g += `<polygon points="${Array.from({ length: n }, (_, i) => pt(i, k * 30).join(',')).join(' ')}" fill="none" stroke="${W}${.14 + k * .05})" stroke-width="1"/>`;
      for (let i = 0; i < n; i++) { const [x, y] = pt(i, 150); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${W}.2)"/>`; }
      const cur = [3, 2, 3, 2, 4, 3, 2, 3], tgt = [4, 4, 5, 5, 4, 5, 4, 4];
      g += `<polygon points="${tgt.map((v, i) => pt(i, v * 30).join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4"/>`;
      g += `<polygon points="${cur.map((v, i) => pt(i, v * 30).join(',')).join(' ')}" fill="${W}.28)" stroke="#fff" stroke-width="1.6"/>`;
      break;
    }
    case 'brand': {
      g += grid(.12);
      [0, 1, 2].forEach((i: number) => { const y = 140 + i * 92, x = 70 + i * 18; g += `<rect x="${x}" y="${y}" width="230" height="72" rx="12" fill="${W}${.12 + i * .05})" stroke="${W}.5)"/><circle cx="${x + 36}" cy="${y + 36}" r="14" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M${x + 29} ${y + 36} l5 5 9 -10" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><line x1="${x + 64}" x2="${x + 200}" y1="${y + 30}" y2="${y + 30}" stroke="${W}.7)" stroke-width="1.4"/><line x1="${x + 64}" x2="${x + 160}" y1="${y + 46}" y2="${y + 46}" stroke="${W}.35)" stroke-width="1.2"/>`; });
      break;
    }
    case 'goals': {
      const s = 34, o = 47, top = 95;
      for (let r = 0; r < 9; r++) for (let c2 = 0; c2 < 9; c2++) {
        const inC = r >= 3 && r < 6 && c2 >= 3 && c2 < 6, ctr = r === 4 && c2 === 4;
        const blockC = Math.floor(r / 3) === 1 && Math.floor(c2 / 3) === 1;
        const isDriverCenter = r % 3 === 1 && c2 % 3 === 1;
        g += `<rect x="${o + c2 * (s + 1.5) + Math.floor(c2 / 3) * 4}" y="${top + r * (s + 1.5) + Math.floor(r / 3) * 4}" width="${s}" height="${s}" rx="4" fill="${ctr ? '#fff' : blockC ? W + '.32)' : isDriverCenter ? W + '.24)' : W + '.08)'}" stroke="${W}${inC ? .5 : .22})"/>`;
      }
      break;
    }
    case 'critical': {
      g += grid(.12);
      const cx = 200, cy = 330, R = 140;
      const arc = (a0: number, a1: number) => { const p0 = [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], p1 = [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R]; return `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`; };
      ([[Math.PI, Math.PI * 1.4, .3], [Math.PI * 1.42, Math.PI * 1.65, .5], [Math.PI * 1.67, Math.PI * 1.88, .75], [Math.PI * 1.9, Math.PI * 2, 1]] as [number, number, number][])
        .forEach(([a0, a1, o]) => { g += `<path d="${arc(a0, a1)}" fill="none" stroke="${W}${o})" stroke-width="16" stroke-linecap="butt"/>`; });
      for (let k = 0; k <= 20; k++) { const a = Math.PI + k * Math.PI / 20, r1 = R - 26, r2 = R - (k % 5 ? 34 : 42); g += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="${W}.5)" stroke-width="1.2"/>`; }
      const na = Math.PI * 1.72; g += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(na) * (R - 50)).toFixed(1)}" y2="${(cy + Math.sin(na) * (R - 50)).toFixed(1)}" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#fff"/>`;
      g += `<line x1="70" x2="330" y1="${cy + 40}" y2="${cy + 40}" stroke="${W}.35)"/><text x="200" y="${cy + 92}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="34" fill="${W}.85)">1</text>`;
      break;
    }
    case 'kpis': {
      g += grid(.1);
      const st = ['.95', '.95', '.45', '.95', '.7', '.95', '.95', '.45', '.95', '.7', '.95', '.95'];
      st.forEach((o, i) => { const x = 90 + (i % 3) * 110, y = 110 + Math.floor(i / 3) * 70; g += `<circle cx="${x}" cy="${y}" r="13" fill="${W}${o})"/><line x1="${x + 24}" x2="${x + 70}" y1="${y}" y2="${y}" stroke="${W}.4)" stroke-width="1.4"/>`; });
      g += `<polyline points="60,470 110,452 160,460 210,430 260,438 310,410 340,416" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
      break;
    }
    case 'okrs': {
      g += grid(.12);
      ([[.82, 'KR1'], [.58, 'KR2'], [.4, 'KR3']] as [number, string][]).forEach(([v, l], i) => { const y = 170 + i * 80; g += `<text x="60" y="${y - 12}" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2" fill="${W}.75)">${l}</text><rect x="60" y="${y}" width="280" height="12" rx="6" fill="${W}.16)"/><rect x="60" y="${y}" width="${280 * v}" height="12" rx="6" fill="#fff"/>`; });
      g += `<polyline points="60,470 140,440 200,452 270,400 340,360" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="340" cy="360" r="5" fill="#fff"/>`;
      break;
    }
  }
  return `<svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${bg}${g}</svg>`;
}

