// =======================================
// AXO Studios – Interaktions-Effekte
// =======================================
// Dezenter Cursor-Parallax für den Hintergrund-Gradient
// (nur Desktop, respektiert reduzierte Bewegung).

document.addEventListener('DOMContentLoaded', () => {
    const gradient = document.querySelector('.background-gradient');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (!gradient || prefersReducedMotion || isTouchDevice) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    window.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 30;
        targetY = (e.clientY / window.innerHeight - 0.5) * 30;
    });

    function animate() {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;
        gradient.style.transform = `translate(${currentX}px, ${currentY}px)`;
        requestAnimationFrame(animate);
    }

    animate();
});
