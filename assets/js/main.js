const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const facebookUrl = 'https://www.facebook.com/luisgtechgroup';

document.querySelectorAll('.site-footer p').forEach((paragraph) => {
  const hasSocialLinks = paragraph.textContent.includes('Instagram') || paragraph.textContent.includes('TikTok') || paragraph.textContent.includes('YouTube');
  const hasFacebook = paragraph.textContent.includes('Facebook');

  if (hasSocialLinks && !hasFacebook) {
    paragraph.insertAdjacentHTML('beforeend', ` · <a href="${facebookUrl}" target="_blank" rel="noopener">Facebook</a>`);
  }
});
