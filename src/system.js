// Chhaya: colours blend across the same flowing paths.
export function draw(pen, p, chance, page) {
  const left = page.margin, top = page.margin;
  const width = page.width - 2 * page.margin, height = page.height - 2 * page.margin;
  const count = Math.max(1, Math.round(p.swirls ?? 7));
  const strength = p.strength ?? 1;
  const lines = Math.round(p.lines ?? 2100);
  const feelings = {
    Anger: ['#76202B', '#A82930', '#C63737', '#DF533D', '#E77C5D', '#EEA080'],
    Sadness: ['#1C365E', '#224B7E', '#2866A4', '#4785B9', '#759FCA', '#A1BDDA'],
    Joy: ['#98600A', '#B77708', '#D99A08', '#E9AF24', '#F0C455', '#F3D989'],
    Anxiety: ['#48235F', '#67357E', '#8851AB', '#A168BC', '#B992CC', '#D1B6DC'],
    'Feeling left out': ['#6F315F', '#9D3C7A', '#C45999', '#D475AD', '#DF99BE', '#E8BBD1'],
    Calm: ['#184E4A', '#246A60', '#358577', '#53A18E', '#80B9A8', '#AAD1C2']
  };
  // Mixed feelings transition from one emotion to the next across the page.
  const palette = feelings[p.emotion] || ['#C63737', '#D99A08', '#358577', '#2866A4', '#8851AB', '#C45999'];
  function blend(t) {
    const position = Math.max(0, Math.min(1, t)) * (palette.length - 1);
    const index = Math.min(Math.floor(position), palette.length - 2);
    const amount = position - index;
    const a = palette[index], b = palette[index + 1];
    const channel = (start) => {
      const first = parseInt(a.slice(start, start + 2), 16);
      const second = parseInt(b.slice(start, start + 2), 16);
      return Math.round(first + (second - first) * amount).toString(16).padStart(2, '0');
    };
    return '#' + channel(1) + channel(3) + channel(5);
  }
  const centres = [];
  for (let i = 0; i < count; i++) {
    centres.push({ x: 0.12 + 0.76 * ((i + 0.5) / count), y: 0.26 + chance.random() * 0.48, direction: i % 2 ? -1 : 1 });
  }
  // Keep the order of paths the same as the earlier colour experiment.
  for (let group = 0; group < 6; group++) {
    for (let i = group; i < lines; i += 6) {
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
      // Short joined sections let colour shift gradually along each line.
      for (let start = 0; start < points.length - 1; start += 16) {
        const segment = points.slice(start, Math.min(start + 17, points.length));
        const middle = segment[Math.floor(segment.length / 2)];
        const across = (middle[0] - left) / width;
        const down = (middle[1] - top) / height;
        const variation = ((i % 9) - 4) * 0.008;
        pen.stroke(blend(across * 0.8 + down * 0.2 + variation)).weight(0.22);
        pen.polyline(segment);
      }
    }
  }
}
