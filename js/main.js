import { renderMarkdown } from "./markdown.js";

renderMarkdown();

const menuBtn = document.querySelector('.menu-btn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const sideDrawer = document.getElementById('sideDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerLinks = document.querySelectorAll('.drawer-link');

function setDrawerState(open) {
  if (!sideDrawer || !drawerBackdrop || !menuBtn) return;

  sideDrawer.classList.toggle('is-open', open);
  drawerBackdrop.classList.toggle('is-open', open);
  sideDrawer.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn?.addEventListener('click', () => {
  const isOpen = sideDrawer?.classList.contains('is-open');
  setDrawerState(!isOpen);
});

closeDrawerBtn?.addEventListener('click', () => setDrawerState(false));
drawerBackdrop?.addEventListener('click', () => setDrawerState(false));

drawerLinks.forEach((link) => {
  link.addEventListener('click', () => setDrawerState(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setDrawerState(false);
  }
});