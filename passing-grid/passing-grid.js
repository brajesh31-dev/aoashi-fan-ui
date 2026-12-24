(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  let route = [],
    pts = [
      [45, 45],
      [150, 45],
      [255, 45],
      [45, 135],
      [150, 135],
      [255, 135]
    ];
  function draw() {
    let svg = q('#pitch');
    svg.replaceChildren(
      sv('rect', {
        x: 2,
        y: 2,
        width: 296,
        height: 176,
        fill: '#4a7d53',
        stroke: 'white',
        'stroke-width': 3
      }),
      sv('line', { x1: 150, y1: 0, x2: 150, y2: 180, stroke: 'white' })
    );
    route.slice(1).forEach((p, i) => {
      let [x, y] = pts[route[i]],
        [xx, yy] = pts[p];
      svg.append(
        sv('line', { x1: x, y1: y, x2: xx, y2: yy, stroke: '#ffdb62', 'stroke-width': 4 })
      );
    });
    pts.forEach(([x, y], i) =>
      svg.append(
        sv('circle', {
          cx: x,
          cy: y,
          r: 12,
          fill: route.includes(i) ? '#ffdb62' : 'white',
          stroke: '#202b50',
          'stroke-width': 2
        })
      )
    );
    q('#undo').disabled = !route.length;
    txt('#summary', Math.max(0, route.length - 1) + ' LINKS');
  }
  pts.forEach((_, i) =>
    q('#nodes').append(
      btn('Point ' + (i + 1), () => {
        if (route.at(-1) !== i) route.push(i);
        draw();
      })
    )
  );
  q('#undo').onclick = () => {
    route.pop();
    draw();
  };
  q('#reset').onclick = () => {
    route = [];
    draw();
  };
  draw();
})();
