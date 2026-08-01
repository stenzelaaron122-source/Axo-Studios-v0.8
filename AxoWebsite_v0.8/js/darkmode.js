// =======================================
// AXO Studios – Dark Mode
// =======================================
// Schaltet zwischen Light/Dark Theme um (CSS-Variablen in style.css),
// merkt sich die Wahl in localStorage und respektiert die
// Systemeinstellung beim ersten Besuch.

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'axo-theme';
    const root = document.documentElement;
    const themeBtn = document.querySelector('.theme-btn');

    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    applyTheme(initialTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem(STORAGE_KEY, next);
        });
    }

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            if (themeBtn) themeBtn.textContent = '☀️';
        } else {
            root.removeAttribute('data-theme');
            if (themeBtn) themeBtn.textContent = '🌙';
        }
    }
});
