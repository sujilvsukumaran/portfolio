/* Generated cover art for projects (inline SVG, no image downloads). */
(() => {
  // small seeded RNG so each project always draws the same picture
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const motifs = {
    bars({ color }, cx, cy, r) {
      let g = "";
      for (let k = 0; k < 7; k++) {
        const h = 50 + r() * 90;
        const lead = k === 3;
        g += `<rect x="${cx - 126 + k * 36}" y="${cy + 70 - h}" width="22" height="${h}" rx="3" fill="${lead ? color : "#f3efeb"}" opacity="${lead ? 1 : (0.25 + r() * 0.4).toFixed(2)}"/>`;
      }
      return g;
    },
    orbit({ color }, cx, cy) {
      let g = "";
      for (let k = 1; k < 5; k++) g += `<circle cx="${cx}" cy="${cy}" r="${k * 22}" fill="none" stroke="${color}" stroke-width="3" opacity="${1 - k * 0.18}"/>`;
      return g + `<circle cx="${cx + 36}" cy="${cy + 56}" r="10" fill="#3df2ff"/><circle cx="${cx}" cy="${cy}" r="14" fill="${color}"/>`;
    },
    bits({ color }, cx, cy, r) {
      let g = `<g font-family="Courier Prime,monospace" font-size="20" font-weight="700">`;
      for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++)
        g += `<text x="${cx - 135 + x * 30}" y="${cy - 62 + y * 28}" fill="${r() < 0.25 ? color : "#8b97c9"}">${r() < 0.5 ? 0 : 1}</text>`;
      return g + "</g>";
    },
    house({ color, bg }, cx, cy, _r, w, h) {
      return `<rect y="${cy + 50}" width="${w}" height="${h}" fill="#e7c98f"/>
        <path d="M${cx - 60} ${cy + 50}V${cy - 5}l60-45 60 45v55z" fill="${color}" stroke="#3a2416" stroke-width="4"/>
        <rect x="${cx - 14}" y="${cy + 12}" width="28" height="38" fill="#ffd84d" stroke="#3a2416" stroke-width="4"/>
        <path d="M${cx - 80} ${cy}l80-62 80 62" fill="none" stroke="#3a2416" stroke-width="9" stroke-linejoin="round"/>`;
    },
    grid({ color }, cx, cy, r) {
      let g = "";
      for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++)
        g += `<rect x="${cx - 130 + x * 38}" y="${cy - 70 + y * 36}" width="28" height="26" rx="5" fill="${color}" opacity="${r() < 0.35 ? 1 : 0.18}"/>`;
      return g;
    },
    petals({ color }, cx, cy, r, w, h) {
      let g = "";
      for (let k = 0; k < 18; k++) {
        const x = (r() * w).toFixed(1), y = (r() * h).toFixed(1);
        g += `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(${Math.round(r() * 180)} ${x} ${y})" fill="#f29bb0" opacity=".85"/>`;
      }
      return g + `<rect x="${cx - 60}" y="${cy - 42}" width="120" height="84" fill="#fff" stroke="${color}" stroke-width="4"/>
        <path d="M${cx - 60} ${cy - 42}l60 46 60-46" fill="none" stroke="${color}" stroke-width="4"/>`;
    }
  };

  const cache = new Map();

  /** Returns an SVG string for a project at the given size (memoised). */
  function projectArt(project, index, w = 320, h = 240) {
    const key = `${index}:${w}x${h}`;
    if (cache.has(key)) return cache.get(key);
    const { motif, bg } = project.art;
    const body = motifs[motif](project.art, w / 2, h / 2, rng((index + 3) * 7919), w, h);
    const svg = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
    cache.set(key, svg);
    return svg;
  }

  window.projectArt = projectArt;
})();
