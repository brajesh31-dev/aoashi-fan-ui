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
  function draw() {
    let n = +q('#count').value,
      v = q('#dir').value === 'v',
      s = q('#field');
    s.replaceChildren();
    for (let i = 0; i < n; i++)
      s.append(
        sv('rect', {
          x: v ? (i * 300) / n : 0,
          y: v ? 0 : (i * 180) / n,
          width: v ? 300 / n : 300,
          height: v ? 180 : 180 / n,
          fill: i % 2 ? '#4a7d53' : '#286341'
        })
      );
    s.append(
      sv('rect', {
        x: 4,
        y: 4,
        width: 292,
        height: 172,
        fill: 'none',
        stroke: '#fff7dc',
        'stroke-width': 3
      }),
      sv('line', { x1: 150, y1: 4, x2: 150, y2: 176, stroke: '#fff7dc', 'stroke-width': 2 }),
      sv('circle', { cx: 150, cy: 90, r: 32, fill: 'none', stroke: '#fff7dc', 'stroke-width': 2 })
    );
    txt('#summary', n + ' STRIPES · ' + (v ? 'VERTICAL' : 'HORIZONTAL'));
  }
  qa('input,select').forEach((i) => (i.oninput = draw));
  draw();
})();
