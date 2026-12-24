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
  let a = ['Opening whistle', 'Team pass', 'Club cheer', 'Closing handshake'],
    h = [];
  function draw() {
    q('#highlights').replaceChildren();
    a.forEach((n, i) => {
      let r = el('div', i + 1 + '. ' + n, 'row');
      [-1, 1].forEach((d) => {
        let b = btn((d < 0 ? 'Up ' : 'Down ') + n, () => {
          h.push([...a]);
          [a[i], a[i + d]] = [a[i + d], a[i]];
          draw();
        });
        b.disabled = i + d < 0 || i + d >= a.length;
        r.append(b);
      });
      q('#highlights').append(r);
    });
    q('#undo').disabled = !h.length;
    txt('#summary', a.length + ' HIGHLIGHTS');
  }
  q('#undo').onclick = () => {
    a = h.pop();
    draw();
  };
  draw();
})();
