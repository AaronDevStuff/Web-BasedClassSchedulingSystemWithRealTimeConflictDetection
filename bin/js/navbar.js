function initSideNavToggle(container) {
  const sideNavBtn = container.querySelector('#side-nav-btn');
  const sideNav = container.querySelector('#side-nav');

  if (!sideNavBtn || !sideNav) return;

  sideNavBtn.addEventListener('click', () => {
    sideNav.classList.toggle('active');
  });
}

async function loadNavbar() {
  const navbarPlaceholder = document.getElementById('navbar-placeholder');
  if (!navbarPlaceholder) return;

  try {
    const response = await fetch('/bin/html/navbar.html');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();
    navbarPlaceholder.innerHTML = html.trim();
    initSideNavToggle(navbarPlaceholder);
  } catch (err) {
    console.error('Failed to load navbar:', err);
  }
}

loadNavbar();