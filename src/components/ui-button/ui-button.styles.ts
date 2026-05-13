import { css } from "lit";

export const uiButtonStyles = css`
  :host {
    display: inline-block;
    font-family: var(--ds-font-family, system-ui, sans-serif);
  }

  button {
    appearance: none;
    border: var(--ds-button-border-width, 1px) solid transparent;
    border-radius: var(--ds-radius-md, 10px);
    padding: 0.6rem 0.95rem; /* overridden by size tokens below */
    font: inherit;
    line-height: var(--ds-line-height, 1.2);
    cursor: pointer;
    user-select: none;
    min-height: var(--ds-button-height, auto);
    transition:
      background-color var(--ds-duration-fast, 120ms)
        var(--ds-ease-standard, ease),
      border-color var(--ds-duration-fast, 120ms) var(--ds-ease-standard, ease),
      color var(--ds-duration-fast, 120ms) var(--ds-ease-standard, ease),
      opacity var(--ds-duration-fast, 120ms) var(--ds-ease-standard, ease);
  }

  button:focus-visible {
    outline: 3px solid var(--ds-focus-ring, Highlight);
    outline-offset: 2px;
  }

  /* Variants */
  button[data-variant="primary"] {
    background: var(--ds-color-accent, #2563eb);
    border-color: var(--ds-color-accent, #2563eb);
    color: var(--ds-color-on-accent, #fff);
  }

  button[data-variant="primary"]:hover {
    background: var(--ds-color-accent-hover, #1d4ed8);
    border-color: var(--ds-color-accent-hover, #1d4ed8);
  }

  button[data-variant="secondary"] {
    background: var(--ds-color-surface, #fff);
    border-color: var(--ds-color-border, #e2e8f0);
    color: var(--ds-color-fg, #0f172a);
  }

  button[data-variant="secondary"]:hover {
    background: var(--ds-color-secondary-hover, #f8fafc);
    border-color: var(--ds-color-border-hover, #cbd5e1);
  }

  button[data-variant="ghost"] {
    background: transparent;
    border-color: transparent;
    color: var(--ds-color-fg, #0f172a);
  }

  button[data-variant="ghost"]:hover {
    background: var(--ds-color-ghost-hover, #f1f5f9);
  }

  /* Sizes */
  button[data-size="sm"] {
    padding: 0.45rem 0.7rem;
    border-radius: var(--ds-radius-sm, 9px);
    font-size: var(--ds-font-size-sm, 0.9rem);
  }

  button[data-size="md"] {
    padding: 0.6rem 0.95rem;
    border-radius: var(--ds-radius-md, 10px);
    font-size: var(--ds-font-size-md, 1rem);
  }

  button[data-size="lg"] {
    padding: 0.78rem 1.1rem;
    border-radius: var(--ds-radius-lg, 12px);
    font-size: var(--ds-font-size-lg, 1.05rem);
  }

  /* Disabled/loading */
  button:disabled {
    opacity: var(--ds-button-disabled-opacity, 0.55);
    cursor: not-allowed;
  }

  .content {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-2, 0.5rem);
  }

  .spinner {
    inline-size: 1em;
    block-size: 1em;
    border-radius: 999px;
    border: 2px solid color-mix(in srgb, currentColor 25%, transparent);
    border-top-color: currentColor;
    animation: spin 700ms linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

