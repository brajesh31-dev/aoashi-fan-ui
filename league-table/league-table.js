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
  let a = [
    { name: 'North', pts: 11, gf: 9, gd: 4 },
    { name: 'West', pts: 8, gf: 12, gd: 1 },
    { name: 'East', pts: 10, gf: 8, gd: 5 }
  ];
  function draw() {
    let k = q('#sort').value,
      r = [...a].sort((x, y) =>
        k === 'name' ? x.name.localeCompare(y.name) : y[k] - x[k] || x.name.localeCompare(y.name)
      );
    q('tbody').replaceChildren(
      ...r.map((t) => {
        let e = el('tr');
        e.append(...['name', 'pts', 'gf', 'gd'].map((k) => el('td', t[k])));
        return e;
      })
    );
    txt('#summary', 'SORTED BY ' + k.toUpperCase());
  }
  q('#sort').onchange = draw;
  draw();
})();
