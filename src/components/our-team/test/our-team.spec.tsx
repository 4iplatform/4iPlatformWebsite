import { newSpecPage } from '@stencil/core/testing';
import { OurTeam } from '../our-team';

describe('our-team', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [OurTeam],
      html: `<our-team></our-team>`,
    });
    expect(page.root).toEqualHtml(`
      <our-team>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </our-team>
    `);
  });
});
