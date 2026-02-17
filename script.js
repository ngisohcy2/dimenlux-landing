(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const form = document.getElementById('notifyForm');
  const notice = document.getElementById('notice');
  const email = document.getElementById('email');

  function setNotice(msg) {
    if (notice) notice.textContent = msg;
  }

  if (form && email) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const value = String(email.value || '').trim();

      if (!value.includes('@')) {
        setNotice('Please enter a valid email.');
        return;
      }

      // Simple local storage for now (no backend yet).
      try {
        const key = 'dimenlux_notify_list';
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        if (!list.includes(value)) list.push(value);
        localStorage.setItem(key, JSON.stringify(list));
        setNotice('Saved. We will notify you at launch.');
        form.reset();
      } catch {
        setNotice('Saved. (Local storage unavailable)');
      }
    });
  }
})();
