const burger =script.js document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // تبديل إظهار/إخفاء القائمة
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '70px';
        nav.style.right = '0';
        nav.style.backgroundColor = '#fff';
        nav.style.width = '100%';
        nav.style.textAlign = 'center';
        nav.style.padding = '20px 0';
        nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
        
        navLinks.forEach(link => {
            link.style.margin = '15px 0';
        });
    }
});
