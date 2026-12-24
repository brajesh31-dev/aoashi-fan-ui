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
  let a = {};
  function draw() {
    q('#slots').replaceChildren(
      ...['09:00', '09:15', '09:30'].map((t) => {
        let row = el('div', t + ' · ' + (a[t] || 'Open'), 'row');
        if (a[t])
          row.append(
            btn('Remove ' + t, () => {
              delete a[t];
              draw();
            })
          );
        return row;
      })
    );
    txt('#summary', Object.keys(a).length + '/3 BOOKED');
  }
  q('#assign').onclick = () => {
    let t = q('#slot').value,
      s = q('#station').value;
    if (a[t] || Object.values(a).includes(s)) {
      status('Slot or station already in use');
      return;
    }
    a[t] = s;
    draw();
  };
  draw();
})();
