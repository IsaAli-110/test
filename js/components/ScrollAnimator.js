import { UIComponent } from '../core/UIComponent.js';

/**
 * ScrollAnimator
 * Uses IntersectionObserver to reveal elements on scroll.
 * Also drives a soft parallax on the hero device image.
 */
export class ScrollAnimator extends UIComponent {
  /**
   * @param {string} revealSelector - Elements that animate in on scroll
   */
  constructor(revealSelector) {
    super(null);
    this._revealSelector = revealSelector;
    this._nodes = [];
    this._observer = null;
    this._parallaxHandler = this._parallax.bind(this);
  }

  init() {
    this._nodes = [...document.querySelectorAll(this._revealSelector)];
    if (!this._nodes.length) return;

    this._observer = new IntersectionObserver(
      this._onIntersect.bind(this),
      { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.12 }
    );

    this._nodes.forEach(el => this._observer.observe(el));

    // Parallax only on non-mobile
    if (window.innerWidth > 768) {
      window.addEventListener('scroll', this._parallaxHandler, { passive: true });
    }
  }

  _onIntersect(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }

  _parallax() {
    const hero = document.querySelector('.parallax-hero');
    if (!hero) return;
    const offset = window.scrollY * 0.18;
    hero.style.transform = `translateY(${offset}px)`;
  }

  destroy() {
    if (this._observer) this._observer.disconnect();
    window.removeEventListener('scroll', this._parallaxHandler);
  }
}
