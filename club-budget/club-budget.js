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
    let a = qa('input').map((i) => (i.value === '' ? NaN : +i.value));
    if (a.some((n) => !Number.isInteger(n) || n < 0 || n > 500)) {
      txt('#summary', 'INVALID');
      txt('#balance', '—');
      txt('#allocation', '');
      return;
    }
    let spent = a.slice(1).reduce((s, n) => s + n, 0);
    txt('#balance', a[0] - spent + ' tokens');
    txt('#allocation', spent + ' allocated');
    txt('#summary', spent > a[0] ? 'OVER BUDGET' : 'WITHIN BUDGET');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
