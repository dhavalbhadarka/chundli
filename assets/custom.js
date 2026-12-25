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

/* ===== faq-filter ===== */
/* Chundli FAQs (sections/custom-faq.liquid): chips show one question group or all of them.
   The chip row is rendered hidden and only revealed here, so without JS every group simply shows. */
if (!customElements.get('faq-filter')) {
  customElements.define(
    'faq-filter',
    class FaqFilter extends HTMLElement {
      connectedCallback() {
        this.chipRow = this.querySelector('[data-faq-chips]');
        if (!this.chipRow) {return;}
        this.chips = Array.from(this.chipRow.querySelectorAll('[data-faq-chip]'));
        this.groups = Array.from(this.querySelectorAll('[data-faq-group]'));
        this.onClick = (event) => {
          const chip = event.target.closest('[data-faq-chip]');
          if (chip) {this.select(chip.dataset.faqChip);}
        };
        // Theme editor: selecting a block inside a hidden group shows every group again
        this.onBlockSelect = (event) => {
          if (this.contains(event.target)) {this.select('all');}
        };
        this.chipRow.addEventListener('click', this.onClick);
        document.addEventListener('shopify:block:select', this.onBlockSelect);
        this.chipRow.hidden = false;
      }

      disconnectedCallback() {
        if (!this.chipRow) {return;}
        this.chipRow.removeEventListener('click', this.onClick);
        document.removeEventListener('shopify:block:select', this.onBlockSelect);
      }

      select(value) {
        this.chips.forEach((chip) => {
          chip.setAttribute('aria-pressed', String(chip.dataset.faqChip === value));
        });
        this.groups.forEach((group) => {
          group.hidden = value !== 'all' && group.dataset.faqGroup !== value;
        });
      }
    },
  );
}
