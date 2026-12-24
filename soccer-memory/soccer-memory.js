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
  const a = ['Ball', 'Flag', 'Bibs', 'Cone', 'Flag', 'Ball', 'Cone', 'Bibs'];
  let first = null,
    second = null,
    matches = new Set(),
    moves = 0;
  function draw() {
    q('#cards').replaceChildren(
      ...a.map((v, i) => {
        let shown = matches.has(i) || i === first || i === second;
        let b = btn(shown ? v : '?', () => {
          if (second !== null) {
            first = null;
            second = null;
          }
          if (first === null) first = i;
          else if (first !== i) {
            moves++;
            if (a[first] === v) {
              matches.add(first);
              matches.add(i);
              first = null;
            } else second = i;
          }
          draw();
          q('#cards').children[i].focus();
        });
        b.setAttribute('aria-label', 'Card ' + (i + 1) + (shown ? ' ' + v : ''));
        b.disabled = matches.has(i);
        return b;
      })
    );
    txt('#summary', matches.size / 2 + '/4 PAIRS · ' + moves + ' MOVES');
  }
  q('#reset').onclick = () => {
    first = null;
    second = null;
    matches.clear();
    moves = 0;
    draw();
  };
  draw();
})();
