// =======================================
// AXO Studios – Mobile Navigation
// =======================================
// Öffnet/schließt das Dropdown-Menü auf schmalen Bildschirmen
// (Hamburger-Button, sichtbar via CSS unter 900px).

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('nav');

    if (!menuToggle || !nav) return;

    menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('nav-open');
        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Menü schließen, wenn ein Link angeklickt wird
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMenu());
    });

    // Menü schließen bei Klick außerhalb
    document.addEventListener('click', (e) => {
        const clickedInside = nav.contains(e.target) || menuToggle.contains(e.target);
        if (!clickedInside) closeMenu();
    });

    function closeMenu() {
        nav.classList.remove('nav-open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});
