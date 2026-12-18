/* ---- Resume tabs ---- */
document.querySelectorAll('.resume-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.resume-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.resume-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(target + '-content').classList.add('active');
    });
});
