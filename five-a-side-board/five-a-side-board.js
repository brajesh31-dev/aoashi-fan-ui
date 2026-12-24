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
  const names = ['Ashito', 'Otomo', 'Tachibana', 'Togashi', 'Yuma'];
  const roles = ['Keeper', 'Left', 'Right', 'Link', 'Front'];
  let order = [0, 1, 2, 3, 4],
    shape = 'diamond',
    sel = 0,
    h = [];
  function save() {
    h.push({ order: [...order], shape });
  }
  function draw() {
    q('#squad').replaceChildren();
    names.forEach((n, i) => {
      let b = btn(n, () => {
        sel = i;
        draw();
        q('#squad').children[i].focus();
      });
      b.setAttribute('aria-label', 'Select ' + n);
      b.setAttribute('aria-pressed', String(sel === i));
      let p = el('span', '', 'portrait');
      p.style.backgroundPosition = i * 25 + '% center';
      b.prepend(p);
      q('#squad').append(b);
    });
    q('#field').replaceChildren();
    q('#field').dataset.shape = shape;
    order.forEach((n, i) => {
      let b = btn(roles[i] + ' · ' + names[n], () => {
        q('#position').value = i;
        assign();
        q('#field').children[i].focus();
      });
      b.className = 'pos';
      b.style.setProperty('--portrait-x', n * 25 + '%');
      b.setAttribute('aria-label', roles[i] + ' ' + names[n]);
      q('#field').append(b);
    });
    q('#shape').value = shape;
    q('#undo').disabled = !h.length;
    txt('#summary', new Set(order).size + '/5 UNIQUE · ' + shape.toUpperCase());
  }
  function assign() {
    let dest = +q('#position').value,
      src = order.indexOf(sel);
    if (src === dest) {
      status('Already in this position');
      return;
    }
    save();
    [order[dest], order[src]] = [order[src], order[dest]];
    draw();
    status('Position swap complete');
  }
  q('#assign').onclick = assign;
  q('#shape').onchange = () => {
    save();
    shape = q('#shape').value;
    draw();
  };
  q('#undo').onclick = () => {
    let s = h.pop();
    order = s.order;
    shape = s.shape;
    draw();
    status('Restored previous board');
  };
  q('#reset').onclick = () => {
    save();
    order = [0, 1, 2, 3, 4];
    shape = 'diamond';
    draw();
  };
  draw();
})();
