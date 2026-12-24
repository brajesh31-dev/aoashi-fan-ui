(() => {
  const chapters = [
      [
        'five-a-side-board',
        'Five-a-side Board',
        'Team',
        'Select illustrated squad members, swap positions on a five-a-side field, change formation and undo each tactical board edit. Fictional local board.',
        'five-a-side-board.webp',
        'Team'
      ],
      [
        'roster-filter',
        'Roster Filter',
        'Team',
        'Filter fictional squad members by position and name, showing the matching player count.',
        'roster-filter.webp',
        'Team'
      ],
      [
        'role-tally',
        'Role Tally',
        'Team',
        'Allocate fictional squad role slots with a fixed five-player limit and live counts.',
        'role-tally.webp',
        'Team'
      ],
      [
        'substitution-queue',
        'Substitution Queue',
        'Team',
        'Queue fictional substitutions by player, prioritize a queued name, and complete the first entry.',
        'substitution-queue.webp',
        'Team'
      ],
      [
        'station-schedule',
        'Station Schedule',
        'Team',
        'Schedule imaginary club stations into separate slots; prevent duplicate assignments.',
        'station-schedule.webp',
        'Team'
      ],
      [
        'passing-grid',
        'Passing Grid',
        'Team',
        'Draw decorative linked ball routes between selected points on a fictional field diagram, with undo and reset.',
        'passing-grid.webp',
        'Team'
      ],
      [
        'bib-colors',
        'Bib Colors',
        'Team',
        'Customize two contrasting fictional team bibs and detect matching colors.',
        'bib-colors.webp',
        'Team'
      ],
      [
        'scoreboard',
        'Scoreboard',
        'Match',
        'Manage fictional home and away goals, undo a scoring entry and reset the board.',
        'scoreboard.webp',
        'Match'
      ],
      [
        'match-clock',
        'Match Clock',
        'Match',
        'Run or pause a local elapsed-time clock, add a manual minute and reset.',
        'match-clock.webp',
        'Match'
      ],
      [
        'fixture-calendar',
        'Fixture Calendar',
        'Match',
        'Add a sample fixture with a date and opponent, keep the schedule chronologically sorted, and reject duplicates.',
        'fixture-calendar.webp',
        'Match'
      ],
      [
        'league-table',
        'League Table',
        'Match',
        'Sort an imaginary league by points, goals, alphabetical order or goal difference.',
        'league-table.webp',
        'Match'
      ],
      [
        'points-calculator',
        'Points Calculator',
        'Match',
        'Calculate league points using sample wins, draws and losses with whole-number validation.',
        'points-calculator.webp',
        'Match'
      ],
      [
        'match-notes',
        'Match Notes',
        'Match',
        'Edit fictional match observations in three categories and download a complete local note card.',
        'match-notes.webp',
        'Match'
      ],
      [
        'attendance',
        'Attendance',
        'Club',
        'Mark the attendance of fictional squad members and report the total.',
        'attendance.webp',
        'Club'
      ],
      [
        'equipment-inventory',
        'Equipment Inventory',
        'Club',
        'Track fictional available and reserved equipment, with stock limits.',
        'equipment-inventory.webp',
        'Club'
      ],
      [
        'rest-table',
        'Rest Table',
        'Club',
        'Arrange sample bottle stations among labeled club tables without duplicate table assignment. Logistics only.',
        'rest-table.webp',
        'Club'
      ],
      [
        'kit-size-distribution',
        'Kit Size Distribution',
        'Club',
        'Adjust counts for imaginary jersey sizes and visualize proportional bars.',
        'kit-size-distribution.webp',
        'Club'
      ],
      [
        'travel-packing',
        'Travel Packing',
        'Club',
        'Track equipment packed for an imaginary team bus journey.',
        'travel-packing.webp',
        'Club'
      ],
      [
        'club-budget',
        'Club Budget',
        'Club',
        'Allocate fictional tokens to three club categories and flag an over-budget plan. No actual transactions.',
        'club-budget.webp',
        'Club'
      ],
      [
        'team-poster',
        'Team Poster',
        'Studio',
        'Compose a fictional sporting poster with live title, date, contrast and layout choices.',
        'team-poster.webp',
        'Studio'
      ],
      [
        'field-stripes',
        'Field Stripes',
        'Studio',
        'Generate a decorative field-stripe preview using stripe count and direction.',
        'field-stripes.webp',
        'Studio'
      ],
      [
        'badge-pattern',
        'Badge Pattern',
        'Studio',
        'Build an abstract 5\u00d75 pixel stitch badge from two original decorative colors and clear the design.',
        'badge-pattern.webp',
        'Studio'
      ],
      [
        'highlight-arrangement',
        'Highlight Arrangement',
        'Studio',
        'Arrange fictional match-event cards in reading order, move cards up or down and undo changes.',
        'highlight-arrangement.webp',
        'Studio'
      ],
      [
        'soccer-memory',
        'Soccer Memory',
        'Studio',
        'Match four paired soccer symbols in a keyboard-friendly card game, counting attempts and preserving matches.',
        'soccer-memory.webp',
        'Studio'
      ],
      [
        'club-journal',
        'Club Journal',
        'Studio',
        'Save dated fictional team journal entries, sort and remove entries, and export an independent JSON archive.',
        'club-journal.webp',
        'Studio'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try panel';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
