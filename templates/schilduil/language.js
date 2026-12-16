function setLang(lang) {
    document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('[data-en]').forEach(el => {
        el.textContent = el.getAttribute('data-' + lang);
    });
}