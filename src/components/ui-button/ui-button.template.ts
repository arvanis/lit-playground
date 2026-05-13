import { html } from 'lit';
import type { TemplateResult } from 'lit';

export type UiButtonVariant = 'primary' | 'secondary' | 'ghost';
export type UiButtonSize = 'sm' | 'md' | 'lg';
export type UiButtonNativeType = 'button' | 'submit' | 'reset';

export type UiButtonTemplateParams = {
  label?: string;
  variant: UiButtonVariant;
  size: UiButtonSize;
  disabled: boolean;
  loading: boolean;
  type: UiButtonNativeType;
  onClick: (e: MouseEvent) => void;
};

export function uiButtonTemplate(p: UiButtonTemplateParams): TemplateResult {
  return html`
    <button
      part="button"
      data-variant=${p.variant}
      data-size=${p.size}
      ?disabled=${p.disabled || p.loading}
      aria-busy=${p.loading ? 'true' : 'false'}
      type=${p.type}
      @click=${p.onClick}
    >
      <span class="content" part="content">
        ${p.loading ? html`<span class="spinner" part="spinner"></span>` : null}
        <slot>${p.label ?? ''}</slot>
      </span>
    </button>
  `;
}

