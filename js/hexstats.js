// PES-6 style hexagon chart. Values are "share of my week" in percent.
// Usage: HexStats.draw(document.getElementById('hex'), {stroke:'#e11', fill:'rgba(225,17,17,.35)', grid:'#999', text:'#222'})
window.HexStats = (function () {
  const STATS = [
    { key: 'REL', name: 'Reliability', value: 30 },
    { key: 'AI',  name: 'AI / low-level', value: 15 },
    { key: 'ENT', name: 'Entrepreneurship', value: 5 },
    { key: 'FAM', name: 'Family', value: 10 },
    { key: 'SPO', name: 'Sport / handball', value: 20 },
    { key: 'FTH', name: 'Faith', value: 20 },
  ];
  const MAX = 30;

  function pt(i, r, cx, cy) {
    const a = -Math.PI / 2 + (i * Math.PI) / 3; // start at top, clockwise
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function poly(r, cx, cy) {
    return STATS.map((_, i) => pt(i, r, cx, cy).map(v => v.toFixed(1)).join(',')).join(' ');
  }

  function draw(el, o) {
    o = Object.assign({ stroke: '#e53935', fill: 'rgba(229,57,53,.35)', grid: '#9e9e9e', text: '#222', font: 'inherit', size: 340, labels: true }, o || {});
    const S = o.size, cx = S / 2, cy = S / 2, R = S * 0.33;
    let s = `<svg viewBox="0 0 ${S} ${S}" width="100%" style="max-width:${S}px;display:block;margin:auto;font-family:${o.font}">`;
    // grid rings
    [0.25, 0.5, 0.75, 1].forEach(f => {
      s += `<polygon points="${poly(R * f, cx, cy)}" fill="none" stroke="${o.grid}" stroke-width="${f === 1 ? 1.6 : 0.8}" opacity="${f === 1 ? 1 : 0.6}"/>`;
    });
    // spokes
    STATS.forEach((_, i) => {
      const [x, y] = pt(i, R, cx, cy);
      s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${o.grid}" stroke-width="0.8" opacity=".6"/>`;
    });
    // value polygon
    const vals = STATS.map((st, i) => pt(i, (R * st.value) / MAX, cx, cy));
    s += `<polygon points="${vals.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="2.5" stroke-linejoin="round"/>`;
    vals.forEach(p => { s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="${o.stroke}"/>`; });
    // labels
    if (o.labels) STATS.forEach((st, i) => {
      const [x, y] = pt(i, R + S * 0.11, cx, cy);
      s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${o.text}" font-weight="700" font-size="${S * 0.045}">${st.key}</text>`;
      s += `<text x="${x.toFixed(1)}" y="${(y + S * 0.05).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${o.text}" opacity=".7" font-size="${S * 0.036}">${st.value}%</text>`;
    });
    s += '</svg>';
    el.innerHTML = s;
  }

  return { draw, STATS, MAX };
})();
