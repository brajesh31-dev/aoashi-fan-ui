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
  let elapsed = 0,
    started = null,
    timer = null;
  function seconds() {
    return Math.floor((elapsed + (started === null ? 0 : performance.now() - started)) / 1000);
  }
  function draw() {
    let n = seconds();
    txt(
      '#clock',
      String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
    );
    txt('#summary', started === null ? 'PAUSED' : 'RUNNING');
    q('#start').disabled = started !== null;
    q('#pause').disabled = started === null;
  }
  function pause() {
    if (started !== null) elapsed += performance.now() - started;
    started = null;
    clearInterval(timer);
    draw();
  }
  q('#start').onclick = () => {
    started = performance.now();
    timer = setInterval(draw, 150);
    draw();
  };
  q('#pause').onclick = pause;
  q('#minute').onclick = () => {
    elapsed += 60000;
    draw();
  };
  q('#reset').onclick = () => {
    pause();
    elapsed = 0;
    draw();
  };
  draw();
})();
