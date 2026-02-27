/* ============================================
   DX7 UNIVERSE — SHARED INTERACTIONS
   ============================================ */

// Scroll reveal
function initReveal() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Topbar scroll effect
function initTopbar() {
    const bar = document.querySelector('.topbar');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        bar.classList.toggle('scrolled', window.scrollY > 80);
    });
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initTopbar();
});
