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
  let data = [
    ['Keeper', 1],
    ['Defence', 2],
    ['Midfield', 1],
    ['Attack', 1]
  ];
  function draw() {
    let n = data.reduce((s, r) => s + r[1], 0);
    q('#roles').replaceChildren();
    data.forEach(([name, count], i) => {
      let row = el('div', name + ' · ' + count, 'row'),
        minus = btn('− ' + name, () => {
          data[i][1]--;
          draw();
        }),
        plus = btn('+ ' + name, () => {
          data[i][1]++;
          draw();
        });
      minus.disabled = !count;
      plus.disabled = n >= 5;
      row.append(minus, plus);
      q('#roles').append(row);
    });
    txt('#summary', n + '/5 SLOTS');
  }
  q('#clear').onclick = () => {
    data.forEach((r) => (r[1] = 0));
    draw();
  };
  draw();
})();
