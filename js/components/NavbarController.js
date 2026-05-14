import { UIComponent } from '../core/UIComponent.js';

/**
 * NavbarController
 * Handles scroll-based glass effect on the Apple navbar.
 */
export class NavbarController extends UIComponent {
  constructor(selector) {
    super(selector);
    this._handler = this._onScroll.bind(this);
  }

  init() {
    if (!this.element) return;
    window.addEventListener('scroll', this._handler, { passive: true });
    this._onScroll(); // run once on load
  }

  _onScroll() {
    const scrolled = window.scrollY > 30;
    this.element.classList.toggle('scrolled', scrolled);
  }

  destroy() {
    window.removeEventListener('scroll', this._handler);
  }
}
