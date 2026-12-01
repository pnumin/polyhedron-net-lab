(function (global) {
  const NetLab = (global.NetLab = global.NetLab || {});

  /**
   * Generate a printable A4-friendly SVG net template with solid cut lines,
   * dashed fold lines, and punch-hole markers for the given shapeId.
   */
  function generateNetSvg(shapeId) {
    const SHAPE_DEFS = NetLab.SHAPE_DEFS;
    const def = SHAPE_DEFS.find((d) => d.id === shapeId) || SHAPE_DEFS[0];
    let body = '';

    const cut = 'stroke="#0f172a" stroke-width="2.2" fill="#f8fafc"';
    const fold = 'stroke="#0f766e" stroke-width="1.6" stroke-dasharray="6,5" fill="none"';
    const hole = (cx, cy) =>
      `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#fff" stroke="#d97706" stroke-width="2.2"/>`;

    if (shapeId === 'tetrahedron') {
      // Big equilateral triangle divided into 4
      body = `
      <polygon points="300,70 110,399 490,399" ${cut}/>
      <line x1="205" y1="234.5" x2="395" y2="234.5" ${fold}/>
      <line x1="205" y1="234.5" x2="300" y2="399" ${fold}/>
      <line x1="395" y1="234.5" x2="300" y2="399" ${fold}/>
      ${hole(300, 95)} ${hole(135, 385)} ${hole(465, 385)} ${hole(300, 340)}
    `;
    } else if (shapeId === 'cube') {
      // 6-square staircase
      const s = 85;
      const x0 = 110;
      const y0 = 330;
      body = `
      <rect x="${x0}" y="${y0}" width="${s}" height="${s}" ${cut}/>
      <rect x="${x0 + s}" y="${y0}" width="${s}" height="${s}" ${cut}/>
      <rect x="${x0 + s}" y="${y0 - s}" width="${s}" height="${s}" ${cut}/>
      <rect x="${x0 + 2 * s}" y="${y0 - s}" width="${s}" height="${s}" ${cut}/>
      <rect x="${x0 + 2 * s}" y="${y0 - 2 * s}" width="${s}" height="${s}" ${cut}/>
      <rect x="${x0 + 3 * s}" y="${y0 - 2 * s}" width="${s}" height="${s}" ${cut}/>
      <line x1="${x0 + s}" y1="${y0}" x2="${x0 + s}" y2="${y0 + s}" ${fold}/>
      <line x1="${x0 + s}" y1="${y0}" x2="${x0 + 2 * s}" y2="${y0}" ${fold}/>
      <line x1="${x0 + 2 * s}" y1="${y0 - s}" x2="${x0 + 2 * s}" y2="${y0}" ${fold}/>
      <line x1="${x0 + 2 * s}" y1="${y0 - s}" x2="${x0 + 3 * s}" y2="${y0 - s}" ${fold}/>
      <line x1="${x0 + 3 * s}" y1="${y0 - 2 * s}" x2="${x0 + 3 * s}" y2="${y0 - s}" ${fold}/>
      ${hole(x0 + 18, y0 + s / 2)}
      ${hole(x0 + 2 * s - 16, y0 + 16)}
      ${hole(x0 + 2 * s - 16, y0 - s + 16)}
      ${hole(x0 + 3 * s - 16, y0 - s + 16)}
      ${hole(x0 + 3 * s - 16, y0 - 2 * s + 16)}
      ${hole(x0 + 4 * s - 18, y0 - 1.5 * s)}
    `;
    } else if (shapeId === 'cuboid') {
      const W = 120;
      const D = 85;
      const H = 85;
      const cx = 300;
      const cy = 240;
      body = `
      <rect x="${cx - W / 2}" y="${cy - D / 2}" width="${W}" height="${D}" ${cut}/>
      <rect x="${cx - W / 2}" y="${cy + D / 2}" width="${W}" height="${H}" ${cut}/>
      <rect x="${cx - W / 2}" y="${cy - D / 2 - H}" width="${W}" height="${H}" ${cut}/>
      <rect x="${cx - W / 2}" y="${cy - D / 2 - H - D}" width="${W}" height="${D}" ${cut}/>
      <rect x="${cx - W / 2 - H}" y="${cy - D / 2}" width="${H}" height="${D}" ${cut}/>
      <rect x="${cx + W / 2}" y="${cy - D / 2}" width="${H}" height="${D}" ${cut}/>
      <line x1="${cx - W / 2}" y1="${cy - D / 2}" x2="${cx + W / 2}" y2="${cy - D / 2}" ${fold}/>
      <line x1="${cx - W / 2}" y1="${cy + D / 2}" x2="${cx + W / 2}" y2="${cy + D / 2}" ${fold}/>
      <line x1="${cx - W / 2}" y1="${cy - D / 2}" x2="${cx - W / 2}" y2="${cy + D / 2}" ${fold}/>
      <line x1="${cx + W / 2}" y1="${cy - D / 2}" x2="${cx + W / 2}" y2="${cy + D / 2}" ${fold}/>
      <line x1="${cx - W / 2}" y1="${cy - D / 2 - H}" x2="${cx + W / 2}" y2="${cy - D / 2 - H}" ${fold}/>
      ${hole(cx, cy)} ${hole(cx - W / 2 - H + 16, cy)} ${hole(cx + W / 2 + H - 16, cy)}
      ${hole(cx, cy + D / 2 + H - 16)} ${hole(cx, cy - D / 2 - H - D + 16)}
    `;
    } else if (shapeId === 'octahedron') {
      const s = 95;
      const h = (Math.sqrt(3) / 2) * s;
      const cx = 300;
      const cy = 260;
      // Central triangle + 3 around + 3 outer + 1 cap
      const p = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
      const A = [cx, cy - (2 / 3) * h];
      const B = [cx - s / 2, cy + (1 / 3) * h];
      const C = [cx + s / 2, cy + (1 / 3) * h];
      const D = [cx, cy + (4 / 3) * h];
      const E = [cx - s, cy - (2 / 3) * h];
      const F = [cx + s, cy - (2 / 3) * h];
      const G = [cx - s, cy + (4 / 3) * h];
      const H = [cx + s, cy + (4 / 3) * h];
      const I = [cx - 1.5 * s, cy + (1 / 3) * h];
      body = `
      <polygon points="${p(...A)} ${p(...F)} ${p(...C)} ${p(...H)} ${p(...D)} ${p(...G)} ${p(...I)} ${p(...E)}" ${cut}/>
      <polygon points="${p(...A)} ${p(...B)} ${p(...C)}" ${fold}/>
      <line x1="${p(...B)}" y1="${p(...D)}" ${fold}/>
      <line x1="${p(...C)}" y1="${p(...D)}" ${fold}/>
      <line x1="${p(...B)}" y1="${p(...E)}" ${fold}/>
      <line x1="${p(...B)}" y1="${p(...G)}" ${fold}/>
      ${hole(cx, cy)} ${hole(cx, cy + h)} ${hole(cx + 0.75 * s, cy - 0.3 * h)}
      ${hole(cx - 0.75 * s, cy - 0.3 * h)} ${hole(cx - 1.25 * s, cy + 0.3 * h)}
    `;
    } else if (shapeId === 'hex_prism') {
      const R = 68;
      const H = 95;
      const cx = 300;
      const cy = 270;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
      }
      let flaps = '';
      let folds = '';
      let holes = '';
      for (let i = 0; i < 6; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % 6];
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.hypot(dx, dy);
        const nx = (dx / len) * H;
        const ny = (dy / len) * H;
        flaps += `<polygon points="${x1},${y1} ${x2},${y2} ${x2 + nx},${y2 + ny} ${x1 + nx},${y1 + ny}" ${cut}/>`;
        folds += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${fold}/>`;
        holes += hole((mx + nx * 0.82).toFixed(1), (my + ny * 0.82).toFixed(1));
      }
      body = `
      ${flaps}
      <polygon points="${pts.map((p) => p.join(',')).join(' ')}" ${cut}/>
      ${folds}
      ${holes}
    `;
    } else if (shapeId === 'cylinder') {
      const W = 320;
      const H = 140;
      const R = 51;
      const x0 = 140;
      const y0 = 175;
      body = `
      <circle cx="300" cy="${y0 - R}" r="${R}" ${cut}/>
      <circle cx="300" cy="${y0 + H + R}" r="${R}" ${cut}/>
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" ${cut}/>
      <line x1="270" y1="${y0}" x2="330" y2="${y0}" ${fold}/>
      <line x1="270" y1="${y0 + H}" x2="330" y2="${y0 + H}" ${fold}/>
      ${hole(x0 + 14, y0 + 25)} ${hole(x0 + W - 14, y0 + 25)}
      ${hole(x0 + 14, y0 + H / 2)} ${hole(x0 + W - 14, y0 + H / 2)}
      ${hole(x0 + 14, y0 + H - 25)} ${hole(x0 + W - 14, y0 + H - 25)}
    `;
    } else if (shapeId === 'pent_pyramid') {
      const R = 75;
      const slant = 125;
      const cx = 300;
      const cy = 265;
      const pts = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
      }
      let tris = '';
      let folds = '';
      let holes = '';
      for (let i = 0; i < 5; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % 5];
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.hypot(dx, dy);
        const tx = mx + (dx / len) * slant;
        const ty = my + (dy / len) * slant;
        tris += `<polygon points="${x1},${y1} ${x2},${y2} ${tx.toFixed(1)},${ty.toFixed(1)}" ${cut}/>`;
        folds += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${fold}/>`;
        holes += hole((mx + (dx / len) * (slant - 18)).toFixed(1), (my + (dy / len) * (slant - 18)).toFixed(1));
      }
      body = `
      ${tris}
      <polygon points="${pts.map((p) => p.join(',')).join(' ')}" ${cut}/>
      ${folds}
      ${holes}
    `;
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" width="600" height="500">
  <rect width="600" height="500" fill="#ffffff"/>
  <text x="24" y="34" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a">
    ${def.name} 전개도 도안 (${def.stringType})
  </text>
  <text x="24" y="54" font-family="sans-serif" font-size="12" fill="#475569">
    실선: 가위로 자르기 | 점선: 안쪽으로 접기 | 주황색 원: 실 꿰기 구멍 (4~5mm 여백)
  </text>
  ${body}
</svg>`;
  }

  function downloadNetSvg(shapeId) {
    const svgContent = generateNetSvg(shapeId);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `net_${shapeId}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  NetLab.generateNetSvg = generateNetSvg;
  NetLab.downloadNetSvg = downloadNetSvg;
})(window);
