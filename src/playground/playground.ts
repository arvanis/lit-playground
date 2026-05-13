import { html, render } from 'lit';
import '../components/hello-box';
import '../components/ui-button/ui-button';

const root = document.getElementById('app');
if (!root) {
  throw new Error('Missing #app element in index.html');
}

render(
  html`
    <hello-box message="Lit works fine."></hello-box>

    <div style="margin-top: 1rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
      <ui-button
        variant="primary"
        @ui-click=${() => alert('ui-click primary')}
      >
        Primary
      </ui-button>

      <ui-button
        variant="secondary"
        @ui-click=${() => alert('ui-click secondary')}
      >
        Secondary
      </ui-button>

      <ui-button variant="ghost" @ui-click=${() => alert('ui-click ghost')}>
        Ghost
      </ui-button>

      <ui-button loading>Loading</ui-button>
      <ui-button disabled>Disabled</ui-button>
    </div>
  `,
  root,
);
