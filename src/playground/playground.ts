import { html, render } from 'lit';
import '../components/hello-box';
import '../components/ui-button/ui-button';

const root = document.getElementById('app');
if (!root) {
  throw new Error('Brak elementu #app w index.html');
}

render(
  html`
    <hello-box message="Lit playground działa."></hello-box>

    <div style="margin-top: 1rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
      <ui-button
        variant="primary"
        @ui-click=${() => alert('ui-click z primary')}
      >
        Primary
      </ui-button>

      <ui-button
        variant="secondary"
        @ui-click=${() => alert('ui-click z secondary')}
      >
        Secondary
      </ui-button>

      <ui-button variant="ghost" @ui-click=${() => alert('ui-click z ghost')}>
        Ghost
      </ui-button>

      <ui-button loading>Loading</ui-button>
      <ui-button disabled>Disabled</ui-button>
    </div>
  `,
  root,
);
