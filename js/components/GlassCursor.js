import { UIComponent } from '../core/UIComponent.js';

/**
 * GlassCursor — OOP
 * Custom glass bubble that follows the mouse cursor.
 * Disabled on mobile/touch devices.
 */
export class GlassCursor extends UIComponent {
  constructor() {
    super('#glass-cursor');
    this._x = 0;
    this._y = 0;
    this._raf = null;
  }

  init() {
    // Skip on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      document.body.classList.add('is-mobile');
      return;
    }

    if (!this.element) return;

    window.addEventListener('mousemove', e => {
      this._x = e.clientX;
      this._y = e.clientY;
      if (!this._raf) {
        this._raf = requestAnimationFrame(() => this._render());
      }
    });

    // Enlarge on hoverable elements
    const hoverTargets = 'a, button, .bento-card, .mini-card, .service-card, [data-mega]';
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => this.element.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => this.element.classList.remove('cursor-hover'));
    });
  }

  _render() {
    this._raf = null;
    if (this.element) {
      this.element.style.left = this._x + 'px';
      this.element.style.top  = this._y + 'px';
    }
  }
}
