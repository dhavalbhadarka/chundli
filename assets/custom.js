/*
  Chundli: all team-authored theme JavaScript lives in this one file (shopify-javascript skill).
  Loaded once from layout/theme.liquid with defer. Every component is a guarded custom element,
  appended below with its own header, e.g.  ===== custom-hero =====
*/

/* ===== footer-accordions ===== */
/* Dawn footer (sections/footer.liquid): menu columns are <details open> so they always show without JS.
   On phones (<641px) they start closed and work as accordions; from 641px up they stay open. */
if (!customElements.get('footer-accordions')) {
  customElements.define(
    'footer-accordions',
    class FooterAccordions extends HTMLElement {
      connectedCallback() {
        this.cols = Array.from(this.querySelectorAll('.footer-block__accordion'));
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
