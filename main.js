/* ============================================
   ALCHRISTY.COM — INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav toggle ──────────────────────
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ── Active nav link ────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // ── Work: top-level category accordion ────
  document.querySelectorAll('.work-category-header').forEach(header => {
    header.addEventListener('click', () => {
      const category = header.closest('.work-category');
      const isOpen   = category.classList.contains('open');
      // Close all
      document.querySelectorAll('.work-category').forEach(c => c.classList.remove('open'));
      // Close any open bullet panels
      document.querySelectorAll('.bullet-panel').forEach(p => p.classList.remove('active'));
      if (!isOpen) category.classList.add('open');
    });
  });

  // ── Work: sub-category cards (Marketing) ──
  document.querySelectorAll('.sub-category').forEach(card => {
    card.addEventListener('click', () => {
      const panelId = card.dataset.panel;
      const panel   = document.getElementById(panelId);
      if (!panel) return;

      // Close others
      document.querySelectorAll('.bullet-panel').forEach(p => {
        if (p !== panel) p.classList.remove('active');
      });
      panel.classList.toggle('active');

      if (panel.classList.contains('active')) {
        setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      }
    });
  });

  // ── Back buttons inside bullet panels ─────
  document.querySelectorAll('.bullet-panel-back').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.bullet-panel').classList.remove('active');
    });
  });

  // ── Bullet items (expand detail) ──────────
  document.querySelectorAll('.bullet-item-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item   = trigger.closest('.bullet-item, .ops-bullet-item');
      const isOpen = item.classList.contains('open');
      // Close siblings
      item.closest('ul').querySelectorAll('.bullet-item, .ops-bullet-item')
          .forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Ops bullet items ───────────────────────
  document.querySelectorAll('.ops-bullet-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item   = trigger.closest('.ops-bullet-item');
      const isOpen = item.classList.contains('open');
      item.closest('ul').querySelectorAll('.ops-bullet-item')
          .forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

});
