(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'profile-card-theme';
  let chosenTheme;

  // File URLs can have browser-specific storage permissions.
  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      chosenTheme = savedTheme;
    }
  } catch {
    // The toggle still works for the current page.
  }

  function applyTheme() {
    root.dataset.theme = chosenTheme || (systemTheme.matches ? 'dark' : 'light');
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeLabel = document.querySelector('#theme-label');
    const emailLink = document.querySelector('#email-link');
    const copyButton = document.querySelector('#copy-email');
    const copyStatus = document.querySelector('#copy-status');
    const copyToast = document.querySelector('#copy-toast');
    const manualEmail = document.querySelector('#manual-email');
    const email = emailLink.getAttribute('href').slice('mailto:'.length);
    let statusTimer;
    let toastResetTimer;
    let copyPending = false;

    function syncThemeButton() {
      applyTheme();
      const nextMode = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
      themeLabel.textContent = nextMode;
      themeToggle.setAttribute('aria-label', nextMode);
    }

    syncThemeButton();
    themeToggle.hidden = false;
    copyButton.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));
    systemTheme.addEventListener('change', syncThemeButton);

    themeToggle.addEventListener('click', () => {
      chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      syncThemeButton();
      try {
        localStorage.setItem(storageKey, chosenTheme);
      } catch {
        // Storage can be unavailable in private or restricted contexts.
      }
    });

    function hideCopyFeedback() {
      copyButton.classList.remove('is-copied');
      copyToast.classList.remove('is-visible');
      manualEmail.hidden = true;
      // Keep the message in place while the toast fades out.
      toastResetTimer = setTimeout(() => { copyStatus.textContent = ''; }, 200);
    }

    manualEmail.addEventListener('blur', hideCopyFeedback);
    manualEmail.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') copyButton.focus();
    });

    copyButton.addEventListener('click', async () => {
      if (copyPending) return;
      copyPending = true;
      clearTimeout(statusTimer);
      clearTimeout(toastResetTimer);
      try {
        await navigator.clipboard.writeText(email);
        copyButton.classList.add('is-copied');
        copyStatus.textContent = 'Email copied to clipboard';
        copyToast.classList.add('is-visible');
        statusTimer = setTimeout(hideCopyFeedback, 2000);
      } catch {
        // Leave the address selected until the user leaves the field.
        copyButton.classList.remove('is-copied');
        copyStatus.textContent = 'Press Ctrl/Cmd+C to copy';
        copyToast.classList.add('is-visible');
        manualEmail.value = email;
        manualEmail.hidden = false;
        manualEmail.focus();
        manualEmail.select();
      } finally {
        copyPending = false;
      }
    });
  });
})();
