import { UIComponent } from '../core/UIComponent.js';

/**
 * HeroAnimator
 * Triggers the hero device entrance animation after page load.
 */
export class HeroAnimator extends UIComponent {
  constructor(deviceSelector) {
    super(deviceSelector);
    this._delay = 400; // ms
  }

  init() {
    if (!this.element) return;
    setTimeout(() => {
      this.element.classList.add('loaded');
    }, this._delay);
  }
}
