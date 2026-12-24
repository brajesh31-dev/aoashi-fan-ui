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
  let a = [];
  function draw() {
    q('#fixtures').replaceChildren(
      ...a.map((r, i) => {
        let c = el('div', r.date + ' · ' + r.name, 'row');
        c.append(
          btn('Remove ' + r.name, () => {
            a.splice(i, 1);
            draw();
          })
        );
        return c;
      })
    );
    txt('#summary', a.length + ' FIXTURES');
  }
  q('#add').onclick = () => {
    let date = q('#date').value,
      name = q('#opponent').value.trim();
    if (
      !date ||
      !name ||
      a.some((r) => r.date === date && r.name.toLowerCase() === name.toLowerCase())
    ) {
      status('Invalid or duplicate fixture');
      return;
    }
    a.push({ date, name });
    a.sort((x, y) => x.date.localeCompare(y.date));
    draw();
  };
  draw();
})();
