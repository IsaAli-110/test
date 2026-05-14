import { NavbarController }    from './components/NavbarController.js';
import { ScrollAnimator }      from './components/ScrollAnimator.js';
import { HeroAnimator }        from './components/HeroAnimator.js';
import { MegaMenuController }  from './components/MegaMenuController.js';

class App {
  constructor() {
    this._components = [];
  }

  register(component) {
    this._components.push(component);
    return this;
  }

  _bootstrap() {
    this
      .register(new NavbarController('#main-nav'))
      .register(new ScrollAnimator('.reveal-element, .reveal-section'))
      .register(new HeroAnimator('#hero-phone'))
      .register(new MegaMenuController());

    this._components.forEach(c => c.init());
    this._initScrollProgress();
  }

  _initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      bar.style.width = scrolled + "%";
    });
  }

  run() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this._bootstrap());
    } else {
      this._bootstrap();
    }
  }
}

new App().run();
