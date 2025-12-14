const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    // 1. Toggle the 'active' class on the menu (to slide it in/out)
    navMenu.classList.toggle('active');
    
    // 2. Toggle the 'active' class on the hamburger (to turn lines into X)
    hamburger.classList.toggle('active');
});

// Optional: Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});