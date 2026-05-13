import { LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { uiButtonStyles } from './ui-button.styles';
import {
  uiButtonTemplate,
  type UiButtonNativeType,
  type UiButtonSize,
  type UiButtonVariant,
} from './ui-button.template';

export type UiButtonClickDetail = {
  nativeEvent: MouseEvent;
};

/**
 * `ui-button` — UI button with typed variants and a domain-level event.
 *
 * - Input: `variant`, `size`, `disabled`, `loading`, `type`, `label`
 * - Output: `ui-click` (bubbles + composed)
 * - A11y: `aria-busy` when `loading` is true
 */
@customElement("ui-button")
export class UiButton extends LitElement {
  static styles = uiButtonStyles;

  @property({ type: String, reflect: true }) variant: UiButtonVariant =
    'primary';

  @property({ type: String, reflect: true }) size: UiButtonSize = 'md';

  @property({ type: Boolean, reflect: true }) disabled = false;

  @property({ type: Boolean, reflect: true }) loading = false;

  @property({ type: String }) type: UiButtonNativeType = 'button';

  /**
   * Optional label used as fallback when the default slot is empty.
   * Prefer the default slot: `<ui-button>Text</ui-button>`.
   */
  @property({ type: String }) label?: string;

  private onClick = (e: MouseEvent) => {
    if (this.disabled || this.loading) return;

    this.dispatchEvent(
      new CustomEvent<UiButtonClickDetail>('ui-click', {
        detail: { nativeEvent: e },
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    return uiButtonTemplate({
      label: this.label,
      variant: this.variant,
      size: this.size,
      disabled: this.disabled,
      loading: this.loading,
      type: this.type,
      onClick: this.onClick,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ui-button": UiButton;
  }
}

