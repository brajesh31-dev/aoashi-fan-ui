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
  let a = { Ball: 4, Cone: 8, Bib: 5 },
    max = { ...a };
  function draw() {
    q('#stock').replaceChildren(
      ...Object.entries(a).map(([n, count]) =>
        el('div', n + ' · ' + count + '/' + max[n] + ' available', 'row')
      )
    );
    txt('#summary', Object.values(a).reduce((s, n) => s + n, 0) + ' AVAILABLE');
    let k = q('#item').value;
    q('#issue').disabled = !a[k];
    q('#return').disabled = a[k] === max[k];
  }
  q('#item').onchange = draw;
  q('#issue').onclick = () => {
    a[q('#item').value]--;
    draw();
  };
  q('#return').onclick = () => {
    a[q('#item').value]++;
    draw();
  };
  draw();
})();
