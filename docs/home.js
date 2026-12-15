// Resolve the preference before first paint. Project pages use the same storage key.
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const valid = value => ['dark', 'light'].includes(value);
  let selected;
  try { selected = localStorage.getItem('kb-theme'); } catch {}

  function paintTheme() {
    const mode = valid(selected) ? selected : system.matches ? 'dark' : 'light';
    root.dataset.theme = mode;
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(mode === button.dataset.themeChoice));
    });
  }

  paintTheme();
  system.addEventListener('change', paintTheme);
  addEventListener('storage', event => {
    if (event.key === 'kb-theme' || event.key === null) {
      selected = event.newValue;
      paintTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    paintTheme();
    const cards = [...document.querySelectorAll('[data-category]')];
    const status = document.querySelector('#filter-status');
    const projects = document.querySelector('.projects');

    function setup(selector, onChange) {
      const group = document.querySelector(selector);
      const buttons = [...group.querySelectorAll('button')];
      for (const button of buttons) {
        button.addEventListener('click', () => {
          buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
          onChange(button);
        });
      }
      group.hidden = false;
    }

    setup('.theme', button => {
      selected = button.dataset.themeChoice;
      paintTheme();
      try { localStorage.setItem('kb-theme', selected); } catch {}
    });

    setup('.filters', button => {
      const filter = button.dataset.filter;
      let count = 0;
      for (const card of cards) {
        card.hidden = filter !== 'all' && filter !== card.dataset.category;
        if (!card.hidden) count++;
      }
      const label = button.firstChild.textContent.trim();
      status.textContent = filter === 'all' ? `Showing all ${count} projects.` :
        `${label}. Showing ${count} ${count === 1 ? 'project' : 'projects'}.`;
    });

    setup('.views', button => {
      projects.dataset.layout = button.dataset.view;
    });

    const clock = document.querySelector('#clock');
    const dubai = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    const tick = () => { clock.textContent = dubai.format(new Date()); };
    tick();
    setInterval(tick, 10000);
  });
})();
