// РАХАТ — общая навигация между страницами
function contestLinks() {
    const nav = document.querySelector('header .actions, .archive-nav');
    if (!nav)
        return;
    let kz = false;
    try {
        kz = localStorage.getItem('museum-lang') === 'kz';
    }
    catch (e) { }
    const labels = kz ? ['Басты бет', 'Музейлер'] : ['Главная', 'Музеи'];
    const urls = ['index.html', 'museum.html#museums'];
    urls.forEach((url, i) => { let a = nav.querySelector('[data-contest-nav="' + i + '"]'); if (!a) {
        a = document.createElement('a');
        a.dataset.contestNav = i;
        a.href = url;
        a.style.cssText = 'padding:8px;color:inherit;font-weight:bold;font-size:14px;white-space:normal';
        nav.append(a);
    } if (a.textContent !== labels[i])
        a.textContent = labels[i]; });
}
contestLinks();
new MutationObserver(contestLinks).observe(document.body, { childList: true, subtree: true });
document.addEventListener('click', () => queueMicrotask(contestLinks));
