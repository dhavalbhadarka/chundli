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
        if (!this.chipRow) {
          return;
        }
        this.chips = Array.from(this.chipRow.querySelectorAll('[data-faq-chip]'));
        this.groups = Array.from(this.querySelectorAll('[data-faq-group]'));
        this.onClick = (event) => {
          const chip = event.target.closest('[data-faq-chip]');
          if (chip) {
            this.select(chip.dataset.faqChip);
          }
        };
        // Theme editor: selecting a block inside a hidden group shows every group again
        this.onBlockSelect = (event) => {
          if (this.contains(event.target)) {
            this.select('all');
          }
        };
        this.chipRow.addEventListener('click', this.onClick);
        document.addEventListener('shopify:block:select', this.onBlockSelect);
        this.chipRow.hidden = false;
      }

      disconnectedCallback() {
        if (!this.chipRow) {
          return;
        }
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

/* ===== product-choice ===== */
/* Product page (sections/main-product.liquid): wraps Dawn's size picker.
   1. Stops "Add to bag" and "Buy it now" until every fieldset marked data-choice-required has a choice.
   2. Keeps the price on the button in step with the chosen variant. */
if (!customElements.get('product-choice')) {
  customElements.define(
    'product-choice',
    class ProductChoice extends HTMLElement {
      connectedCallback() {
        this.info = this.closest('product-info');
        if (!this.info) {
          return;
        }
        // Capture phase: runs before Dawn's own submit handler and Shopify's checkout button
        this.onSubmit = (event) => {
          // getAttribute, not .id: the form holds an input named "id", which shadows the property
          if (event.target.getAttribute('id') === this.dataset.form) {
            this.guard(event);
          }
        };
        this.onClick = (event) => {
          if (event.target.closest('.shopify-payment-button')) {
            this.guard(event);
          }
        };
        this.onChange = (event) => {
          const error = event.target.closest('fieldset')?.querySelector('[data-choice-error]');
          if (error) {
            error.hidden = true;
          }
        };
        this.info.addEventListener('submit', this.onSubmit, true);
        this.info.addEventListener('click', this.onClick, true);
        this.addEventListener('change', this.onChange);
        this.unsubscribe = subscribe(PUB_SUB_EVENTS.variantChange, ({ data }) => this.updatePrice(data));
      }

      disconnectedCallback() {
        if (!this.info) {
          return;
        }
        this.info.removeEventListener('submit', this.onSubmit, true);
        this.info.removeEventListener('click', this.onClick, true);
        this.removeEventListener('change', this.onChange);
        this.unsubscribe?.();
      }

      guard(event) {
        // Dawn keeps the old picker in the page for a moment after a change; the first one is current
        const picker = this.querySelector('variant-selects');
        const missing = Array.from(picker?.querySelectorAll('[data-choice-required]') || []).filter(
          (group) => !group.querySelector('input:checked'),
        );
        if (!missing.length) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        missing.forEach((group) => {
          const error = group.querySelector('[data-choice-error]');
          if (error) {
            error.hidden = false;
          }
        });
        missing[0].querySelector('input')?.focus({ preventScroll: true });
        missing[0].scrollIntoView({ block: 'center' });
      }

      updatePrice({ sectionId, html }) {
        const { originalSection, section } = this.info.dataset;
        const price = this.info.querySelector('[data-button-price]');
        if (!price || sectionId !== (originalSection || section)) {
          return;
        }
        const button = html.getElementById(`ProductSubmitButton-${sectionId}`);
        price.textContent = button?.querySelector('[data-button-price]')?.textContent.trim() || '';
      }
    },
  );
}
