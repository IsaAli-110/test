import { UIComponent } from '../core/UIComponent.js';

/**
 * MegaMenuController — OOP
 * Handles hover-triggered mega dropdown menus per nav item.
 */
export class MegaMenuController extends UIComponent {
  constructor() {
    super(null);
    this._activeMenu = null;
    this._closeTimer = null;
  }

  init() {
    const links = document.querySelectorAll('[data-mega]');
    if (!links.length) return;

    links.forEach(link => {
      const menuId = link.dataset.mega;
      const menu   = document.getElementById(menuId);
      if (!menu) return;

      link.addEventListener('mouseenter', () => {
        clearTimeout(this._closeTimer);
        this._openMenu(menu, link);
      });

      link.addEventListener('mouseleave', () => {
        this._closeTimer = setTimeout(() => {
          if (!menu.matches(':hover')) this._closeAll();
        }, 120);
      });

      menu.addEventListener('mouseenter', () => clearTimeout(this._closeTimer));
      menu.addEventListener('mouseleave', () => {
        this._closeTimer = setTimeout(() => this._closeAll(), 120);
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (!e.target.closest('[data-mega]') && !e.target.closest('.mega-menu-wrapper')) {
        this._closeAll();
      }
    });
  }

  _openMenu(menu, link) {
    // Close previously active menu
    if (this._activeMenu && this._activeMenu !== menu) {
      this._closeAll(false);
    }
    document.querySelectorAll('.apple-link').forEach(l => l.classList.remove('active-nav'));
    link.classList.add('active-nav');

    menu.style.display = 'block';
    requestAnimationFrame(() => menu.classList.add('open'));
    this._activeMenu = menu;
  }

  _closeAll(resetActive = true) {
    document.querySelectorAll('.mega-menu-wrapper.open').forEach(m => {
      m.classList.remove('open');
      setTimeout(() => { if (!m.classList.contains('open')) m.style.display = 'none'; }, 260);
    });
    document.querySelectorAll('.apple-link').forEach(l => l.classList.remove('active-nav'));
    if (resetActive) this._activeMenu = null;
  }
}
