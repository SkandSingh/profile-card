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
      root.dataset.theme = savedTheme;
    }
  } catch {
    // The toggle still works for the current page.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('#theme-icon');
    const emailLink = document.querySelector('#email-link');
    const copyButton = document.querySelector('#copy-email');
    const copyStatus = document.querySelector('#copy-status');
    const email = emailLink.getAttribute('href').slice('mailto:'.length);
    let statusTimer;

    function isDark() {
      return chosenTheme ? chosenTheme === 'dark' : systemTheme.matches;
    }

    function syncThemeButton() {
      themeToggle.setAttribute('aria-pressed', String(isDark()));
      themeIcon.textContent = isDark() ? '☀' : '☾';
    }

    syncThemeButton();
    themeToggle.hidden = false;
    copyButton.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));
    systemTheme.addEventListener('change', syncThemeButton);

    themeToggle.addEventListener('click', () => {
      chosenTheme = isDark() ? 'light' : 'dark';
      root.dataset.theme = chosenTheme;
      syncThemeButton();
      try {
        localStorage.setItem(storageKey, chosenTheme);
      } catch {
        // Storage can be unavailable in private or restricted contexts.
      }
    });

    function copyWithSelection() {
      // Some browsers restrict the Clipboard API when opening local files.
      const field = document.createElement('textarea');
      field.value = email;
      field.readOnly = true;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      field.setSelectionRange(0, email.length);
      try {
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        field.remove();
        copyButton.focus();
      }
    }

    copyButton.addEventListener('click', async () => {
      clearTimeout(statusTimer);
      copyStatus.textContent = '';
      let copied = false;
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = copyWithSelection();
      }
      copyStatus.textContent = copied ? 'Copied!' : 'Copy unavailable. Use the Email link.';
      statusTimer = setTimeout(() => {
        copyStatus.textContent = '';
      }, 2400);
    });
  });
})();
