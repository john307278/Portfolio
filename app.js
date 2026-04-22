const sections  = document.querySelectorAll('.section');
const sectBtns  = document.querySelectorAll('.controls'); // container (NodeList, usually 1)
const sectBtn   = document.querySelectorAll('.control');  // all nav buttons
// const allSections = document.querySelector('.main-content'); // not used

function PageTransition() {
  // BUTTON CLICK: add/remove active class on buttons + switch section
  for (let i = 0; i < sectBtn.length; i++) {
    sectBtn[i].addEventListener('click', function () {
      // active state on buttons (use active-btn consistently)
      const currentBtn = document.querySelector('.control.active-btn');
      if (currentBtn) currentBtn.classList.remove('active-btn');
      this.classList.add('active-btn');

      // show the section for this button
      const id = this.dataset.id;
      if (id) {
        sections.forEach(section => section.classList.remove('active'));
        const el = document.getElementById(id);
        if (el) el.classList.add('active');
      }
    });
  }

  // THEME TOGGLE
  const themeBtn = document.querySelector('.theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const body = document.body;
      body.classList.toggle('light-mode');
      themeBtn.innerHTML = body.classList.contains('light-mode')
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    });
  }
}

// Call the function so it runs
PageTransition();


// ----------------------
// (Requires <p class="form-status" aria-live="polite" role="status"></p> inside the form)
(() => {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const statusEl  = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // stay on page
    if (statusEl)  statusEl.textContent = 'Sending…';
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });

      if (res.ok) {
        form.reset();
        if (statusEl) statusEl.textContent = 'Thanks! Your enquiry was sent.';
      } else {
        const data = await res.json().catch(() => ({}));
        const msg = (data.errors && data.errors.map(e => e.message).join(', ')) ||
                    'Oops—please try again.';
        if (statusEl) statusEl.textContent = msg;
      }
    } catch {
      if (statusEl) statusEl.textContent = 'Network error. Please try again.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();
