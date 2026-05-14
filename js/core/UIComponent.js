/**
 * UIComponent — Base Class (OOP)
 * All UI components inherit from this class.
 */
export class UIComponent {
  /**
   * @param {string|null} selector - CSS selector for single element, or null for multi-element components
   */
  constructor(selector = null) {
    this.element = selector ? document.querySelector(selector) : null;
    this._selector = selector;
  }

  /** Override in subclass to initialize behaviour */
  init() {}

  /** Override in subclass to clean up event listeners */
  destroy() {}
}
