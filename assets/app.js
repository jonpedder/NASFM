(() => {
  'use strict';

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const button = document.getElementById('copy-oauth');
  const value = document.getElementById('oauth-url');
  const status = document.getElementById('copy-status');
  if (!button || !value || !status) return;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value.textContent.trim());
      status.textContent = 'OAuth redirect URL copied.';
    } catch {
      status.textContent = 'Copy unavailable. Select the URL and copy it manually.';
    }
  });
})();