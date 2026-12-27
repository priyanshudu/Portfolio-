
// ===== 1. Falling leaves that drift away from the cursor =====
const c = document.getElementById('leaves');
const x = c.getContext('2d');

let w, h, mx = -999, my = -999;

const size = () => {
  w = c.width = innerWidth;
  h = c.height = innerHeight;
};

size();
addEventListener('resize', size);

addEventListener('pointermove', e => {
  mx = e.clientX;
  my = e.clientY;
});

const facts = [
  'M.Sc. IT student',
  'Full-stack developer',
  'Node.js + Express',
  'MySQL + MongoDB',
  'Python + data science',
  'Climate and ML',
  'Based in Mumbai'
];

let next = 0;

const L = Array.from({ length: 28 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  s: 6 + Math.random() * 9,
  a: Math.random() * 6,
  v: .4 + Math.random() * .8
}));

function draw(move) {
  x.clearRect(0, 0, w, h);

  for (const l of L) {
    if (move && !l.t) {
      l.y += l.v;
      l.a += .01;
      l.x += Math.sin(l.a);

      const dx = l.x - mx;
      const dy = l.y - my;
      const d = Math.hypot(dx, dy);

      if (d < 100 && d > 0) {
        l.x += dx / d * 3;
        l.y += dy / d * 3;
      }

      if (l.y > h + 20) {
        l.y = -20;
        l.x = Math.random() * w;
      }
    }

    x.save();
    x.translate(l.x, l.y);
    x.rotate(l.a);
    x.fillStyle = '#7cb342';
    x.beginPath();
    x.ellipse(0, 0, l.s, l.s / 2.2, 0, 0, 7);
    x.fill();
    x.restore();

    if (l.t) {
      x.font = '700 15px Karla,sans-serif';
      x.fillStyle = getComputedStyle(document.body).color;
      x.fillText(
        l.t,
        Math.min(l.x + 14, w - x.measureText(l.t).width - 8),
        l.y + 5
      );
    }
  }
}

// ===== 2. Click or tap a leaf to pin it and read a fact =====
addEventListener('click', e => {
  if (e.target.closest('a')) return;

  const l = L.find(
    l => Math.hypot(l.x - e.clientX, l.y - e.clientY) < 28
  );

  if (!l) return;

  l.t = l.t ? '' : facts[next++ % facts.length];
  draw(false);
});

// ===== 3. Reduced motion preference =====
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== 4. Headline words rise one by one =====
const h1 = document.querySelector('h1');

if (h1) {
  h1.innerHTML = h1.textContent
    .split(' ')
    .map((t, i) => `<span style="--i:${i}">${t}</span>`)
    .join(' ');
}

// ===== 5. Sections appear on scroll =====
if (!still) {
  const io = new IntersectionObserver(es =>
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('hide');
        io.unobserve(e.target);
      }
    })
  );

  document.querySelectorAll('article').forEach(a => {
    a.classList.add('hide');
    io.observe(a);
  });
}

if (still) {
  draw(false);
} else {
  (function loop() {
    draw(true);
    requestAnimationFrame(loop);
  })();
}

// ===== 6. Day / night switch =====
const root = document.documentElement;
const btn = document.createElement('button');

const setTheme = t => {
  root.dataset.theme = t;
  btn.textContent = t === 'day' ? '🌙' : '☀️';
  btn.setAttribute(
    'aria-label',
    t === 'day' ? 'Switch to night theme' : 'Switch to day theme'
  );
};

let saved = 'night';

try {
  saved = localStorage.getItem('theme') || saved;
} catch (e) {}

btn.className = 'theme';
setTheme(saved);

btn.onclick = () => {
  const t = root.dataset.theme === 'day' ? 'night' : 'day';

  setTheme(t);

  try {
    localStorage.setItem('theme', t);
  } catch (e) {}

  draw(false);
};

const nav = document.querySelector('nav');

if (nav) {
  nav.append(btn);
}

// ===== 7. Little sparkles on hover =====
if (!still) {
  document.querySelectorAll('.btn, header strong').forEach(el => {
    el.addEventListener('pointerenter', () => {
      const r = el.getBoundingClientRect();

      for (let i = 0; i < 7; i++) {
        const s = document.createElement('i');

        s.className = 'spark';
        s.textContent = '✦';
        s.style.left = r.left + Math.random() * r.width + 'px';
        s.style.top = r.top + Math.random() * r.height + 'px';

        document.body.append(s);
        setTimeout(() => s.remove(), 700);
      }
    });
  });
}

// ===== 8. Close About menu on outside click or Escape =====
const menu = document.querySelector('.menu');

if (menu) {
  addEventListener('click', e => {
    if (!menu.contains(e.target)) {
      menu.open = false;
    }
  });

  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      menu.open = false;
    }
  });
}

// ===== 9. Certificate viewer =====
document.querySelectorAll('.view').forEach(b => {
  b.addEventListener('click', () => {
    const d = document.createElement('dialog');

    d.className = 'viewer';
    d.innerHTML = '<button>✕ Close</button><img><p hidden>Certificate image has not been added yet.</p>';

    const img = d.querySelector('img');

    img.alt = b.dataset.title;

    img.onerror = () => {
      img.remove();
      d.querySelector('p').hidden = false;
    };

    img.src = b.dataset.src;

    d.querySelector('button').onclick = () => d.close();
    d.onclose = () => d.remove();

    document.body.append(d);
    d.showModal();
  });
});

// ===== 10. Animal stage =====
document.querySelectorAll('.stage img').forEach(a => {
  const gone = () => {
    const s = a.parentNode;
    a.remove();

    if (s && !s.querySelector('img')) {
      s.remove();
    }
  };

  if (a.complete && !a.naturalWidth) {
    gone();
  } else {
    a.onerror = gone;
  }
});

// ===== 11. Profile card: 3D flip on click or tap =====
document.querySelectorAll('.profile-card').forEach(card => {
  card.addEventListener('click', () => {
    const flipped = card.classList.toggle('is-flipped');

    card.setAttribute('aria-pressed', String(flipped));
  });
});
