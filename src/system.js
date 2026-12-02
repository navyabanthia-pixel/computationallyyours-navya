// Chhaya, version 2: each colour is a different feeling within a shared current.
export function draw(pen, p, chance, page) {
  const left = page.margin, top = page.margin;
  const width = page.width - 2 * page.margin, height = page.height - 2 * page.margin;
  const count = Math.max(1, Math.round(p.swirls ?? 7));
  const strength = p.strength ?? 1;
  const lines = Math.round(p.lines ?? 2100);
  const palette = ['#C77B7B', '#829DB3', '#D8C58A', '#A995B5', '#D3A078', '#A1ADA3'];
  const centres = [];
  for (let i = 0; i < count; i++) {
    centres.push({ x: 0.12 + 0.76 * ((i + 0.5) / count), y: 0.26 + chance.random() * 0.48, direction: i % 2 ? -1 : 1 });
  }
  for (let colour = 0; colour < palette.length; colour++) {
    pen.stroke(palette[colour]).weight(0.14);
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
