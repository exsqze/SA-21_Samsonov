const burgerBtn = document.getElementById('burger-btn');
const navLinksList = document.getElementById('nav-links-list');

if (burgerBtn && navLinksList) {
    burgerBtn.addEventListener('click', (event) => {

        event.stopPropagation();

        toggleMenu();
    });

    document.addEventListener('click', (event) => {
        const isMenuOpen = navLinksList.classList.contains('menu-open');
        const clickedInsideMenu = navLinksList.contains(event.target);
        const clickedOnBurger = burgerBtn.contains(event.target);

        if (isMenuOpen && !clickedInsideMenu && !clickedOnBurger) {
            closeMenu();
        }
    });

} else {
    console.error("Burger button or nav links not found!");
}

function toggleMenu() {
    navLinksList.classList.toggle('menu-open');
    burgerBtn.classList.toggle('burger-active');
    updateAriaExpanded();
}

function closeMenu() {
    navLinksList.classList.remove('menu-open');
    burgerBtn.classList.remove('burger-active');
    updateAriaExpanded();
}

function updateAriaExpanded() {
    const isExpanded = navLinksList.classList.contains('menu-open');
    burgerBtn.setAttribute('aria-expanded', isExpanded);
}