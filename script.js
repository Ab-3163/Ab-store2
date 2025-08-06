
menu-bar.addEventListener('click', () => {
    menuBar.classList.toggle('active');
    navLinks.classList.toggle('active');
});
const navLinks = document.querySelector('.links');
const menuBar = document.querySelector('.menu-bar');
navLinks.addEventListener('click', () => {
    menuBar.classList.remove('active');
    navLinks.classList.remove('active');
});
document.addEventListener('DOMContentLoaded', () => {
    const menuBar = document.getElementById('menu-bar');
    const navLinks = document.querySelector('.links');

    menuBar.addEventListener('click', () => {
        menuBar.classList.toggle('active');
        navLinks.classList.toggle('active');
    })
    navLinks.addEventListener('click', () => {
        menuBar.classList.remove('active');
        navLinks.classList.remove('active');
    });
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.links a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});