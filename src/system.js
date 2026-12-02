// Chhaya, version 2: feelings flow together or take the lead.
export function draw(pen, p, chance, page) {
  const left = page.margin, top = page.margin;
  const width = page.width - 2 * page.margin, height = page.height - 2 * page.margin;
  const count = Math.max(1, Math.round(p.swirls ?? 7));
  const strength = p.strength ?? 1;
  const lines = Math.round(p.lines ?? 2100);
  const feelings = {
    Anger: '#C63737', Sadness: '#2866A4', Joy: '#D99A08',
    Anxiety: '#8851AB', 'Feeling left out': '#C45999', Calm: '#358577'
  };
  const mixed = Object.values(feelings);
  // Keep six groups so changing the emotion preserves the same paths for a seed.
  const palette = feelings[p.emotion] ? mixed.map(() => feelings[p.emotion]) : mixed;
  const centres = [];
  for (let i = 0; i < count; i++) {
    centres.push({ x: 0.12 + 0.76 * ((i + 0.5) / count), y: 0.26 + chance.random() * 0.48, direction: i % 2 ? -1 : 1 });
  }
  for (let colour = 0; colour < palette.length; colour++) {
    pen.stroke(palette[colour]).weight(0.22);
    for (let i = colour; i < lines; i += palette.length) {
      let x = chance.random(), y = chance.random();
      const points = [];
      for (let step = 0; step < 210; step++) {
        if (x < 0 || x > 1 || y < 0 || y > 1) break;
        points.push([left + x * width, top + y * height]);
        let vx = 0.34, vy = 0.04 * Math.sin(x * 7 + y * 5);
        for (const centre of centres) {
          const dx = x - centre.x, dy = y - centre.y;
          const d2 = dx * dx + dy * dy + 0.00085;
          vx += centre.direction * -dy * 0.085 * strength / d2;
          vy += centre.direction * dx * 0.085 * strength / d2;
        }
        const size = Math.hypot(vx, vy) || 1;
        x += vx / size * 0.0023;
        y += vy / size * 0.0023;
      }
      if (points.length > 1) pen.polyline(points);
    }
  }
}
