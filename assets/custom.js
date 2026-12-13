/*
  Chundli: all team-authored theme JavaScript lives in this one file (shopify-javascript skill).
  Loaded once from layout/theme.liquid with defer. Every component is a guarded custom element,
  appended below with its own header, e.g.  ===== custom-hero =====
*/

/* ===== custom-header ===== */
/* Mega menu (desktop): opens on click, or on hover with a fine pointer; Esc or a click outside closes it.
   Phone menu: slide-in panel with a focus trap; Esc, the close button or the scrim close it. */
if (!customElements.get('custom-header')) {
  customElements.define(
    'custom-header',
    class CustomHeader extends HTMLElement {
      connectedCallback() {
        this.megaWrap = this.querySelector('[data-mega-wrap]');
        this.megaToggle = this.querySelector('[data-mega-toggle]');
        this.mega = this.querySelector('[data-mega]');
        this.menu = this.querySelector('[data-menu]');
        this.menuOpenBtn = this.querySelector('[data-menu-open]');
        this.menuCloseBtn = this.querySelector('[data-menu-close]');
        this.scrim = this.querySelector('[data-menu-scrim]');
        this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        this.desktop = window.matchMedia('(min-width: 1000px)');

        this.onToggleClick = () => (this.isMegaOpen() ? this.closeMega() : this.openMega());
        this.onWrapEnter = () => {
          if (this.finePointer.matches) {
            this.openMega();
          }
        };
        this.onWrapLeave = () => {
          if (this.finePointer.matches) {
            this.closeMega();
          }
        };
        this.onWrapFocusOut = (event) => {
          if (!this.megaWrap.contains(event.relatedTarget)) {
            this.closeMega();
          }
        };
        this.onDocClick = (event) => {
          if (this.isMegaOpen() && !this.megaWrap.contains(event.target)) {
            this.closeMega();
          }
        };
        this.onKeyup = (event) => {
          if (event.code !== 'Escape') {
            return;
          }
          if (this.menu?.classList.contains('is-open')) {
            this.closeMenu();
          } else if (this.isMegaOpen()) {
            this.closeMega();
            this.megaToggle.focus();
          }
        };
        this.onMenuOpen = () => this.openMenu();
        this.onMenuClose = () => this.closeMenu();
        this.onBreakpoint = () => {
          if (this.desktop.matches) {
            this.closeMenu(false);
          } else {
            this.closeMega();
          }
        };

        this.megaToggle?.addEventListener('click', this.onToggleClick);
        this.megaWrap?.addEventListener('mouseenter', this.onWrapEnter);
        this.megaWrap?.addEventListener('mouseleave', this.onWrapLeave);
        this.megaWrap?.addEventListener('focusout', this.onWrapFocusOut);
        this.menuOpenBtn?.addEventListener('click', this.onMenuOpen);
        this.menuCloseBtn?.addEventListener('click', this.onMenuClose);
        this.scrim?.addEventListener('click', this.onMenuClose);
        this.addEventListener('keyup', this.onKeyup);
        document.addEventListener('click', this.onDocClick);
        this.desktop.addEventListener('change', this.onBreakpoint);
      }

      disconnectedCallback() {
        this.megaToggle?.removeEventListener('click', this.onToggleClick);
        this.megaWrap?.removeEventListener('mouseenter', this.onWrapEnter);
        this.megaWrap?.removeEventListener('mouseleave', this.onWrapLeave);
        this.megaWrap?.removeEventListener('focusout', this.onWrapFocusOut);
        this.menuOpenBtn?.removeEventListener('click', this.onMenuOpen);
        this.menuCloseBtn?.removeEventListener('click', this.onMenuClose);
        this.scrim?.removeEventListener('click', this.onMenuClose);
        this.removeEventListener('keyup', this.onKeyup);
        document.removeEventListener('click', this.onDocClick);
        this.desktop.removeEventListener('change', this.onBreakpoint);
        document.body.classList.remove('lock');
      }

      isMegaOpen() {
        return this.megaToggle?.getAttribute('aria-expanded') === 'true';
      }

      openMega() {
        if (!this.mega || this.isMegaOpen()) {
          return;
        }
        this.mega.hidden = false;
        this.megaToggle.setAttribute('aria-expanded', 'true');
      }

      closeMega() {
        if (!this.mega || !this.isMegaOpen()) {
          return;
        }
        this.mega.hidden = true;
        this.megaToggle.setAttribute('aria-expanded', 'false');
      }

      openMenu() {
        if (!this.menu) {
          return;
        }
        this.menu.inert = false;
        this.menu.classList.add('is-open');
        this.scrim.hidden = false;
        this.menuOpenBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('lock');
        if (typeof trapFocus === 'function') {
          trapFocus(this.menu, this.menuCloseBtn);
        }
      }

      closeMenu(restoreFocus = true) {
        if (!this.menu?.classList.contains('is-open')) {
          return;
        }
        this.menu.classList.remove('is-open');
        this.menu.inert = true;
        this.scrim.hidden = true;
        this.menuOpenBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('lock');
        if (typeof removeTrapFocus === 'function') {
          removeTrapFocus(restoreFocus ? this.menuOpenBtn : null);
        }
      }
    },
  );
}

/* ===== custom-footer ===== */
/* Menu columns are <details open> so they always show without JS. On phones (<641px) they start
   closed and work as accordions; from 641px up they stay open and can't be collapsed. */
if (!customElements.get('custom-footer')) {
  customElements.define(
    'custom-footer',
    class CustomFooter extends HTMLElement {
      connectedCallback() {
        this.cols = Array.from(this.querySelectorAll('.chundli-footer__col'));
        this.phone = window.matchMedia('(max-width: 640px)');
        this.onBreakpoint = () => this.sync();
        this.onToggle = (event) => {
          if (!this.phone.matches && !event.target.open) {
            event.target.open = true;
          }
        };
        this.cols.forEach((col) => col.addEventListener('toggle', this.onToggle));
        this.phone.addEventListener('change', this.onBreakpoint);
        this.sync();
      }

      disconnectedCallback() {
        this.cols.forEach((col) => col.removeEventListener('toggle', this.onToggle));
        this.phone.removeEventListener('change', this.onBreakpoint);
      }

      sync() {
        const open = !this.phone.matches;
        this.cols.forEach((col) => {
          col.open = open;
        });
      }
    },
  );
}
