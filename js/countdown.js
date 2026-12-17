(() => {
  const el = document.getElementById('ny-countdown');
  if (!el) return;

  const update = () => {
    const now = new Date();
    const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = target - now;

    if (diff <= 0) {
      el.textContent = 'Happy New Year!';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');

    el.textContent = `New Year in: ${days}d ${hours}h ${mins}m ${secs}s`;
  };

  update();
  setInterval(update, 1000);
})();
