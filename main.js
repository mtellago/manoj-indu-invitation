(() => {
  /* ------------------------------------------------------------
   * Wedding details. Edit times here once they are confirmed.
   * Times are US Central (Dallas–Fort Worth). Until a time is set,
   * events are added to calendars as all-day events and the
   * countdown runs to the start of the wedding day.
   * Event titles and all other wording live in index.html / i18n.js.
   * ---------------------------------------------------------- */
  const TZ_OFFSET = '-06:00'; // CST in February
  const COUNTDOWN_TARGET = '2027-02-21T00:00:00' + TZ_OFFSET;

  const EVENTS = {
    haldi: {
      date: '20270218',
      location: 'Ritz on Buffalo Creek, 10527 Helms Trail, Forney, TX 75126',
    },
    reception: {
      date: '20270219',
      location: 'Prism at Las Colinas, Irving, Texas',
    },
    wedding: {
      date: '20270221',
      location: 'Prism at Las Colinas, Irving, Texas',
    },
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- doors + song ---------- */
  const body = document.body;
  const entrance = document.getElementById('entrance');
  const openBtn = document.getElementById('openDoors');
  let ytPlayer = null;
  let playerReady = false;
  let pendingPlay = false;
  const SONG_START = 12; // skip Saregama intro

  window.onYouTubeIframeAPIReady = function() {
    ytPlayer = new YT.Player('yt-player', {
      height: '0',
      width: '0',
      videoId: 'Vt_vPDnOK0k',
      playerVars: { autoplay: 0, controls: 0, modestbranding: 1, start: SONG_START, playsinline: 1, rel: 0 },
      events: {
        onReady: function() {
          playerReady = true;
          if (pendingPlay) {
            pendingPlay = false;
            startSong();
          }
        }
      }
    });
  };

  function startSong() {
    if (!ytPlayer || !playerReady) return;
    try {
      ytPlayer.playVideo();
      setTimeout(() => {
        if (ytPlayer && ytPlayer.seekTo) ytPlayer.seekTo(SONG_START, true);
      }, 400);
    } catch (e) { /* ignore */ }
  }

  function openDoors() {
    if (body.classList.contains('doors-open')) return;
    body.classList.add('doors-open');

    // Play song reliably
    if (playerReady) {
      startSong();
    } else {
      pendingPlay = true;
    }

    setTimeout(() => {
      body.classList.remove('doors-closed');
      entrance.setAttribute('aria-hidden', 'true');
      revealVisible();
    }, reduceMotion ? 50 : 1400);
    if (!reduceMotion) setTimeout(showerPetals, 700);
    try { sessionStorage.setItem('doorsOpened', '1'); } catch (_) {}
  }
  openBtn.addEventListener('click', openDoors);
  setTimeout(() => { const f = document.getElementById("rsvpFloat"); if (f) f.classList.add("show"); }, 2500);
  openBtn.focus({ preventScroll: true });

  // Returning in the same session (e.g. after reload): skip the doors.
  try {
    if (sessionStorage.getItem('doorsOpened') === '1' || location.hash) {
      body.classList.add('doors-open');
      body.classList.remove('doors-closed');
      entrance.style.display = 'none';
    }
  } catch (_) {}

  /* ---------- petals ---------- */
  const petalBox = document.getElementById('petals');
  const PETAL_COLORS = ['#f29a16', '#ffc53d', '#e0a526', '#c8321f', '#f7efe0', '#b3201f'];

  function showerPetals() {
    const count = window.innerWidth < 640 ? 22 : 42;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      const size = 8 + Math.random() * 10;
      p.style.left = Math.random() * 100 + 'vw';
      p.style.width = size + 'px';
      p.style.height = size * 1.3 + 'px';
      p.style.background = PETAL_COLORS[i % PETAL_COLORS.length];
      p.style.animationDuration = 6 + Math.random() * 6 + 's';
      p.style.animationDelay = Math.random() * 2.5 + 's';
      p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      p.addEventListener('animationend', () => p.remove());
      petalBox.appendChild(p);
    }
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = [...document.querySelectorAll('.reveal')];
  let io;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  }
  function revealVisible() {
    revealEls.forEach((el, i) => {
      if (!io) return el.classList.add('in');
      el.style.transitionDelay = el.closest('.hero') ? (i * 0.12) + 's' : '';
      io.observe(el);
    });
  }
  if (!body.classList.contains('doors-closed')) revealVisible();

  // Stagger the saptapadi steps
  document.querySelectorAll('.steps li').forEach((li, i) => {
    li.style.transitionDelay = (i * 0.12) + 's';
  });

  /* ---------- countdown ---------- */
  const target = new Date(COUNTDOWN_TARGET).getTime();
  const cd = document.getElementById('countdown');
  const units = {
    days: cd.querySelector('[data-unit=days]'),
    hours: cd.querySelector('[data-unit=hours]'),
    minutes: cd.querySelector('[data-unit=minutes]'),
    seconds: cd.querySelector('[data-unit=seconds]'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  let timer;
  function tick() {
    let diff = Math.max(0, target - Date.now());
    if (diff === 0) {
      cd.classList.add('is-done');
      I18n.set(cd.querySelector('.countdown__label'), 'countdown.done');
      clearInterval(timer);
      return;
    }
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    units.days.textContent = d;
    units.hours.textContent = pad(h);
    units.minutes.textContent = pad(m);
    units.seconds.textContent = pad(s);
  }
  tick();
  timer = setInterval(tick, 1000);

  /* ---------- maps & calendar links ---------- */
  document.querySelectorAll('[data-maps]').forEach((a) => {
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a.dataset.maps);
  });

  const nextDay = (yyyymmdd) => {
    const d = new Date(Date.UTC(+yyyymmdd.slice(0, 4), +yyyymmdd.slice(4, 6) - 1, +yyyymmdd.slice(6, 8) + 1));
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  };
  I18n.onChange(() => document.querySelectorAll('[data-cal]').forEach((a) => {
    const ev = EVENTS[a.dataset.cal];
    if (!ev) return;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: I18n.t('cal.' + a.dataset.cal),
      dates: ev.date + '/' + nextDay(ev.date),
      location: ev.location,
      details: I18n.t('cal.details'),
    });
    a.href = 'https://calendar.google.com/calendar/render?' + params.toString();
  }));

  /* ---------- RSVP ---------- */
  const form = document.getElementById('rsvpForm');
  const attendingOnly = document.getElementById('attendingOnly');
  const submitBtn = document.getElementById('rsvpSubmit');
  const formError = document.getElementById('formError');
  const done = document.getElementById('rsvpDone');
  const guests = form.querySelector('#f-guests');

  function syncAttending() {
    const choice = form.querySelector('input[name=attending]:checked');
    attendingOnly.hidden = !!choice && choice.value !== 'Joyfully attending';
  }
  form.querySelectorAll('input[name=attending]').forEach((r) => r.addEventListener('change', () => {
    syncAttending();
    r.closest('.field').classList.remove('is-invalid');
  }));

  form.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const v = Math.min(12, Math.max(1, (parseInt(guests.value, 10) || 1) + Number(b.dataset.step)));
    guests.value = v;
  }));

  form.querySelectorAll('input, textarea').forEach((el) => {
    el.addEventListener('input', () => el.closest('.field')?.classList.remove('is-invalid'));
  });

  function setInvalid(key, bad) {
    const err = form.querySelector(`[data-err="${key}"]`);
    err.closest('.field').classList.toggle('is-invalid', bad);
    return bad;
  }

  function validate() {
    const name = form.elements.namedItem('name').value.trim();
    const email = form.elements.namedItem('email').value.trim();
    const attending = form.querySelector('input[name=attending]:checked');
    const wantsEvents = attending && attending.value === 'Joyfully attending';
    const anyEvent = ['haldi', 'reception', 'wedding'].some((n) => form.elements[n].checked);
    const errors = [
      setInvalid('name', !name),
      setInvalid('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)),
      setInvalid('attending', !attending),
      setInvalid('events', !!wantsEvents && !anyEvent),
    ];
    return !errors.some(Boolean);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.hidden = true;
    if (!validate()) {
      form.querySelector('.is-invalid input, .is-invalid textarea')?.focus();
      return;
    }

    const data = new FormData(form);
    const attending = data.get('attending');
    if (attending !== 'Joyfully attending') {
      ['haldi', 'reception', 'wedding'].forEach((n) => data.delete(n));
      data.set('guests', '0');
    }

    submitBtn.classList.add('is-loading');
    I18n.set(submitBtn.querySelector('.btn__label'), 'rsvp.sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error('Status ' + res.status);

      const first = String(data.get('name')).trim().split(/\s+/)[0];
      I18n.set(document.getElementById('doneTitle'), 'rsvp.doneTitleName', { name: first });
      I18n.set(document.getElementById('doneText'), attending === 'Joyfully attending'
        ? 'rsvp.doneAttending'
        : 'rsvp.doneDeclined');
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (err) {
      formError.hidden = false;
    } finally {
      submitBtn.classList.remove('is-loading');
      I18n.set(submitBtn.querySelector('.btn__label'), 'rsvp.send');
    }
  });
})();
