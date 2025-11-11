const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        themeToggle.textContent = 'light_mode';
    } else {
        html.classList.add('dark');
        themeToggle.textContent = 'dark_mode';
    }
});