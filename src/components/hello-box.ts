import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('hello-box')
export class HelloBox extends LitElement {
  @property({ type: String }) message = '';

  static styles = css`
    :host {
      display: block;
      padding: 1rem 1.25rem;
      border-radius: 10px;
      background: #fff;
      border: 1px solid #e2e8f0;
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.06);
    }
    p {
      margin: 0;
      font-size: 1rem;
    }
  `;

  render() {
    return html`<p>${this.message}</p>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hello-box': HelloBox;
  }
}
